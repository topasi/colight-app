import { PermissionsAndroid, Platform } from 'react-native';

import {
  COMMAND_UUID,
  CONNECT_TIMEOUT_MS,
  PAIRING_TIMEOUT_MS,
  POWER_ON_TIMEOUT_MS,
  REQUEST_TIMEOUT_MS,
  SCAN_TIMEOUT_MS,
  SERVICE_UUID,
  STATE_UUID,
} from '@/constants/bluetooth';

import { decodeState, encodeCommand } from '@/helpers/lightingProtocol';
import { withTimeout } from '@/helpers/withTimeout';

import { getBleManager } from '@/lib/bleManager';

import type { ControllerState, LightingCommand } from '@/helpers/lightingProtocol.type';
import type {
  ControllerErrorReason,
  ControllerEvents,
  ControllerSession,
  OpenControllerOptions,
} from '@/services/controller.type';

type BleManager = NonNullable<ReturnType<typeof getBleManager>>;

// Android's SCAN_MODE_LOW_LATENCY: find the controller quickly during a short scan.
const LOW_LATENCY_SCAN_MODE = 2;
const ANDROID_12 = 31;

/** An error whose message can be shown to the rider as it is. */
export class ControllerError extends Error {
  readonly reason: ControllerErrorReason | null;

  constructor(message: string, reason: ControllerErrorReason | null = null) {
    super(message);
    this.reason = reason;
  }
}

/**
 * The Bluetooth permissions this Android version needs.
 */
const getPermissions = () => {
  const { ACCESS_FINE_LOCATION, BLUETOOTH_CONNECT, BLUETOOTH_SCAN } =
    PermissionsAndroid.PERMISSIONS;
  const isAndroid12 = Number(Platform.Version) >= ANDROID_12;

  return {
    permissions: isAndroid12 ? [BLUETOOTH_SCAN, BLUETOOTH_CONNECT] : [ACCESS_FINE_LOCATION],
    // The names Android shows in its question and settings.
    name: isAndroid12 ? 'Nearby devices' : 'Location',
  };
};

/**
 * Asks for the Bluetooth permissions Android needs. iOS asks by itself.
 */
const requestPermissions = async () => {
  if (Platform.OS !== 'android') {
    return;
  }

  const { permissions, name } = getPermissions();
  const results = await PermissionsAndroid.requestMultiple(permissions);

  const { GRANTED, NEVER_ASK_AGAIN } = PermissionsAndroid.RESULTS;

  if (permissions.some(item => results[item] === NEVER_ASK_AGAIN)) {
    throw new ControllerError(
      `Allow “${name}” for CoLight in the phone settings, then try again.`,
      'permissionBlocked',
    );
  }
  if (permissions.some(item => results[item] !== GRANTED)) {
    throw new ControllerError(
      `CoLight needs the “${name}” permission to find your controller.`,
      'permissionDenied',
    );
  }
};

/**
 * Starts the Bluetooth library and makes sure Bluetooth is on.
 */
const powerOn = async (ble: BleManager) => {
  const offError = new ControllerError(
    'CoLight needs Bluetooth to reach your controller.',
    'bluetoothOff',
  );

  await ble.start({ showAlert: false });

  if (Platform.OS === 'android') {
    try {
      await ble.enableBluetooth();
    } catch {
      throw offError;
    }
    return;
  }

  // iOS reports the real state a moment after start.
  let subscription: { remove: () => void } | undefined;
  const isOn = new Promise<void>((resolve, reject) => {
    /**
     * Settles on a final state. Other states mean iOS is still starting or asking the rider.
     */
    const handleState = (state: string) => {
      if (state === 'on') {
        resolve();
      } else if (state === 'off') {
        reject(offError);
      } else if (state === 'unauthorized') {
        reject(
          new ControllerError(
            'Allow Bluetooth for CoLight in the phone settings, then try again.',
            'permissionBlocked',
          ),
        );
      }
    };

    subscription = ble.onDidUpdateState(({ state }) => handleState(state));
    ble.checkState().then(handleState, reject);
  });

  try {
    await withTimeout(isOn, POWER_ON_TIMEOUT_MS, offError);
  } finally {
    subscription?.remove();
  }
};

/**
 * Makes sure a known controller can be reached without any question to the rider.
 */
const checkCanReconnect = async (ble: BleManager, id: string) => {
  if (Platform.OS !== 'android') {
    // iOS only asks before the first connection.
    await powerOn(ble);
    return;
  }

  const { permissions } = getPermissions();
  const granted = await Promise.all(permissions.map(item => PermissionsAndroid.check(item)));

  if (granted.includes(false)) {
    throw new ControllerError('CoLight may not use Bluetooth.', 'permissionDenied');
  }

  await ble.start({ showAlert: false });

  if ((await ble.checkState()) !== 'on') {
    throw new ControllerError('Bluetooth is off.', 'bluetoothOff');
  }

  // Connecting to a controller the phone has forgotten would ask for its pairing code.
  const bonded = await ble.getBondedPeripherals();

  if (!bonded.some(peripheral => peripheral.id === id)) {
    throw new ControllerError('The phone is no longer paired with this controller.');
  }
};

/**
 * Scans until a CoLight Controller answers and returns its device id. Waits for one controller
 * when its id is given.
 */
