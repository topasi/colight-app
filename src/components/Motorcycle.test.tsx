import { render, screen } from '@testing-library/react-native';

import Motorcycle from '@/components/Motorcycle';

describe('Motorcycle', () => {
  it('keeps the proportions of each view', async () => {
    const { rerender } = await render(<Motorcycle view="side" width={300} />);

    expect(screen.getByLabelText('Motorcycle')).toHaveStyle({ width: 300, height: 180 });

    await rerender(<Motorcycle view="top" width={130} />);

    expect(screen.getByLabelText('Motorcycle')).toHaveStyle({ width: 130, height: 300 });
  });
});
