import type {
  BeamMode,
  FlasherMode,
  HaloMode,
  LightingModes,
  LightingState,
  ModeOption,
} from '@/constants/lighting.type';

// The first option is what a mode turns on to, matching the firmware's
// first short press from OFF (halo -> white, beam -> low, flasher -> alternating).

export const HALO_OPTIONS: ModeOption<Exclude<HaloMode, 'off'>>[] = [
  { value: 'white', label: 'White', description: '4.5″ lamps', icon: 'circle-outline' },
  { value: 'amber', label: 'Amber', description: 'All four lamps', icon: 'circle-double' },
];

export const BEAM_OPTIONS: ModeOption<Exclude<BeamMode, 'off'>>[] = [
  { value: 'low', label: 'Low', description: 'Flat, wide beam', icon: 'car-light-dimmed' },
  { value: 'combined', label: 'Low + High', description: 'Wide and far', icon: 'car-light-high' },
];

export const FLASHER_OPTIONS: ModeOption<Exclude<FlasherMode, 'off'>>[] = [
  {
    value: 'alternating',
    label: 'Alternating',
    description: 'Left, then right',
    icon: 'swap-horizontal',
  },
  {
    value: 'simultaneous',
    label: 'Together',
    description: 'Both sides at once',
    icon: 'arrow-expand-horizontal',
  },
];

// Percent. The minimum matches the firmware's minBrightnessPercent: dimming never turns lamps off.
export const MIN_BRIGHTNESS = 10;
export const MAX_BRIGHTNESS = 100;
export const BRIGHTNESS_STEP = 5;

// What all lights turn on to when none has been on yet.
export const FIRST_LIT_MODES: LightingModes = { halo: 'white', beam: 'low', flasher: 'off' };

export const DEFAULT_LIGHTING_STATE: LightingState = {
  halo: 'off',
  beam: 'off',
  flasher: 'off',
  brightness: MAX_BRIGHTNESS,
};
