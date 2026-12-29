const SAMPLES = 16;

/**
 * Interpolation that follows a curve between two moments, and stands still before and after them.
 * The curve is given as points, because native animations only move in straight lines between them.
 */
export const getCurve = (start: number, end: number, getValue: (progress: number) => number) => {
  const steps = Array.from({ length: SAMPLES + 1 }, (_, index) => index / SAMPLES);

  return {
    inputRange: steps.map(step => start + step * (end - start)),
    outputRange: steps.map(getValue),
    extrapolate: 'clamp' as const,
  };
};
