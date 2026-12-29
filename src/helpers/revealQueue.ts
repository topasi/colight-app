import { REVEAL_STEP_MS } from '@/constants/motion';

type Turn = { order: number; onTurn: (delay: number) => void };

// Long enough for the parts of a new screen to ask for their turns together.
const COLLECT_MS = 50;
const CHECK_MS = 60;

const waitingParts = new Set<() => void>();
let turns: Turn[] = [];
let nextStart = 0;
let isCheckPlanned = false;
let isHeld = false;

/**
 * Gives the collected parts their turns in order, after any that are still appearing. Parts with the
 * same order appear together.
 */
const giveTurns = () => {
  if (isHeld) {
    return;
  }
  const now = Date.now();
  const sorted = turns.sort((a, b) => a.order - b.order);
  let start = Math.max(now, nextStart);

  turns = [];
  sorted.forEach(({ order, onTurn }, index) => {
    if (index > 0 && order !== sorted[index - 1].order) {
      start += REVEAL_STEP_MS;
    }
    onTurn(start - now);
  });
  nextStart = start + REVEAL_STEP_MS;
};

/**
 * Asks for a turn to appear. Calls back with the milliseconds to wait. Returns a way to cancel.
 */
export const requestTurn = (order: number, onTurn: Turn['onTurn']) => {
  const turn = { order, onTurn };

  if (turns.length === 0) {
    setTimeout(giveTurns, COLLECT_MS);
  }
  turns.push(turn);

  return () => {
    turns = turns.filter(other => other !== turn);
  };
};

/**
 * Keeps every part waiting, while something covers the screen. Returns a way to let them appear.
 */
export const holdTurns = () => {
  isHeld = true;

  return () => {
    isHeld = false;
    giveTurns();
  };
};

/**
 * Registers a part that is not on screen yet. Its check runs after every scroll.
 */
export const waitForScroll = (check: () => void) => {
  waitingParts.add(check);

  return () => {
    waitingParts.delete(check);
  };
};

/**
 * Lets the waiting parts look whether they are on screen now. Costs nothing once all have appeared.
 */
export const checkWaitingParts = () => {
  if (isCheckPlanned || waitingParts.size === 0) {
    return;
  }
  isCheckPlanned = true;
  setTimeout(() => {
    isCheckPlanned = false;
    waitingParts.forEach(check => check());
  }, CHECK_MS);
};
