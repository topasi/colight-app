import { fireEvent, screen } from '@testing-library/react-native';

import { BUILT_IN_PRESETS } from '@/constants/presets';

import PresetButton from '@/components/PresetButton';
import TabBar from '@/components/TabBar';

import { renderApp } from '@/testing/renderApp';

import type { BottomTabBarProps } from 'expo-router/js-tabs';

jest.mock('@react-native-async-storage/async-storage', () =>
  jest.requireActual('@react-native-async-storage/async-storage/jest/async-storage-mock'),
);

const navigateToTab = jest.fn();
const titles = ['Home', 'Halo', 'Main beam', 'Flasher'];

const props = {
  state: { index: 0, routes: titles.map(title => ({ key: title, name: title })) },
  descriptors: Object.fromEntries(titles.map(title => [title, { options: { title } }])),
  emitter: { emit: () => ({ defaultPrevented: false }) },
  navigateToTab,
  insets: { top: 0, left: 0, right: 0, bottom: 0 },
} as unknown as BottomTabBarProps;

describe('TabBar', () => {
  beforeEach(() => jest.clearAllMocks());

  it('marks the open tab and opens the others', async () => {
    await renderApp(<TabBar {...props} />);

    expect(screen.getByLabelText('Home')).toBeSelected();

    await fireEvent.press(screen.getByLabelText('Home'));
    await fireEvent.press(screen.getByLabelText('Flasher'));

    expect(navigateToTab.mock.calls).toEqual([['Flasher']]);
  });

  it('switches all lights off and back on', async () => {
    await renderApp(
      <>
        <PresetButton preset={BUILT_IN_PRESETS[1]} />
        <TabBar {...props} />
      </>,
    );
    expect(screen.getByLabelText('All lights')).not.toBeChecked();

    await fireEvent.press(screen.getByLabelText('Preset Daytime'));
    expect(screen.getByLabelText('All lights')).toBeChecked();

    await fireEvent.press(screen.getByLabelText('All lights'));
    expect(screen.getByLabelText('Preset Daytime')).not.toBeSelected();
    expect(screen.getByLabelText('All lights')).not.toBeChecked();

    await fireEvent.press(screen.getByLabelText('All lights'));
    expect(screen.getByLabelText('Preset Daytime')).toBeSelected();
  });
});
