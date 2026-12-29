import headlightCone from '@/assets/images/headlight-cone.webp';

import { useEffect } from 'react';
import { Animated, Easing, Image, StyleSheet, useAnimatedValue, View } from 'react-native';

import { COLORS } from '@/constants/theme';

import { useIsMotionReduced } from '@/contexts/MotionContext';

import Glow from '@/components/Glow';

import type { HeadlightConeProps } from '@/components/HeadlightCone.type';

const DRIFT_MS = 3200;
// Fractions of the cone's height.
const HAZE = [
  { id: 'near', y: 0.4, width: 150, height: 70, isEarly: true },
  { id: 'far', y: 0.6, width: 190, height: 90, isEarly: false },
];
const DUST = [
  { id: 'a', x: 0.3, y: 0.42, size: 3, isEarly: true },
  { id: 'b', x: 0.48, y: 0.62, size: 4, isEarly: false },
  { id: 'c', x: 0.62, y: 0.34, size: 3, isEarly: false },
  { id: 'd', x: 0.72, y: 0.55, size: 5, isEarly: true },
  { id: 'e', x: 0.86, y: 0.68, size: 3, isEarly: false },
  { id: 'f', x: 0.9, y: 0.38, size: 4, isEarly: true },
];

/**
 * Cone of light that widens to the right and fades out, with haze and dust drifting through it.
 */
const HeadlightCone = ({ width, height }: HeadlightConeProps) => {
  const isReduced = useIsMotionReduced();
  const drift = useAnimatedValue(0);

  useEffect(() => {
    if (isReduced) {
      return undefined;
    }
    const animation = Animated.loop(
      Animated.timing(drift, {
        toValue: 1,
        duration: DRIFT_MS,
        easing: Easing.linear,
        useNativeDriver: true,
      }),
    );

    animation.start();
    return () => animation.stop();
  }, [drift, isReduced]);

  /**
   * Fades in and out during one half of the drift, so the parts take turns.
   */
  const getOpacity = (isEarly: boolean, peak: number) =>
    drift.interpolate({
      inputRange: [0, 0.25, 0.5, 0.75, 1],
      outputRange: isEarly ? [0, peak, 0, 0, 0] : [0, 0, 0, peak, 0],
    });

  /**
   * Movement during the half in which the part is visible.
   */
  const getDrift = (isEarly: boolean, from: number, to: number) =>
    drift.interpolate({
      inputRange: isEarly ? [0, 0.5] : [0.5, 1],
      outputRange: [from, to],
      extrapolate: 'clamp',
    });

  return (
    <View style={{ width, height }}>
      <Image source={headlightCone} resizeMode="stretch" style={{ width, height }} />
      {HAZE.map(({ id, y, isEarly, ...size }) => (
        <Animated.View
          key={id}
          style={[
            styles.part,
            {
              top: y * height - size.height / 2,
              opacity: getOpacity(isEarly, 1),
              transform: [{ translateX: getDrift(isEarly, 0, width - size.width / 2) }],
            },
          ]}
        >
          <Glow {...size} opacity={0.2} />
        </Animated.View>
      ))}
      {DUST.map(({ id, x, y, size, isEarly }) => (
        <Animated.View
          key={id}
          style={[
            styles.part,
            styles.dust,
            {
              left: x * width,
              top: y * height,
              width: size,
              height: size,
              borderRadius: size / 2,
              opacity: getOpacity(isEarly, 0.8),
              transform: [
                { translateX: getDrift(isEarly, -6, 10) },
                { translateY: getDrift(isEarly, 6, -10) },
              ],
            },
          ]}
        />
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  part: {
    position: 'absolute',
    left: 0,
  },
  dust: {
    backgroundColor: COLORS.orangePale,
  },
});

export default HeadlightCone;
