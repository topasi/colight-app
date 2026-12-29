import { useCallback, useState } from 'react';

import { DEFAULT_LIGHTING_STATE } from '@/constants/lighting';

import type {
  BeamMode,
  BrightnessLevel,
  FlasherMode,
  HaloMode,
  LightingState,
} from '@/constants/lighting.type';
import type { UseLightingResult } from '@/hooks/useLighting.type';

/**
 * Holds the requested lighting modes. Local state only for now; the Bluetooth
 * service will plug in here later, so the screen does not change.
 */
const useLighting = (): UseLightingResult => {
  const [lightingState, setLightingState] = useState<LightingState>(DEFAULT_LIGHTING_STATE);

  /**
   * Sets the halo mode.
   */
  const setHalo = useCallback((halo: HaloMode) => {
    setLightingState(current => ({ ...current, halo }));
  }, []);

  /**
   * Sets the main beam mode.
   */
  const setBeam = useCallback((beam: BeamMode) => {
    setLightingState(current => ({ ...current, beam }));
  }, []);

  /**
   * Sets the flasher mode.
   */
  const setFlasher = useCallback((flasher: FlasherMode) => {
    setLightingState(current => ({ ...current, flasher }));
  }, []);

  /**
   * Sets the brightness level.
   */
  const setBrightness = useCallback((brightness: BrightnessLevel) => {
    setLightingState(current => ({ ...current, brightness }));
  }, []);

  /**
   * Turns halo, beam and flasher off. Brightness is kept, as on the bike.
   */
  const turnAllOff = useCallback(() => {
    setLightingState(current => ({ ...current, halo: 'off', beam: 'off', flasher: 'off' }));
  }, []);

  return { lightingState, setHalo, setBeam, setFlasher, setBrightness, turnAllOff };
};

export default useLighting;
