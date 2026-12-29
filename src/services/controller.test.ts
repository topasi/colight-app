import { PermissionsAndroid, Platform } from 'react-native';

import { SCAN_TIMEOUT_MS } from '@/constants/bluetooth';

import { getBleManager } from '@/lib/bleManager';

import { openController } from '@/services/controller';

jest.mock('@/lib/bleManager');

const ID = 'AA:BB';
const IDLE = [1, 0, 0, 0, 100, 0x20];

type Listener = (event: Record<string, unknown>) => void;

/**
 * A fake controller behind the Bluetooth library's API.
 */
const createFakeBle = () => {
  const listeners: Record<string, Listener | undefined> = {};
  const listen = (name: string) => (callback: Listener) => {
    listeners[name] = callback;
    return { remove: () => delete listeners[name] };
  };

  return {
    listeners,
    start: jest.fn(async () => undefined),
    enableBluetooth: jest.fn(async () => undefined),
    scan: jest.fn(async () => listeners.discover?.({ id: ID })),
    stopScan: jest.fn(async () => undefined),
    connect: jest.fn(async () => undefined),
    createBond: jest.fn(async () => undefined),
    retrieveServices: jest.fn(async () => undefined),
    startNotification: jest.fn(async () => undefined),
    read: jest.fn(async () => IDLE),
    write: jest.fn(async (..._args: unknown[]): Promise<void> => undefined),
    disconnect: jest.fn(async () => undefined),
    checkState: jest.fn(async () => 'on'),
    getBondedPeripherals: jest.fn(async () => [{ id: ID }]),
    isPeripheralConnected: jest.fn(async () => false),
    onDidUpdateState: listen('state'),
    onDiscoverPeripheral: listen('discover'),
    onDidUpdateValueForCharacteristic: listen('value'),
    onDisconnectPeripheral: listen('disconnect'),
  };
};

const events = {
  onConnecting: jest.fn(),
  onState: jest.fn(),
  onDisconnected: jest.fn(),
};
let ble: ReturnType<typeof createFakeBle>;

/**
 * Lets queued promise callbacks run.
 */
const settle = async () => {
  for (let i = 0; i < 30; i += 1) {
    await Promise.resolve();
  }
};

/**
 * The bytes of every command written so far.
 */
const writtenBytes = () => ble.write.mock.calls.map(call => call[3]);

