import { screen } from '@testing-library/react-native';

import Settings from '@/pages/Settings';

import { renderApp } from '@/testing/renderApp';

jest.mock('expo-router', () => ({
  useRouter: () => ({
    push: jest.fn(),
    back: jest.fn(),
    replace: jest.fn(),
    canGoBack: () => true,
  }),
}));

jest.mock('@react-native-async-storage/async-storage', () =>
  jest.requireActual('@react-native-async-storage/async-storage/jest/async-storage-mock'),
);

describe('Settings', () => {
  it('lists the planned settings and marks every group as coming soon', async () => {
    await renderApp(<Settings />);

    expect(screen.getByText('Welcome effect')).toBeTruthy();
    expect(screen.getByText('Firmware update')).toBeTruthy();
    expect(screen.getAllByText('Coming soon')).toHaveLength(5);
  });
});
