import { act, fireEvent, screen } from '@testing-library/react-native';

import Home from '@/pages/Home';

import { openController } from '@/services/controller';

import { renderApp } from '@/testing/renderApp';

import type { ControllerEvents } from '@/services/controller.type';

const mockPush = jest.fn();

jest.mock('expo-router', () => ({
  useRouter: () => ({ push: mockPush, back: jest.fn(), replace: jest.fn(), canGoBack: () => true }),
}));

jest.mock('@react-native-async-storage/async-storage', () =>
  jest.requireActual('@react-native-async-storage/async-storage/jest/async-storage-mock'),
);

jest.mock('@/services/controller', () => ({
  ...jest.requireActual('@/services/controller'),
  openController: jest.fn(),
}));

describe('Home', () => {
  beforeEach(() => jest.clearAllMocks());

  it('applies a preset and marks it as active', async () => {
    await renderApp(<Home />);

    await fireEvent.press(screen.getByLabelText('Preset Night ride'));

    expect(screen.getByLabelText('Preset Night ride')).toBeSelected();
  });

  it('turns the lights off when the active preset is pressed again', async () => {
    await renderApp(<Home />);

    await fireEvent.press(screen.getByLabelText('Preset Night ride'));
    await fireEvent.press(screen.getByLabelText('Preset Daytime'));
    expect(screen.getByLabelText('Preset Night ride')).not.toBeSelected();
    expect(screen.getByLabelText('Preset Daytime')).toBeSelected();

    await fireEvent.press(screen.getByLabelText('Preset Daytime'));
    expect(screen.getByLabelText('Preset Daytime')).not.toBeSelected();
  });

  it('opens the presets, notifications and settings', async () => {
    await renderApp(<Home />);

    await fireEvent.press(screen.getByLabelText('Manage presets'));
    await fireEvent.press(screen.getByLabelText(/^Notifications/));
    await fireEvent.press(screen.getByLabelText('Settings'));

    expect(mockPush.mock.calls).toEqual([['/presets'], ['/notifications'], ['/settings']]);
  });

  it('shows no made-up readings, and live status from the controller once connected', async () => {
    let controller: ControllerEvents | undefined;
    const state = {
      lighting: { halo: 'off', beam: 'off', flasher: 'off', brightness: 100 },
      areOutputsDisabled: false,
    } as const;

    jest.mocked(openController).mockImplementation(async events => {
      controller = events;
      events.onState({ ...state, activities: ['horn', 'rightTurn'] });
      return { id: 'AA:BB', send: jest.fn(), close: jest.fn(async () => undefined) };
    });
    await renderApp(<Home />);
    expect(screen.getByLabelText('Status: Not connected')).toBeTruthy();

    await fireEvent.press(screen.getByLabelText('Connect'));

    expect(mockPush).toHaveBeenCalledWith('/connect');
    expect(screen.getByLabelText('Status: Right turn + Horn')).toBeTruthy();
    expect(screen.getByLabelText('Volt meter: no reading')).toBeTruthy();
    expect(screen.getAllByLabelText(/lamp, .+: no reading/)).toHaveLength(4);

    await act(() => controller?.onState({ ...state, activities: [] }));

    expect(screen.getByLabelText('Status: No signals')).toBeTruthy();
  });
});
