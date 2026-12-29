import { SafeAreaProvider } from 'react-native-safe-area-context';
import { PaperProvider } from 'react-native-paper';
import { fireEvent, render, screen } from '@testing-library/react-native';

import { APP_THEME } from '@/constants/theme';

import Lighting from '@/pages/Lighting';

const METRICS = {
  frame: { x: 0, y: 0, width: 390, height: 844 },
  insets: { top: 0, left: 0, right: 0, bottom: 0 },
};

/**
 * Renders the lighting screen inside its providers.
 */
const renderScreen = () =>
  render(
    <SafeAreaProvider initialMetrics={METRICS}>
      <PaperProvider theme={APP_THEME}>
        <Lighting />
      </PaperProvider>
    </SafeAreaProvider>,
  );

describe('Lighting screen', () => {
  it('shows every control and the demo-mode chip', async () => {
    await renderScreen();

    expect(screen.getByText('Halo')).toBeTruthy();
    expect(screen.getByText('Main beam')).toBeTruthy();
    expect(screen.getByText('Flasher')).toBeTruthy();
    expect(screen.getByText('Brightness')).toBeTruthy();
    expect(screen.getByText('Not connected · demo mode')).toBeTruthy();
  });

  it('enables All off once something is on, and turns everything off', async () => {
    await renderScreen();
    const allOff = screen.getByLabelText('All off');

    expect(allOff).toBeDisabled();

    await fireEvent(screen.getByLabelText('Halo switch'), 'valueChange', true);
    await fireEvent(screen.getByLabelText('Main beam switch'), 'valueChange', true);

    expect(screen.getByLabelText('Halo switch')).toHaveProp('value', true);
    expect(allOff).toBeEnabled();

    await fireEvent.press(allOff);

    expect(screen.getByLabelText('Halo switch')).toHaveProp('value', false);
    expect(screen.getByLabelText('Main beam switch')).toHaveProp('value', false);
  });
});
