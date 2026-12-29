import { describeModes, hasSameModes, isAnyLightOn } from '@/helpers/lightingModes';

describe('lightingModes', () => {
  it('describes the lights that are on', () => {
    expect(describeModes({ halo: 'white', beam: 'combined', flasher: 'off' })).toBe(
      'White halo · Low + High beam',
    );
    expect(describeModes({ halo: 'off', beam: 'off', flasher: 'off' })).toBe('All off');
  });

  it('compares modes and finds lit lights', () => {
    const modes = { halo: 'amber', beam: 'off', flasher: 'off' } as const;

    expect(hasSameModes(modes, { ...modes })).toBe(true);
    expect(hasSameModes(modes, { ...modes, beam: 'low' })).toBe(false);
    expect(isAnyLightOn(modes)).toBe(true);
    expect(isAnyLightOn({ ...modes, halo: 'off' })).toBe(false);
  });
});
