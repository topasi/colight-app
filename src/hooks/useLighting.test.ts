import { act, renderHook } from '@testing-library/react-native';

import { DEFAULT_LIGHTING_STATE } from '@/constants/lighting';

import useLighting from '@/hooks/useLighting';

describe('useLighting', () => {
  it('starts with everything off at 100% brightness', async () => {
    const { result } = await renderHook(() => useLighting());

    expect(result.current.lightingState).toEqual(DEFAULT_LIGHTING_STATE);
  });

  it('updates each mode independently', async () => {
    const { result } = await renderHook(() => useLighting());

    await act(() => {
      result.current.setHalo('amber');
      result.current.setBeam('combined');
      result.current.setFlasher('simultaneous');
      result.current.setBrightness('40');
    });

    expect(result.current.lightingState).toEqual({
      halo: 'amber',
      beam: 'combined',
      flasher: 'simultaneous',
      brightness: '40',
    });
  });

  it('turns all off but keeps brightness', async () => {
    const { result } = await renderHook(() => useLighting());

    await act(() => {
      result.current.setHalo('white');
      result.current.setBeam('low');
      result.current.setBrightness('70');
    });
    await act(() => {
      result.current.turnAllOff();
    });

    expect(result.current.lightingState).toEqual({ ...DEFAULT_LIGHTING_STATE, brightness: '70' });
  });
});
