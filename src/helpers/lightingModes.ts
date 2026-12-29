import { BEAM_OPTIONS, FLASHER_OPTIONS, HALO_OPTIONS } from '@/constants/lighting';

import type { LightingModes } from '@/constants/lighting.type';

/**
 * Tells whether two sets of modes are the same, whatever the brightness.
 */
export const hasSameModes = (first: LightingModes, second: LightingModes) =>
  first.halo === second.halo && first.beam === second.beam && first.flasher === second.flasher;

/**
 * Tells whether any light is on.
 */
export const isAnyLightOn = ({ halo, beam, flasher }: LightingModes) =>
  halo !== 'off' || beam !== 'off' || flasher !== 'off';

/**
 * Lists the lights that are on, for example "White halo · Low beam".
 */
export const describeModes = ({ halo, beam, flasher }: LightingModes) => {
  const haloLabel = HALO_OPTIONS.find(option => option.value === halo)?.label;
  const beamLabel = BEAM_OPTIONS.find(option => option.value === beam)?.label;
  const flasherLabel = FLASHER_OPTIONS.find(option => option.value === flasher)?.label;
  const parts = [
    haloLabel && `${haloLabel} halo`,
    beamLabel && `${beamLabel} beam`,
    flasherLabel && `${flasherLabel} flasher`,
  ].filter(Boolean);

  return parts.join(' · ') || 'All off';
};
