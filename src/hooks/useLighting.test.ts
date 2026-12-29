import { act, renderHook } from '@testing-library/react-native';

import {
  FIRST_RECONNECT_MS,
  MAX_FAILED_RECONNECTS,
  RECONNECT_PAUSE_MS,
} from '@/constants/bluetooth';
import { DEFAULT_LIGHTING_STATE } from '@/constants/lighting';

import useLighting from '@/hooks/useLighting';

import { ControllerError, openController } from '@/services/controller';
import {
  clearControllerId,
  loadControllerId,
  storeControllerId,
} from '@/services/controllerStorage';

import type { LightingModes } from '@/constants/lighting.type';
import type { ControllerEvents } from '@/services/controller.type';

jest.mock('@/services/controller', () => ({
  ...jest.requireActual('@/services/controller'),
  openController: jest.fn(),
}));

jest.mock('@/services/controllerStorage', () => ({
  loadControllerId: jest.fn(async () => null),
  storeControllerId: jest.fn(async () => undefined),
  clearControllerId: jest.fn(async () => undefined),
}));

const ID = 'AA:BB';
const send = jest.fn();
const close = jest.fn(async () => undefined);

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
      result.current.setBrightness(40);
    });

    expect(result.current.lightingState).toEqual({
      halo: 'amber',
      beam: 'combined',
      flasher: 'simultaneous',
      brightness: 40,
    });
  });

  it('turns all off but keeps brightness', async () => {
    const { result } = await renderHook(() => useLighting());

    await act(() => {
      result.current.setHalo('white');
      result.current.setBeam('low');
      result.current.setBrightness(70);
    });
    await act(() => {
      result.current.toggleAll();
    });

    expect(result.current.lightingState).toEqual({ ...DEFAULT_LIGHTING_STATE, brightness: 70 });
  });

  it('turns the lights back on as they were', async () => {
    const { result } = await renderHook(() => useLighting());

    await act(() => result.current.toggleAll());
    expect(result.current.lightingState).toMatchObject({ halo: 'white', beam: 'low' });

    await act(() => {
      result.current.setHalo('amber');
      result.current.setBeam('off');
      result.current.setFlasher('alternating');
    });
    await act(() => result.current.toggleAll());
    expect(result.current.lightingState).toEqual(DEFAULT_LIGHTING_STATE);

    await act(() => result.current.toggleAll());
    expect(result.current.lightingState).toMatchObject({
      halo: 'amber',
      beam: 'off',
      flasher: 'alternating',
    });
  });

  describe('with a controller', () => {
    let controller: ControllerEvents;

    beforeEach(() => {
      jest.clearAllMocks();
      jest.mocked(openController).mockImplementation(async events => {
        controller = events;
        events.onState({
          lighting: { halo: 'white', beam: 'off', flasher: 'off', brightness: 70 },
          areOutputsDisabled: true,
          activities: ['leftTurn'],
        });
        return { id: ID, send, close };
      });
    });

    it('takes over the controller state and sends changes', async () => {
      const { result } = await renderHook(() => useLighting());

      await act(() => result.current.connect());

      expect(result.current.connectionStatus).toBe('connected');
      expect(result.current.areOutputsDisabled).toBe(true);
      expect(result.current.activities).toEqual(['leftTurn']);
      expect(result.current.lightingState.halo).toBe('white');
      expect(send).not.toHaveBeenCalled();

      await act(() => result.current.setBrightness(40));
      await act(() => result.current.toggleAll());

      expect(send.mock.calls).toEqual([[{ type: 'brightness', value: 40 }], [{ type: 'allOff' }]]);
    });

    it('sends one command per mode for a preset, and one to turn it off', async () => {
      const preset: LightingModes = { halo: 'amber', beam: 'low', flasher: 'alternating' };
      const { result } = await renderHook(() => useLighting());
      await act(() => result.current.connect());

      await act(() => result.current.toggleModes(preset));

      expect(result.current.lightingState).toMatchObject(preset);

      await act(() => result.current.toggleModes(preset));

      expect(result.current.lightingState).toMatchObject({
        halo: 'off',
        beam: 'off',
        flasher: 'off',
      });
      expect(send.mock.calls).toEqual([
        [{ type: 'halo', value: 'amber' }],
        [{ type: 'beam', value: 'low' }],
        [{ type: 'flasher', value: 'alternating' }],
        [{ type: 'allOff' }],
      ]);
    });

    it('goes back to demo mode when the connection is lost', async () => {
      const { result } = await renderHook(() => useLighting());
      await act(() => result.current.connect());

      await act(() => controller.onDisconnected());
      await act(() => result.current.setHalo('amber'));

      expect(result.current.connectionStatus).toBe('demo');
      expect(result.current.activities).toEqual([]);
      expect(result.current.connectionError).toMatch(/Connection lost/);
      expect(send).not.toHaveBeenCalled();
    });

    it('disconnects on request and on unmount', async () => {
      const { result, unmount } = await renderHook(() => useLighting());
      await act(() => result.current.connect());
      await act(() => result.current.disconnect());

      expect(close).toHaveBeenCalledTimes(1);
      expect(result.current.connectionError).toBeNull();

      await act(() => result.current.connect());
      await unmount();

      expect(close).toHaveBeenCalledTimes(2);
    });

    describe('used before', () => {
      /**
       * Lets time pass, and the work that follows.
       */
      const wait = (ms: number) => act(async () => jest.advanceTimersByTimeAsync(ms));

      beforeEach(() => {
        jest.useFakeTimers();
        jest.mocked(loadControllerId).mockResolvedValue(ID);
      });

      afterEach(() => {
        jest.useRealTimers();
        jest.mocked(loadControllerId).mockResolvedValue(null);
      });

      it('reconnects when the app opens, and keeps trying without errors', async () => {
        jest.mocked(openController).mockRejectedValueOnce(new ControllerError('Not found.'));
        const { result } = await renderHook(() => useLighting());

        await wait(FIRST_RECONNECT_MS);
        expect(openController).toHaveBeenCalledWith(expect.anything(), { knownId: ID });
        expect(result.current.connectionStatus).toBe('demo');
        expect(result.current.connectionError).toBeNull();

        await wait(RECONNECT_PAUSE_MS);
        expect(result.current.connectionStatus).toBe('connected');
      });

      it('reconnects after a lost connection, but not after disconnecting', async () => {
        const { result } = await renderHook(() => useLighting());
        await wait(FIRST_RECONNECT_MS);
        expect(storeControllerId).toHaveBeenCalledWith(ID);

        await act(() => controller.onDisconnected());
        await wait(FIRST_RECONNECT_MS);
        expect(result.current.connectionStatus).toBe('connected');
        expect(openController).toHaveBeenCalledTimes(2);

        await act(() => result.current.disconnect());
        await wait(RECONNECT_PAUSE_MS * 3);
        expect(clearControllerId).toHaveBeenCalled();
        expect(openController).toHaveBeenCalledTimes(2);
      });

      it('shows how a running attempt ends once the rider asks to connect', async () => {
        let fail: (error: Error) => void = () => undefined;
        jest.mocked(openController).mockImplementationOnce(
          () =>
            new Promise((_, reject) => {
              fail = reject;
            }),
        );
        const { result } = await renderHook(() => useLighting());
        await wait(FIRST_RECONNECT_MS);

        await act(() => result.current.connect());
        expect(result.current.connectionStatus).toBe('searching');
        expect(openController).toHaveBeenCalledTimes(1);

        await act(async () => fail(new ControllerError('Not found.')));
        expect(result.current.connectionError).toBe('Not found.');
      });

      it('gives up on a controller that is found but does not connect', async () => {
        jest.mocked(openController).mockImplementation(async events => {
          events.onConnecting();
          throw new ControllerError('Pairing did not finish.');
        });
        await renderHook(() => useLighting());

        await wait(RECONNECT_PAUSE_MS * 10);

        expect(openController).toHaveBeenCalledTimes(MAX_FAILED_RECONNECTS);
      });
    });

    it('shows known errors and hides technical ones', async () => {
      const { result } = await renderHook(() => useLighting());

      jest.mocked(openController).mockRejectedValueOnce(new ControllerError('Turn on Bluetooth.'));
      await act(() => result.current.connect());
      expect(result.current.connectionError).toBe('Turn on Bluetooth.');

      jest.mocked(openController).mockRejectedValueOnce('GATT status=133');
      await act(() => result.current.connect());
      expect(result.current.connectionError).toMatch(/Could not connect/);
      expect(result.current.connectionStatus).toBe('demo');
    });
  });
});
