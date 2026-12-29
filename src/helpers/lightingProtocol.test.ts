import { decodeState, encodeCommand } from '@/helpers/lightingProtocol';

describe('lightingProtocol', () => {
  // Same bytes as colight-controller/test/test_app_control.
  it('encodes every command', () => {
    expect(encodeCommand({ type: 'halo', value: 'amber' })).toEqual([1, 1, 2]);
    expect(encodeCommand({ type: 'beam', value: 'combined' })).toEqual([1, 2, 2]);
    expect(encodeCommand({ type: 'flasher', value: 'alternating' })).toEqual([1, 3, 1]);
    expect(encodeCommand({ type: 'brightness', value: 55 })).toEqual([1, 4, 55]);
    expect(encodeCommand({ type: 'allOff' })).toEqual([1, 5, 0]);
  });

  it('keeps brightness inside what the controller accepts', () => {
    expect(encodeCommand({ type: 'brightness', value: 0 })).toEqual([1, 4, 10]);
    expect(encodeCommand({ type: 'brightness', value: 140 })).toEqual([1, 4, 100]);
  });

  it('decodes a state packet', () => {
    expect(decodeState([1, 2, 1, 2, 65, 0x26])).toEqual({
      lighting: { halo: 'amber', beam: 'low', flasher: 'simultaneous', brightness: 65 },
      areOutputsDisabled: true,
      activities: ['rightTurn', 'passing'],
    });
    expect(decodeState([1, 0, 0, 0, 100, 0x19])?.activities).toEqual([
      'leftTurn',
      'horn',
      'welcome',
    ]);
    expect(decodeState([1, 0, 0, 0, 100, 0])?.areOutputsDisabled).toBe(false);
  });

  it.each([[[]], [[2, 0, 0, 0, 100, 0]], [[1, 3, 0, 0, 100, 0]], [[1, 0, 0, 0, 100]]])(
    'rejects %j',
    bytes => {
      expect(decodeState(bytes)).toBeNull();
    },
  );
});
