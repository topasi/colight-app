import AsyncStorage from '@react-native-async-storage/async-storage';

import { loadPresets, storePresets } from '@/services/presetStorage';

import type { Preset } from '@/constants/presets.type';

jest.mock('@react-native-async-storage/async-storage', () =>
  jest.requireActual('@react-native-async-storage/async-storage/jest/async-storage-mock'),
);

const PRESET: Preset = {
  id: 'saved-1',
  name: 'Rain',
  modes: { halo: 'amber', beam: 'low', flasher: 'off' },
};

describe('presetStorage', () => {
  beforeEach(() => AsyncStorage.clear());

  it('returns what was stored', async () => {
    expect(await loadPresets()).toEqual([]);

    await storePresets([PRESET]);

    expect(await loadPresets()).toEqual([PRESET]);
  });

  it('skips damaged entries and unknown modes', async () => {
    const unknownMode = { ...PRESET, modes: { ...PRESET.modes, halo: 'purple' } };

    await AsyncStorage.setItem(
      'colight.presets',
      JSON.stringify([null, 5, { id: 'x' }, unknownMode, PRESET]),
    );
    expect(await loadPresets()).toEqual([PRESET]);

    await AsyncStorage.setItem('colight.presets', '{broken');
    expect(await loadPresets()).toEqual([]);
  });
});
