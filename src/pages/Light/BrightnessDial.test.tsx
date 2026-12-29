import { fireEvent, screen } from '@testing-library/react-native';

import BrightnessDial from '@/pages/Light/BrightnessDial';

import { renderApp } from '@/testing/renderApp';

jest.mock('@react-native-async-storage/async-storage', () =>
  jest.requireActual('@react-native-async-storage/async-storage/jest/async-storage-mock'),
);

describe('BrightnessDial', () => {
  it('steps the brightness and stops at the limits', async () => {
    const onChange = jest.fn();
    await renderApp(<BrightnessDial value={95} isLit onChange={onChange} />);

    await fireEvent.press(screen.getByLabelText('More brightness'));
    await fireEvent.press(screen.getByLabelText('Less brightness'));

    expect(onChange.mock.calls).toEqual([[100], [90]]);
    expect(screen.queryByText('Coming soon')).toBeNull();
  });

  it('cannot go below the minimum', async () => {
    await renderApp(<BrightnessDial value={10} isLit onChange={jest.fn()} />);

    expect(screen.getByLabelText('Less brightness')).toBeDisabled();
  });
});
