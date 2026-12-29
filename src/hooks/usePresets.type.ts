import type { LightingModes } from '@/constants/lighting.type';
import type { Preset } from '@/constants/presets.type';

export type UsePresetsResult = {
  savedPresets: Preset[];
  savePreset: (name: string, modes: LightingModes) => Promise<void>;
  deletePreset: (id: string) => Promise<void>;
};
