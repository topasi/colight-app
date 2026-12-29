import { PaperProvider } from 'react-native-paper';
import { fireEvent, render, screen } from '@testing-library/react-native';

import { APP_THEME } from '@/constants/theme';

import ConnectionCard from '@/components/ConnectionCard';

import type { ConnectionCardProps } from '@/components/ConnectionCard.type';

const onConnect = jest.fn();
const onDisconnect = jest.fn();

/**
 * Renders the card with defaults for the props a test does not care about.
 */
const renderCard = (props: Partial<ConnectionCardProps>) =>
  render(
    <PaperProvider theme={APP_THEME}>
      <ConnectionCard
        status="demo"
        error={null}
        areOutputsDisabled={false}
        onConnect={onConnect}
        onDisconnect={onDisconnect}
        {...props}
      />
    </PaperProvider>,
  );

describe('ConnectionCard', () => {
  beforeEach(() => jest.clearAllMocks());

  it('connects from demo mode and shows errors', async () => {
    await renderCard({ error: 'Controller not found.' });

    expect(screen.getByText('Not connected')).toBeTruthy();
    expect(screen.getByText('Controller not found.')).toBeTruthy();

    await fireEvent.press(screen.getByLabelText('Connect'));

    expect(onConnect).toHaveBeenCalledTimes(1);
  });

  it.each(['searching', 'connecting'] as const)(
    'looks the same while %s, and still opens the Bluetooth screen',
    async status => {
      await renderCard({ status });

      expect(screen.getByText('Not connected')).toBeTruthy();

      await fireEvent.press(screen.getByLabelText('Connect'));

      expect(onConnect).toHaveBeenCalledTimes(1);
    },
  );

  it('shows the connected controller', async () => {
    await renderCard({ status: 'connected' });

    expect(screen.getByText('CoLight Controller')).toBeTruthy();
    expect(screen.getByText('Connected')).toBeTruthy();
    expect(screen.getByText('Lamp outputs on')).toBeTruthy();
  });

  it('disconnects, and tells when lamp outputs are off', async () => {
    await renderCard({ status: 'connected', areOutputsDisabled: true });

    expect(screen.getByText('Lamp outputs off')).toBeTruthy();

    await fireEvent.press(screen.getByLabelText('Disconnect'));

    expect(onDisconnect).toHaveBeenCalledTimes(1);
  });
});
