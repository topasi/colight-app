import { Animated, Pressable, useAnimatedValue } from 'react-native';

import { PRESS_MS } from '@/constants/motion';

import { useIsMotionReduced } from '@/contexts/MotionContext';

import type { TouchableProps } from '@/components/Touchable.type';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

/**
 * Pressable that shrinks and dims a little under the finger, and springs back. It only dims when
 * the phone asks for less motion.
 */
const Touchable = ({ children, style, pressedScale = 0.94, ...props }: TouchableProps) => {
  const isReduced = useIsMotionReduced();
  const press = useAnimatedValue(0);
  const opacity = press.interpolate({ inputRange: [0, 1], outputRange: [1, 0.75] });
  const scale = press.interpolate({
    inputRange: [0, 1],
    outputRange: [1, isReduced ? 1 : pressedScale],
  });

  /**
   * Follows the finger down at once.
   */
  const handlePressIn = () =>
    Animated.timing(press, { toValue: 1, duration: PRESS_MS, useNativeDriver: true }).start();

  /**
   * Springs back when the finger leaves.
   */
  const handlePressOut = () =>
    Animated.spring(press, {
      toValue: 0,
      speed: 24,
      bounciness: 8,
      useNativeDriver: true,
    }).start();

  return (
    <AnimatedPressable
      {...props}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      style={[style, !props.disabled && { opacity, transform: [{ scale }] }]}
    >
      {children}
    </AnimatedPressable>
  );
};

export default Touchable;
