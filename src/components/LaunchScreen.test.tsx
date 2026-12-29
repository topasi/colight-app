import { act, render, screen } from '@testing-library/react-native';

import { LAUNCH_MIN_MS } from '@/constants/motion';

import LaunchScreen from '@/components/LaunchScreen';

const onFinish = jest.fn();

/**
 * Lets time pass, and the closing animation after it.
 */
const wait = async (ms: number) => {
  await act(async () => jest.advanceTimersByTime(ms));
  await act(async () => jest.advanceTimersByTime(100));
};

describe('LaunchScreen', () => {
  beforeEach(() => {
    jest.useFakeTimers();
    jest.clearAllMocks();
  });

  afterEach(() => jest.useRealTimers());

  it('shows the logo long enough, even when the app is ready at once', async () => {
    await render(<LaunchScreen isReady onFinish={onFinish} />);

    expect(screen.getByLabelText('CoLight')).toBeTruthy();

    await wait(LAUNCH_MIN_MS - 200);
    expect(onFinish).not.toHaveBeenCalled();

    await wait(200);
    expect(onFinish).toHaveBeenCalledTimes(1);
  });

  it('stays until the app is ready', async () => {
    const { rerender } = await render(<LaunchScreen isReady={false} onFinish={onFinish} />);

    await wait(LAUNCH_MIN_MS * 2);
    expect(onFinish).not.toHaveBeenCalled();

    await rerender(<LaunchScreen isReady onFinish={onFinish} />);
    await wait(0);
    expect(onFinish).toHaveBeenCalledTimes(1);
  });
});
