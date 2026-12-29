import AsyncStorage from '@react-native-async-storage/async-storage';
import { fireEvent, screen } from '@testing-library/react-native';

import Presets from '@/pages/Presets';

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

describe('Presets', () => {
  beforeEach(() => AsyncStorage.clear());

  it('saves the current lights under a name and deletes them again', async () => {
    await renderApp(<Presets />);
    await fireEvent.press(screen.getByLabelText('Preset Daytime'));
    await fireEvent.press(screen.getByText('Save as preset'));

    await fireEvent.changeText(screen.getByLabelText('Preset name'), ' Rain ');
    await fireEvent.press(screen.getByText('Save'));

    expect(await screen.findByLabelText('Preset Rain')).toBeSelected();

    await fireEvent.press(screen.getByLabelText('Delete preset Rain'));
    await fireEvent.press(screen.getByText('No, cancel'));

    expect(screen.getByLabelText('Preset Rain')).toBeTruthy();

    await fireEvent.press(screen.getByLabelText('Delete preset Rain'));
    await fireEvent.press(screen.getByText('Yes, delete'));

    expect(screen.queryByLabelText('Preset Rain')).toBeNull();
  });

  it('shows a message when saving fails', async () => {
    await renderApp(<Presets />);
    expect(screen.getByText('No saved presets yet')).toBeTruthy();
    await fireEvent.press(screen.getByLabelText('Preset Daytime'));
    await fireEvent.press(screen.getByText('Save as preset'));
    await fireEvent.changeText(screen.getByLabelText('Preset name'), 'Rain');
    jest.mocked(AsyncStorage.setItem).mockRejectedValueOnce(new Error('Storage is full'));

    await fireEvent.press(screen.getByText('Save'));

    expect(await screen.findByText('Could not save the preset')).toBeTruthy();
  });
});
