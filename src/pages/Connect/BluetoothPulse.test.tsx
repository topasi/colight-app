import { AccessibilityInfo, Animated } from 'react-native';
import { act, render } from '@testing-library/react-native';

import BluetoothPulse from '@/pages/Connect/BluetoothPulse';

const start = jest.fn();
const stop = jest.fn();

describe('BluetoothPulse', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    jest.spyOn(Animated, 'loop').mockReturnValue({ start, stop, reset: jest.fn() });
  });

  afterEach(() => jest.restoreAllMocks());

  it('moves only while waiting', async () => {
    jest.spyOn(AccessibilityInfo, 'isReduceMotionEnabled').mockResolvedValue(false);
    const { rerender } = await render(
      <BluetoothPulse isWaiting isIdle={false} isCompact={false} />,
    );
    await act(async () => undefined);

    expect(start).toHaveBeenCalledTimes(1);

    await rerender(<BluetoothPulse isWaiting={false} isIdle={false} isCompact />);

    expect(stop).toHaveBeenCalledTimes(1);
    expect(start).toHaveBeenCalledTimes(1);
  });

  it('stays still when the phone asks for less motion', async () => {
    jest.spyOn(AccessibilityInfo, 'isReduceMotionEnabled').mockResolvedValue(true);
    await render(<BluetoothPulse isWaiting isIdle={false} isCompact={false} />);
    await act(async () => undefined);

    expect(start).not.toHaveBeenCalled();
  });
});
