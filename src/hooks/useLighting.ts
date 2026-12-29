import { useCallback, useEffect, useRef, useState } from 'react';

import { MAX_FAILED_RECONNECTS } from '@/constants/bluetooth';
import { DEFAULT_LIGHTING_STATE, FIRST_LIT_MODES } from '@/constants/lighting';

import { useAutoReconnect } from '@/hooks/useAutoReconnect';

import { hasSameModes, isAnyLightOn } from '@/helpers/lightingModes';

import { ControllerError, openController } from '@/services/controller';
import {
  clearControllerId,
  loadControllerId,
  storeControllerId,
} from '@/services/controllerStorage';

import type {
  BeamMode,
  FlasherMode,
  HaloMode,
  LightingModes,
  LightingState,
} from '@/constants/lighting.type';
import type { ControllerActivity, LightingCommand } from '@/helpers/lightingProtocol.type';
import type { ConnectionStatus, UseLightingResult } from '@/hooks/useLighting.type';
import type { ControllerErrorReason, ControllerSession } from '@/services/controller.type';

/**
 * Holds the lighting modes and the controller connection. While connected, changes are
 * shown at once and then replaced by the state the controller reports. Without a
 * connection, changes stay in the app (demo mode). Reconnects by itself to the last controller,
 * until the rider disconnects.
 */
