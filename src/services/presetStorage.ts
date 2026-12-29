import AsyncStorage from '@react-native-async-storage/async-storage';

import { BEAM_OPTIONS, FLASHER_OPTIONS, HALO_OPTIONS } from '@/constants/lighting';

import type { ModeOption } from '@/constants/lighting.type';
import type { Preset } from '@/constants/presets.type';

const STORAGE_KEY = 'colight.presets';

/**
 * Tells whether a stored value is still a mode this app knows.
 */
const isKnownMode = (value: unknown, options: ModeOption<string>[]) =>
  value === 'off' || options.some(option => option.value === value);

/**
 * Tells whether stored data is a usable preset.
 */
const isPreset = (item: Partial<Preset> | null): item is Preset =>
  typeof item?.id === 'string' &&
  typeof item.name === 'string' &&
  isKnownMode(item.modes?.halo, HALO_OPTIONS) &&
  isKnownMode(item.modes?.beam, BEAM_OPTIONS) &&
  isKnownMode(item.modes?.flasher, FLASHER_OPTIONS);

/**
 * Reads the rider's saved presets. Damaged entries are skipped.
 */
export const loadPresets = async (): Promise<Preset[]> => {
  const stored = await AsyncStorage.getItem(STORAGE_KEY);

  try {
    const items: unknown = JSON.parse(stored ?? '[]');

    return Array.isArray(items) ? items.filter(isPreset) : [];
  } catch {
    return [];
  }
};

/**
 * Replaces the rider's saved presets.
 */
export const storePresets = (presets: Preset[]) =>
  AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(presets));
