import { useCallback, useEffect, useState } from 'react';

import { loadPresets, storePresets } from '@/services/presetStorage';

import type { LightingModes } from '@/constants/lighting.type';
import type { Preset } from '@/constants/presets.type';
import type { UsePresetsResult } from '@/hooks/usePresets.type';

/**
 * The rider's own presets, kept on the phone.
 */
const usePresets = (): UsePresetsResult => {
  const [savedPresets, setSavedPresets] = useState<Preset[]>([]);

  useEffect(() => {
    let isMounted = true;

    loadPresets()
      .then(presets => {
        if (isMounted) {
          setSavedPresets(presets);
        }
      })
      .catch(() => undefined);

    return () => {
      isMounted = false;
    };
  }, []);

  /**
   * Saves modes under a name. Rejects when the phone could not store them.
   */
  const savePreset = useCallback(async (name: string, { halo, beam, flasher }: LightingModes) => {
    const preset = { id: `saved-${Date.now()}`, name, modes: { halo, beam, flasher } };
    const presets = [...(await loadPresets()), preset];

    await storePresets(presets);
    setSavedPresets(presets);
  }, []);

  /**
   * Removes a saved preset.
   */
  const deletePreset = useCallback(async (id: string) => {
    const presets = (await loadPresets()).filter(preset => preset.id !== id);

    await storePresets(presets);
    setSavedPresets(presets);
  }, []);

  return { savedPresets, savePreset, deletePreset };
};

export default usePresets;