describe('openController', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    jest.replaceProperty(Platform, 'OS', 'android');
    jest.spyOn(Platform, 'Version', 'get').mockReturnValue(35 as never);
    jest
      .spyOn(PermissionsAndroid, 'requestMultiple')
      .mockImplementation(
        async permissions =>
          Object.fromEntries(permissions.map(item => [item, 'granted'])) as never,
      );
    ble = createFakeBle();
    jest.mocked(getBleManager).mockReturnValue(ble as never);
  });

  afterEach(() => {
    jest.useRealTimers();
    jest.restoreAllMocks();
  });

  it('pairs before reading, then reports the first state', async () => {
    await openController(events);

    expect(events.onConnecting).toHaveBeenCalledTimes(1);
    expect(ble.createBond.mock.invocationCallOrder[0]).toBeLessThan(
      ble.read.mock.invocationCallOrder[0],
    );
    expect(events.onState).toHaveBeenCalledTimes(1);
    expect(events.onState.mock.calls[0][0].areOutputsDisabled).toBe(true);
  });

  it('explains a missing native module and a refused permission', async () => {
    jest.mocked(getBleManager).mockReturnValueOnce(null);
    await expect(openController(events)).rejects.toThrow(/Expo Go/);

    const request = jest.spyOn(PermissionsAndroid, 'requestMultiple');

    request.mockResolvedValue({} as never);
    await expect(openController(events)).rejects.toMatchObject({ reason: 'permissionDenied' });

    request.mockResolvedValue({ 'android.permission.BLUETOOTH_SCAN': 'never_ask_again' } as never);
    await expect(openController(events)).rejects.toMatchObject({ reason: 'permissionBlocked' });
    expect(ble.enableBluetooth).not.toHaveBeenCalled();
    expect(ble.scan).not.toHaveBeenCalled();
  });

  it('searches only once Bluetooth is on', async () => {
    ble.enableBluetooth.mockRejectedValueOnce('User refused to enable');
    await expect(openController(events)).rejects.toMatchObject({ reason: 'bluetoothOff' });
    expect(ble.scan).not.toHaveBeenCalled();

    await openController(events);
    expect(ble.scan).toHaveBeenCalledTimes(1);
  });

  it.each([
    ['off', 'bluetoothOff'],
    ['unauthorized', 'permissionBlocked'],
  ])('explains the iPhone state %s', async (state, reason) => {
    jest.replaceProperty(Platform, 'OS', 'ios');
    ble.checkState.mockResolvedValue(state);

    await expect(openController(events)).rejects.toMatchObject({ reason });
    expect(ble.scan).not.toHaveBeenCalled();
  });

  it('stops scanning when no controller answers', async () => {
    jest.useFakeTimers();
    ble.scan.mockResolvedValue(undefined);
    const result = expect(openController(events)).rejects.toThrow(/not found/);

    await settle();
    jest.advanceTimersByTime(SCAN_TIMEOUT_MS);
    await result;

    expect(ble.stopScan).toHaveBeenCalled();
  });

  it('disconnects when pairing fails or the version is unknown', async () => {
    ble.createBond.mockRejectedValueOnce('Bond request has been denied');
    await expect(openController(events)).rejects.toThrow(/Pairing/);
    expect(ble.disconnect).toHaveBeenCalledTimes(1);

    ble.read.mockResolvedValueOnce([9, 0, 0, 0, 100, 0]);
    await expect(openController(events)).rejects.toThrow(/different version/);
    expect(ble.disconnect).toHaveBeenCalledTimes(2);
  });

  it('sends only the newest slider value while a write is running', async () => {
    const session = await openController(events);
    let finishWrite: () => void = () => undefined;
    ble.write.mockImplementationOnce(
      () =>
        new Promise<void>(resolve => {
          finishWrite = resolve;
        }),
    );
    events.onState.mockClear();
    ble.read.mockResolvedValue([1, 0, 0, 0, 60, 0]);

    [90, 80, 70, 60].forEach(value => session.send({ type: 'brightness', value }));
    // An older report must not make the slider jump back.
    ble.listeners.value?.({
      peripheral: ID,
      characteristic: 'B22CD54C-4375-42C7-82D4-8AF79EA998E2',
      value: [1, 0, 0, 0, 90, 0],
    });
    expect(events.onState).not.toHaveBeenCalled();
    finishWrite();
    await settle();

    expect(writtenBytes()).toEqual([
      [1, 4, 90],
      [1, 4, 60],
    ]);
    expect(events.onState).toHaveBeenCalledTimes(1);
    expect(events.onState.mock.calls[0][0].lighting.brightness).toBe(60);
  });

  it('keeps the order of the last taps', async () => {
    const session = await openController(events);

    session.send({ type: 'beam', value: 'low' });
    session.send({ type: 'halo', value: 'white' });
    session.send({ type: 'allOff' });
    session.send({ type: 'halo', value: 'amber' });
    await settle();

    expect(writtenBytes()).toEqual([
      [1, 2, 1],
      [1, 5, 0],
      [1, 1, 2],
    ]);
  });

  it('reports changes made on the bike', async () => {
    await openController(events);
    events.onState.mockClear();

    ble.listeners.value?.({
      peripheral: ID,
      characteristic: 'b22cd54c-4375-42c7-82d4-8af79ea998e2',
      value: [1, 1, 0, 0, 100, 0],
    });

    expect(events.onState.mock.calls[0][0].lighting.halo).toBe('white');
  });

  it('ends the session once when the link drops or a write fails', async () => {
    const dropped = await openController(events);
    ble.listeners.disconnect?.({ peripheral: ID });
    dropped.send({ type: 'halo', value: 'white' });
    await settle();
    expect(events.onDisconnected).toHaveBeenCalledTimes(1);
    expect(ble.write).not.toHaveBeenCalled();

    const failing = await openController(events);
    ble.write.mockRejectedValueOnce('Error writing');
    failing.send({ type: 'halo', value: 'white' });
    await settle();
    expect(events.onDisconnected).toHaveBeenCalledTimes(2);
  });

  describe('with a known controller', () => {
    beforeEach(() => {
      jest.spyOn(PermissionsAndroid, 'check').mockResolvedValue(true);
    });

    it('reconnects to it without any question', async () => {
      ble.scan.mockImplementation(async () => {
        ble.listeners.discover?.({ id: 'OTHER' });
        ble.listeners.discover?.({ id: ID });
      });

      const session = await openController(events, { knownId: ID });

      expect(session.id).toBe(ID);
      expect(ble.connect).toHaveBeenCalledWith(ID);
      expect(PermissionsAndroid.requestMultiple).not.toHaveBeenCalled();
      expect(ble.enableBluetooth).not.toHaveBeenCalled();
    });

    it('takes over a connection the phone still has', async () => {
      ble.isPeripheralConnected.mockResolvedValue(true);

      await openController(events, { knownId: ID });

      expect(ble.scan).not.toHaveBeenCalled();
      expect(events.onState).toHaveBeenCalledTimes(1);
    });

    it('does not search without permission, Bluetooth or pairing', async () => {
      jest.mocked(PermissionsAndroid.check).mockResolvedValueOnce(false);
      await expect(openController(events, { knownId: ID })).rejects.toThrow();

      ble.checkState.mockResolvedValueOnce('off');
      await expect(openController(events, { knownId: ID })).rejects.toThrow();

      ble.getBondedPeripherals.mockResolvedValueOnce([]);
      await expect(openController(events, { knownId: ID })).rejects.toThrow();

      expect(ble.scan).not.toHaveBeenCalled();
      expect(ble.createBond).not.toHaveBeenCalled();
    });
  });

  it('stays quiet when the rider disconnects', async () => {
    const session = await openController(events);

    await session.close();

    expect(ble.disconnect).toHaveBeenCalledWith(ID);
    expect(events.onDisconnected).not.toHaveBeenCalled();
  });
});
