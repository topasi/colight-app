import { PaperProvider } from 'react-native-paper';
import { fireEvent, render, screen } from '@testing-library/react-native';

import { HALO_OPTIONS } from '@/constants/lighting';

import ModeCard from '@/pages/Lighting/ModeCard';

import type { HaloMode } from '@/constants/lighting.type';

/**
 * Renders a halo ModeCard with the given value and change handler.
 */
const renderCard = (value: HaloMode, onChange: (next: HaloMode) => void) =>
  render(
    <PaperProvider>
      <ModeCard
        title="Halo"
        description="Ring light"
        icon="circle-double"
        value={value}
        options={HALO_OPTIONS}
        onChange={onChange}
      />
    </PaperProvider>,
  );

describe('ModeCard', () => {
  it('turns on at the first option', async () => {
    const onChange = jest.fn();
    await renderCard('off', onChange);

    await fireEvent(screen.getByLabelText('Halo switch'), 'valueChange', true);

    expect(onChange).toHaveBeenCalledWith('white');
  });

  it('turns off from any mode', async () => {
    const onChange = jest.fn();
    await renderCard('amber', onChange);

    await fireEvent(screen.getByLabelText('Halo switch'), 'valueChange', false);

    expect(onChange).toHaveBeenCalledWith('off');
  });

  it('selects another mode while on', async () => {
    const onChange = jest.fn();
    await renderCard('white', onChange);

    await fireEvent.press(screen.getByLabelText('Halo Amber'));

    expect(onChange).toHaveBeenCalledWith('amber');
  });

  it('ignores mode buttons while off', async () => {
    const onChange = jest.fn();
    await renderCard('off', onChange);

    await fireEvent.press(screen.getByLabelText('Halo Amber'));

    expect(onChange).not.toHaveBeenCalled();
  });
});
