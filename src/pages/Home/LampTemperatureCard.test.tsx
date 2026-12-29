import { render, screen } from '@testing-library/react-native';

import { LAMPS } from '@/constants/lights';

import LampTemperatureCard from '@/pages/Home/LampTemperatureCard';

describe('LampTemperatureCard', () => {
  it('shows a reading, or none', async () => {
    const { rerender } = await render(<LampTemperatureCard lamp={LAMPS[0]} celsius={41.6} />);

    expect(screen.getByLabelText('Primary lamp, Left 4.5": 42 degrees Celsius')).toBeTruthy();

    await rerender(<LampTemperatureCard lamp={LAMPS[0]} celsius={null} />);

    expect(screen.getByLabelText('Primary lamp, Left 4.5": no reading')).toBeTruthy();
    expect(screen.getByText('0 °C')).toBeTruthy();
  });
});