const findController = async (ble: BleManager, knownId?: string): Promise<string> => {
  // It cannot be found while the phone still holds its connection, as after an app restart.
  if (knownId && (await ble.isPeripheralConnected(knownId).catch(() => false))) {
    return knownId;
  }

  let subscription: { remove: () => void } | undefined;
  const found = new Promise<string>((resolve, reject) => {
    subscription = ble.onDiscoverPeripheral(({ id }) => {
      if (!knownId || id === knownId) {
        resolve(id);
      }
    });
    ble
      .scan({ serviceUUIDs: [SERVICE_UUID], scanMode: LOW_LATENCY_SCAN_MODE })
      .catch(() => reject(new ControllerError('Could not start searching. Try again.')));
  });

  try {
    return await withTimeout(
      found,
      SCAN_TIMEOUT_MS,
      new ControllerError(
        'Controller not found. Check that it has power, is close by, and that no other phone is connected.',
      ),
    );
  } finally {
    subscription?.remove();
    await ble.stopScan().catch(() => undefined);
  }
};

/**
 * Connects to an id and pairs. Android shows the pairing prompt here; iOS shows
 * it on the first protected read.
 */
const connectAndPair = async (ble: BleManager, id: string) => {
  await withTimeout(
    ble.connect(id),
    CONNECT_TIMEOUT_MS,
    new ControllerError('The controller did not answer. Move closer and try again.'),
  );

  if (Platform.OS === 'android') {
    const pairingError = new ControllerError(
      'Pairing did not finish. Try again and check your controller’s 6-digit pairing code.',
    );

    try {
      await withTimeout(ble.createBond(id), PAIRING_TIMEOUT_MS, pairingError);
    } catch {
      throw pairingError;
    }
  }

  await withTimeout(
    ble.retrieveServices(id, [SERVICE_UUID]),
    REQUEST_TIMEOUT_MS,
    new ControllerError('The controller did not answer. Try again.'),
  );
};

/**
 * Reads the controller's current state.
 */
const readState = async (
  ble: BleManager,
  id: string,
  timeoutMs: number,
): Promise<ControllerState> => {
  const bytes = await withTimeout(
    ble.read(id, SERVICE_UUID, STATE_UUID),
    timeoutMs,
    new ControllerError('The controller did not answer. Try again.'),
  );
  const state = decodeState(bytes);

  if (!state) {
    throw new ControllerError('This controller needs a different version of the app.');
  }
  return state;
};

/**
 * Finds, pairs with and connects to the controller. Resolves once its first state has
 * been reported. Rejects with a ControllerError when the reason is known.
 */
export const openController = async (
  { onConnecting, onState, onDisconnected }: ControllerEvents,
  { knownId }: OpenControllerOptions = {},
): Promise<ControllerSession> => {
  const ble = getBleManager();

  if (!ble) {
    throw new ControllerError('Bluetooth is not available in Expo Go. Use the CoLight app build.');
  }

  if (knownId) {
    await checkCanReconnect(ble, knownId);
  } else {
    await requestPermissions();
    await powerOn(ble);
  }
  const id = await findController(ble, knownId);
  onConnecting();

  // Newest command per type. Dragging the slider replaces the waiting value.
  const waiting = new Map<LightingCommand['type'], LightingCommand>();
  let isSending = false;
  let isOpen = false;

  const subscriptions = [
    ble.onDidUpdateValueForCharacteristic(({ peripheral, characteristic, value }) => {
      if (peripheral !== id || characteristic.toLowerCase() !== STATE_UUID) {
        return;
      }

      const state = decodeState(value);

      // While sending, reports may be older than the rider's last tap. The state is
      // read again after the last command.
      if (state && isOpen && !isSending) {
        onState(state);
      }
    }),
    ble.onDisconnectPeripheral(({ peripheral }) => {
      if (peripheral === id && isOpen) {
        release();
        onDisconnected();
      }
    }),
  ];

  /**
   * Stops listening and drops waiting commands.
   */
  const release = () => {
    isOpen = false;
    waiting.clear();
    subscriptions.forEach(subscription => subscription.remove());
  };

  /**
   * Ends the session and the Bluetooth connection.
   */
  const close = async () => {
    release();
    await ble.disconnect(id).catch(() => undefined);
  };

  /**
   * Writes waiting commands one at a time, then reads what the controller really set.
   */
  const flush = async () => {
    if (isSending) {
      return;
    }
    isSending = true;

    try {
      while (isOpen && waiting.size > 0) {
        for (const [type, command] of waiting) {
          waiting.delete(type);
          await withTimeout(
            ble.write(id, SERVICE_UUID, COMMAND_UUID, encodeCommand(command)),
            REQUEST_TIMEOUT_MS,
            new ControllerError('The controller did not answer.'),
          );
          break;
        }

        if (isOpen && waiting.size === 0) {
          const state = await readState(ble, id, REQUEST_TIMEOUT_MS);

          if (isOpen && waiting.size === 0) {
            onState(state);
          }
        }
      }
    } catch {
      // The link is unreliable, so what the screen shows may be wrong: end the session.
      if (isOpen) {
        await close();
        onDisconnected();
      }
    } finally {
      isSending = false;
    }
  };

  /**
   * Queues a command. Later commands of the same type replace waiting ones.
   */
  const send = (command: LightingCommand) => {
    if (!isOpen) {
      return;
    }
    waiting.delete(command.type); // keep the order of the rider's last taps
    waiting.set(command.type, command);
    void flush();
  };

  try {
    await connectAndPair(ble, id);
    await withTimeout(
      ble.startNotification(id, SERVICE_UUID, STATE_UUID),
      REQUEST_TIMEOUT_MS,
      new ControllerError('The controller did not answer. Try again.'),
    );
    const state = await readState(ble, id, PAIRING_TIMEOUT_MS);

    isOpen = true;
    onState(state);
  } catch (error) {
    await close();
    throw error;
  }

  return { id, send, close };
};
