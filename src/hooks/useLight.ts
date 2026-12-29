import { BEAM_OPTIONS, FLASHER_OPTIONS, HALO_OPTIONS } from '@/constants/lighting';

import { useLightingContext } from '@/contexts/LightingContext';

import type { ModeOption } from '@/constants/lighting.type';
import type { LightId } from '@/constants/lights.type';
import type { LightControl } from '@/hooks/useLight.type';

/**
 * Builds the same controls for any light. Turning on starts at the first option.
 */
const createControl = <TMode extends string>(
  value: TMode | 'off',
  options: ModeOption<TMode>[],
  setMode: (mode: TMode | 'off') => void,
): LightControl => {
  const selected = options.find(option => option.value === value);

  return {
    options,
    selected,
    isOn: Boolean(selected),
    select: next => {
      const option = options.find(item => item.value === next);

      if (option) {
        setMode(option.value);
      }
    },
    toggle: () => setMode(selected ? 'off' : options[0].value),
  };
};

/**
 * State and controls of one light.
 */
const useLight = (light: LightId): LightControl => {
  const { lightingState, setHalo, setBeam, setFlasher } = useLightingContext();

  switch (light) {
    case 'halo':
      return createControl(lightingState.halo, HALO_OPTIONS, setHalo);
    case 'beam':
      return createControl(lightingState.beam, BEAM_OPTIONS, setBeam);
    case 'flasher':
      return createControl(lightingState.flasher, FLASHER_OPTIONS, setFlasher);
  }
};

export default useLight;
