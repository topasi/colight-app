import type { Animated } from 'react-native';

export type LaunchStarProps = {
  /** Goes from 0 to 1 while the logo is drawn. */
  intro: Animated.Value;
  /** Brightness of the star while it switches on, from 0 to 1. */
  light: Animated.AnimatedInterpolation<number>;
  /** Goes from 0 to 1 and back, again and again. */
  pulse: Animated.Value;
  logoHeight: number;
};
