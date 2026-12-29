import { useEffect } from 'react';
import { Animated, Easing, useAnimatedValue } from 'react-native';

import { TRANSITION_MS } from '@/constants/motion';

import { useIsMotionReduced } from '@/contexts/MotionContext';

/**
 * Animated value that moves to 1 while active and back to 0 after. Runs natively, so use it only
 * for opacity, transforms and colors.
 */
export const useTransition = (isActive: boolean) => {
  const isReduced = useIsMotionReduced();
  const progress = useAnimatedValue(isActive ? 1 : 0);

  useEffect(() => {
    const animation = Animated.timing(progress, {
      toValue: isActive ? 1 : 0,
      duration: isReduced ? 0 : TRANSITION_MS,
      easing: Easing.out(Easing.quad),
      useNativeDriver: true,
    });

    animation.start();
    return () => animation.stop();
  }, [progress, isActive, isReduced]);

  return progress;
};
