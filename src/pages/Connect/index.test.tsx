import { Linking } from 'react-native';
import { act, fireEvent, screen } from '@testing-library/react-native';

import Connect from '@/pages/Connect';

import { ControllerError, openController } from '@/services/controller';

import { renderApp } from '@/testing/renderApp';

import type { ControllerEvents, ControllerSession } from '@/services/controller.type';

const mockDismissTo = jest.fn();

jest.mock('expo-router', () => ({
  useRouter: () => ({
    dismissTo: mockDismissTo,
    back: jest.fn(),
    replace: jest.fn(),
    canGoBack: () => true,
  }),
}));

jest.mock('@react-native-async-storage/async-storage', () =>
  jest.requireActual('@react-native-async-storage/async-storage/jest/async-storage-mock'),
);

jest.mock('@/services/controller', () => ({
  ...jest.requireActual('@/services/controller'),
  openController: jest.fn(),
}));

describe('Connect', () => {
  beforeEach(() => jest.clearAllMocks());

  it('follows the connection from searching to done', async () => {
    let controller: ControllerEvents | undefined;
    let finish: (session: ControllerSession) => void = () => undefined;

    jest.mocked(openController).mockImplementation(events => {
      controller = events;
      return new Promise(resolve => {
        finish = resolve;
      });
    });
    await renderApp(<Connect />);
    await fireEvent.press(screen.getByRole('button', { name: 'Connect' }));

    expect(screen.getByText('Looking for your CoLight Controller')).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Searching…' })).toBeDisabled();

    await act(() => controller?.onConnecting());

    expect(screen.getByText(/6-digit pairing code/)).toBeTruthy();
    expect(screen.getByText('CoLight Controller')).toBeTruthy();

    await act(async () =>
      finish({ id: 'AA:BB', send: jest.fn(), close: jest.fn(async () => undefined) }),
    );
    await fireEvent.press(screen.getByRole('button', { name: 'Done' }));

    expect(mockDismissTo).toHaveBeenCalledWith('/');
  });

  it('shows why it failed and tries again', async () => {
    jest.mocked(openController).mockRejectedValue(new ControllerError('Controller not found.'));
    await renderApp(<Connect />);
    await fireEvent.press(screen.getByRole('button', { name: 'Connect' }));

    expect(screen.getByText('Controller not found.')).toBeTruthy();

    await fireEvent.press(screen.getByRole('button', { name: 'Try again' }));

    expect(openController).toHaveBeenCalledTimes(2);
  });

  it.each([
    ['permissionDenied', 'Allow Bluetooth'],
    ['bluetoothOff', 'Turn on Bluetooth'],
  ] as const)('asks again after %s', async (reason, button) => {
    jest.mocked(openController).mockRejectedValue(new ControllerError('Needed.', reason));
    await renderApp(<Connect />);
    await fireEvent.press(screen.getByRole('button', { name: 'Connect' }));
    await fireEvent.press(screen.getByRole('button', { name: button }));

    expect(openController).toHaveBeenCalledTimes(2);
  });

  it('opens the phone settings when Android no longer asks', async () => {
    const openSettings = jest.spyOn(Linking, 'openSettings').mockResolvedValue(undefined);

    jest
      .mocked(openController)
      .mockRejectedValue(new ControllerError('Allow it.', 'permissionBlocked'));
    await renderApp(<Connect />);
    await fireEvent.press(screen.getByRole('button', { name: 'Connect' }));
    await fireEvent.press(screen.getByRole('button', { name: 'Open settings' }));

    expect(openSettings).toHaveBeenCalledTimes(1);
    expect(openController).toHaveBeenCalledTimes(1);

    await fireEvent.press(screen.getByRole('button', { name: 'Try again' }));

    expect(openController).toHaveBeenCalledTimes(2);
  });
});