const useLighting = (): UseLightingResult => {
  const sessionRef = useRef<ControllerSession | null>(null);
  const isBusyRef = useRef(false);
  // Tells whether the rider waits for the running attempt, and so should see how it goes.
  const isRequestedRef = useRef(false);
  const failedReconnectsRef = useRef(0);
  const isMountedRef = useRef(true);
  const lastLitModesRef = useRef<LightingModes>(FIRST_LIT_MODES);
  const [lightingState, setLightingState] = useState<LightingState>(DEFAULT_LIGHTING_STATE);
  const [connectionStatus, setConnectionStatus] = useState<ConnectionStatus>('demo');
  const [connectionError, setConnectionError] = useState<string | null>(null);
  const [connectionErrorReason, setConnectionErrorReason] = useState<ControllerErrorReason | null>(
    null,
  );
  const [knownId, setKnownId] = useState<string | null>(null);
  const [areOutputsDisabled, setAreOutputsDisabled] = useState(false);
  const [activities, setActivities] = useState<ControllerActivity[]>([]);

  useEffect(() => {
    isMountedRef.current = true;

    return () => {
      isMountedRef.current = false;
      void sessionRef.current?.close();
      sessionRef.current = null;
    };
  }, []);

  useEffect(() => {
    loadControllerId()
      .then(id => {
        if (isMountedRef.current) {
          // A connection made in the meantime is newer.
          setKnownId(current => current ?? id);
        }
      })
      .catch(() => undefined);
  }, []);

  useEffect(() => {
    if (isAnyLightOn(lightingState)) {
      lastLitModesRef.current = lightingState;
    }
  }, [lightingState]);

  /**
   * Opens a session with any controller, or quietly with a known one.
   */
  const openSession = useCallback(async (reconnectId?: string) => {
    let isFound = false;

    isBusyRef.current = true;

    try {
      const session = await openController(
        {
          onConnecting: () => {
            isFound = true;
            setConnectionError(null);
            setConnectionErrorReason(null);
            setConnectionStatus('connecting');
          },
          onState: state => {
            setLightingState(state.lighting);
            setAreOutputsDisabled(state.areOutputsDisabled);
            setActivities(state.activities);
          },
          onDisconnected: () => {
            sessionRef.current = null;
            setActivities([]);
            setConnectionStatus('demo');
            setConnectionError(
              'Connection lost. The lights keep their last mode. The app reconnects when your controller is close by.',
            );
          },
        },
        { knownId: reconnectId },
      );

      if (!isMountedRef.current) {
        await session.close();
        return;
      }
      sessionRef.current = session;
      failedReconnectsRef.current = 0;
      setConnectionStatus('connected');
      setKnownId(session.id);
      // Without it the app only cannot reconnect after a restart.
      storeControllerId(session.id).catch(() => undefined);
    } catch (error) {
      if (reconnectId && isFound) {
        failedReconnectsRef.current += 1;
      }
      setConnectionStatus('demo');

      if (!isRequestedRef.current) {
        return;
      }
      setConnectionErrorReason(error instanceof ControllerError ? error.reason : null);
      setConnectionError(
        error instanceof ControllerError
          ? error.message
          : 'Could not connect. If this keeps happening, remove CoLight in the phone’s Bluetooth settings and pair again.',
      );
    } finally {
      isBusyRef.current = false;
      isRequestedRef.current = false;
    }
  }, []);

  /**
   * Finds the controller and connects to it. Joins an automatic attempt that is already running.
   */
  const connect = useCallback(async () => {
    if (isRequestedRef.current || sessionRef.current) {
      return;
    }
    isRequestedRef.current = true;
    failedReconnectsRef.current = 0;
    setConnectionError(null);
    setConnectionErrorReason(null);

    if (isBusyRef.current) {
      // Keeps "connecting" when the controller was already found.
      setConnectionStatus(current => (current === 'demo' ? 'searching' : current));
      return;
    }
    setConnectionStatus('searching');
    await openSession();
  }, [openSession]);

  /**
   * Looks for the last controller without bothering the rider.
   */
  const reconnect = useCallback(async () => {
    const hasGivenUp = failedReconnectsRef.current >= MAX_FAILED_RECONNECTS;

    if (knownId && !hasGivenUp && !isBusyRef.current && !sessionRef.current) {
      await openSession(knownId);
    }
  }, [knownId, openSession]);

  useAutoReconnect(knownId !== null && connectionStatus === 'demo', reconnect);

  /**
   * Ends the connection, and stays disconnected until the rider connects again. The lights keep
   * their modes.
   */
  const disconnect = useCallback(async () => {
    const session = sessionRef.current;

    sessionRef.current = null;
    setActivities([]);
    setConnectionStatus('demo');
    setKnownId(null);
    clearControllerId().catch(() => undefined);
    await session?.close();
  }, []);

  /**
   * Shows a change at once and sends it when connected.
   */
  const applyChange = useCallback((change: Partial<LightingState>, command: LightingCommand) => {
    setLightingState(current => ({ ...current, ...change }));
    sessionRef.current?.send(command);
  }, []);

  /**
   * Sets the halo mode.
   */
  const setHalo = useCallback(
    (halo: HaloMode) => applyChange({ halo }, { type: 'halo', value: halo }),
    [applyChange],
  );

  /**
   * Sets the main beam mode.
   */
  const setBeam = useCallback(
    (beam: BeamMode) => applyChange({ beam }, { type: 'beam', value: beam }),
    [applyChange],
  );

  /**
   * Sets the flasher mode.
   */
  const setFlasher = useCallback(
    (flasher: FlasherMode) => applyChange({ flasher }, { type: 'flasher', value: flasher }),
    [applyChange],
  );

  /**
   * Sets the brightness in percent.
   */
  const setBrightness = useCallback(
    (brightness: number) => applyChange({ brightness }, { type: 'brightness', value: brightness }),
    [applyChange],
  );

  /**
   * Sets halo, beam and flasher together.
   */
  const applyModes = useCallback(
    ({ halo, beam, flasher }: LightingModes) => {
      setHalo(halo);
      setBeam(beam);
      setFlasher(flasher);
    },
    [setHalo, setBeam, setFlasher],
  );

  /**
   * Turns all lights off. Brightness is kept, as on the bike.
   */
  const turnAllOff = useCallback(
    () => applyChange({ halo: 'off', beam: 'off', flasher: 'off' }, { type: 'allOff' }),
    [applyChange],
  );

  /**
   * Sets the lights to a preset's modes, or turns them off when they already match it.
   */
  const toggleModes = useCallback(
    (modes: LightingModes) => {
      if (hasSameModes(lightingState, modes)) {
        turnAllOff();
      } else {
        applyModes(modes);
      }
    },
    [lightingState, turnAllOff, applyModes],
  );

  /**
   * Turns all lights off, or back on in the modes they last had.
   */
  const toggleAll = useCallback(() => {
    if (isAnyLightOn(lightingState)) {
      turnAllOff();
    } else {
      applyModes(lastLitModesRef.current);
    }
  }, [lightingState, turnAllOff, applyModes]);

  return {
    lightingState,
    connectionStatus,
    connectionError,
    connectionErrorReason,
    areOutputsDisabled,
    activities,
    connect,
    disconnect,
    setHalo,
    setBeam,
    setFlasher,
    setBrightness,
    toggleModes,
    toggleAll,
  };
};

export default useLighting;
