import { AccessibilityInfo } from 'react-native';
import { act, render, screen } from '@testing-library/react-native';

import { COUNT_UP_MS } from '@/constants/motion';

import { MotionProvider } from '@/contexts/MotionContext';

import { checkWaitingParts } from '@/helpers/revealQueue';

import VoltMeter from '@/pages/Home/VoltMeter';

import Reveal from '@/components/Reveal';

jest.mock('@/helpers/isOnScreen', () => ({
  getIsOnScreen: (_view: unknown, _space: number, onResult: (isOnScreen: boolean) => void) =>
    onResult(mockIsOnScreen),
}));

let mockIsOnScreen = true;

/**
 * Renders a meter that appears first on its screen.
 */
const renderMeter = async (isReduced: boolean) => {
  jest.spyOn(AccessibilityInfo, 'isReduceMotionEnabled').mockResolvedValue(isReduced);
  await render(
    <MotionProvider>
      <Reveal order={0}>
        <VoltMeter volts={12.6} />
      </Reveal>
    </MotionProvider>,
  );
  await act(async () => undefined);
};

describe('MotionProvider', () => {
  beforeEach(() => jest.useFakeTimers());

  afterEach(() => {
    jest.useRealTimers();
    jest.restoreAllMocks();
  });

  it('counts a reading up from zero', async () => {
    await renderMeter(false);

    expect(screen.queryByText('12.6')).toBeNull();

    await act(async () => jest.advanceTimersByTime(200));
    await act(async () => jest.advanceTimersByTime(COUNT_UP_MS + 100));

    expect(screen.getByText('12.6')).toBeTruthy();
  });

  it('waits until the meter is on screen', async () => {
    mockIsOnScreen = false;
    await renderMeter(false);
    await act(async () => jest.advanceTimersByTime(COUNT_UP_MS * 2));
    expect(screen.queryByText('12.6')).toBeNull();

    mockIsOnScreen = true;
    checkWaitingParts();
    await act(async () => jest.advanceTimersByTime(200));
    await act(async () => jest.advanceTimersByTime(COUNT_UP_MS + 100));
    expect(screen.getByText('12.6')).toBeTruthy();
  });

  it('shows a reading at once when the phone asks for less motion', async () => {
    await renderMeter(true);

    expect(screen.getByText('12.6')).toBeTruthy();
  });
});
