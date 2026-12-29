import { REVEAL_STEP_MS } from '@/constants/motion';

import { checkWaitingParts, holdTurns, requestTurn, waitForScroll } from '@/helpers/revealQueue';

describe('revealQueue', () => {
  beforeEach(() => jest.useFakeTimers());

  afterEach(() => jest.useRealTimers());

  it('gives turns from top to bottom, one after the other', () => {
    const delays: Record<string, number> = {};

    requestTurn(12, delay => (delays.navigation = delay));
    requestTurn(1, delay => (delays.title = delay));
    requestTurn(1, delay => (delays.card = delay));
    requestTurn(0, delay => (delays.header = delay));
    requestTurn(5, () => (delays.gone = 0))();
    jest.runAllTimers();

    expect(delays).toEqual({
      header: 0,
      title: REVEAL_STEP_MS,
      card: REVEAL_STEP_MS,
      navigation: REVEAL_STEP_MS * 2,
    });

    // Scrolled into view while the first ones are still appearing.
    requestTurn(6, delay => (delays.late = delay));
    jest.runAllTimers();

    expect(delays.late).toBeGreaterThan(REVEAL_STEP_MS);
  });

  it('gives no turns while they are held', () => {
    const onTurn = jest.fn();
    const release = holdTurns();

    requestTurn(0, onTurn);
    jest.runAllTimers();
    expect(onTurn).not.toHaveBeenCalled();

    release();
    expect(onTurn).toHaveBeenCalledTimes(1);
  });

  it('checks a waiting part after scrolling until it has appeared', () => {
    const check = jest.fn();
    const stopWaiting = waitForScroll(check);

    checkWaitingParts();
    checkWaitingParts();
    jest.runAllTimers();
    expect(check).toHaveBeenCalledTimes(1);

    stopWaiting();
    checkWaitingParts();
    jest.runAllTimers();
    expect(check).toHaveBeenCalledTimes(1);
  });
});
