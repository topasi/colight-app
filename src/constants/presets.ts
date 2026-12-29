import type { Preset } from '@/constants/presets.type';

export const PRESET_NAME_MAX_LENGTH = 20;

export const BUILT_IN_PRESETS: Preset[] = [
  {
    id: 'night-ride',
    name: 'Night ride',
    icon: 'weather-night',
    modes: { halo: 'white', beam: 'low', flasher: 'off' },
  },
  {
    id: 'daytime',
    name: 'Daytime',
    icon: 'weather-sunny',
    modes: { halo: 'amber', beam: 'off', flasher: 'off' },
  },
  {
    id: 'full-beam',
    name: 'Full beam',
    icon: 'car-light-high',
    modes: { halo: 'white', beam: 'combined', flasher: 'off' },
  },
];
