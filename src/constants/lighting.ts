import type {
  BeamMode,
  BrightnessLevel,
  FlasherMode,
  HaloMode,
  LightingState,
  ModeOption,
} from '@/constants/lighting.type';

// The first option is what a mode turns on to, matching the firmware's
// first short press from OFF (halo -> white, beam -> low, flasher -> alternating).

export const HALO_OPTIONS: ModeOption<Exclude<HaloMode, 'off'>>[] = [
  { value: 'white', label: 'White' },
  { value: 'amber', label: 'Amber' },
];

export const BEAM_OPTIONS: ModeOption<Exclude<BeamMode, 'off'>>[] = [
  { value: 'low', label: 'Low' },
  { value: 'combined', label: 'Low + High' },
];

export const FLASHER_OPTIONS: ModeOption<Exclude<FlasherMode, 'off'>>[] = [
  { value: 'alternating', label: 'Alternating' },
  { value: 'simultaneous', label: 'Together' },
];

export const BRIGHTNESS_OPTIONS: ModeOption<BrightnessLevel>[] = [
  { value: '40', label: '40%' },
  { value: '70', label: '70%' },
  { value: '100', label: '100%' },
];

export const DEFAULT_LIGHTING_STATE: LightingState = {
  halo: 'off',
  beam: 'off',
  flasher: 'off',
  brightness: '100',
};
