import { screen } from '@testing-library/react-native';

import Notifications from '@/pages/Notifications';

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

describe('Notifications', () => {
  it('says that there are none yet', async () => {
    await renderApp(<Notifications />);

    expect(screen.getByText('No notifications yet')).toBeTruthy();
  });
});
