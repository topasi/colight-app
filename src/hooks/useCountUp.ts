import { useContext, useEffect, useState } from 'react';
import { Animated, Easing, useAnimatedValue } from 'react-native';

import { COUNT_UP_MS } from '@/constants/motion';

import { useIsMotionReduced } from '@/contexts/MotionContext';
import { RevealContext } from '@/contexts/RevealContext';

// Limits how often a meter is drawn again.
const STEPS = 30;

/**
 * Goes from 0 to 1 once, when the surrounding Reveal appears. A meter multiplies its reading by it
 * to count up. Always 1 outside a Reveal, or when the phone asks for less motion.
 */
export const useCountUp = () => {
  const delay = useContext(RevealContext);
  const isStill = useIsMotionReduced() || delay === null;
  const value = useAnimatedValue(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (isStill || delay === 'waiting') {
      return undefined;
    }
    const animation = Animated.timing(value, {
      toValue: 1,
      delay,
      duration: COUNT_UP_MS,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: false,
    });
    const listener = value.addListener(({ value: current }) =>
      setProgress(Math.round(current * STEPS) / STEPS),
    );

    animation.start();
    return () => {
      animation.stop();
      value.removeListener(listener);
    };
  }, [isStill, delay, value]);

  return isStill ? 1 : progress;
};
