import { fireEvent, screen } from '@testing-library/react-native';

import Light from '@/pages/Light';

import { renderApp } from '@/testing/renderApp';

const mockPush = jest.fn();

jest.mock('expo-router', () => ({
  useIsFocused: () => true,
  useRouter: () => ({ push: mockPush, back: jest.fn(), replace: jest.fn(), canGoBack: () => true }),
}));

jest.mock('@react-native-async-storage/async-storage', () =>
  jest.requireActual('@react-native-async-storage/async-storage/jest/async-storage-mock'),
);

describe('Light', () => {
  it('chooses modes and switches the light off and on', async () => {
    await renderApp(<Light light="halo" />);
    expect(screen.getByLabelText('Switch on')).toBeTruthy();

    await fireEvent.press(screen.getByLabelText('Halo Amber'));

    expect(screen.getByLabelText('Halo Amber')).toBeChecked();
    expect(screen.getByText('All four lamps')).toBeTruthy();

    await fireEvent.press(screen.getByLabelText('Switch off'));
    expect(screen.getByLabelText('Halo Amber')).not.toBeChecked();

    await fireEvent.press(screen.getByLabelText('Switch on'));
    expect(screen.getByLabelText('Halo White')).toBeChecked();
  });

  it.each([
    ['beam', 'Main beam Low + High'],
    ['flasher', 'Flasher Together'],
  ] as const)('controls the %s', async (light, label) => {
    await renderApp(<Light light={light} />);

    await fireEvent.press(screen.getByLabelText(label));

    expect(screen.getByLabelText(label)).toBeChecked();
  });

  it('keeps brightness locked until the lamps can be dimmed', async () => {
    await renderApp(<Light light="beam" />);

    expect(screen.getByText('100%')).toBeTruthy();
    expect(screen.getByLabelText('More brightness')).toBeDisabled();
    expect(screen.getByLabelText('Less brightness')).toBeDisabled();
  });

  it('opens the settings', async () => {
    await renderApp(<Light light="halo" />);

    await fireEvent.press(screen.getByLabelText('Settings'));

    expect(mockPush).toHaveBeenCalledWith('/settings');
  });
});
