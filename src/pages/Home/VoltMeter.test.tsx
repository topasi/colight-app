import { render, screen } from '@testing-library/react-native';

import VoltMeter from '@/pages/Home/VoltMeter';

describe('VoltMeter', () => {
  it('shows a reading', async () => {
    await render(<VoltMeter volts={12.64} />);

    expect(screen.getByLabelText('Volt meter: 12.6 volts')).toBeTruthy();
    expect(screen.getByText('12.6')).toBeTruthy();
    expect(screen.queryByText('Coming soon')).toBeNull();
  });

  it('shows 0 without a reading', async () => {
    await render(<VoltMeter volts={null} />);

    expect(screen.getByLabelText('Volt meter: no reading')).toBeTruthy();
    expect(screen.getByText('0')).toBeTruthy();
    expect(screen.getByText('Coming soon')).toBeTruthy();
  });
});
