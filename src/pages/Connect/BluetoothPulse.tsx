import { useEffect, useId } from 'react';
import { Animated, Easing, StyleSheet, useAnimatedValue, View } from 'react-native';
import { Icon } from 'react-native-paper';
import Svg, { Circle, Defs, LinearGradient, Stop } from 'react-native-svg';

import { BRAND_ORANGE, COLORS } from '@/constants/theme';

import { getIsMotionReduced } from '@/helpers/motion';

import type { BluetoothPulseProps } from '@/pages/Connect/BluetoothPulse.type';

const FULL_SIZE = 280;
const COMPACT_SIZE = 184;
const LOOP_MS = 2400;

/**
 * Bluetooth sign on a round button inside two soft circles. While waiting, the sign and circles
 * beat and waves spread out. Stays still when the phone asks for less motion.
 */
const BluetoothPulse = ({ isWaiting, isIdle, isCompact }: BluetoothPulseProps) => {
  const gradientId = useId();
  const progress = useAnimatedValue(0);
  const size = isCompact ? COMPACT_SIZE : FULL_SIZE;
  const discSize = size / 2;
  const ringColor = isIdle ? COLORS.gaugeTrack : BRAND_ORANGE;

  useEffect(() => {
    let loop: Animated.CompositeAnimation | undefined;
    let isMounted = true;

    if (isWaiting) {
      void getIsMotionReduced().then(isReduced => {
        if (isMounted && !isReduced) {
          loop = Animated.loop(
            Animated.timing(progress, {
              toValue: 1,
              duration: LOOP_MS,
              easing: Easing.linear,
              useNativeDriver: true,
            }),
          );
          loop.start();
        }
      });
    }

    return () => {
      isMounted = false;
      loop?.stop();
      progress.setValue(0);
    };
  }, [isWaiting, progress]);

  /**
   * Scale that grows and shrinks twice per loop. A later peak makes a circle follow the sign.
   */
  const getBeat = (peak: number, scale: number) =>
    progress.interpolate({
      inputRange: [0, peak, 0.5, 0.5 + peak, 1],
      outputRange: [1, scale, 1, scale, 1],
    });

  // The second wave runs half a loop behind the first. Both are invisible when they start over.
  const waves = [
    {
      scale: progress.interpolate({ inputRange: [0, 1], outputRange: [0.5, 1.2] }),
      opacity: progress.interpolate({ inputRange: [0, 0.1, 1], outputRange: [0, 0.8, 0] }),
    },
    {
      scale: progress.interpolate({
        inputRange: [0, 0.5, 0.501, 1],
        outputRange: [0.85, 1.2, 0.5, 0.85],
      }),
      opacity: progress.interpolate({
        inputRange: [0, 0.5, 0.6, 1],
        outputRange: [0.44, 0, 0.8, 0.44],
      }),
    },
  ];

  /**
   * Position and size of a circle around the centre.
   */
  const getCircle = (diameter: number) => ({
    width: diameter,
    height: diameter,
    borderRadius: diameter / 2,
    left: (size - diameter) / 2,
    top: (size - diameter) / 2,
  });

  return (
    <View
      style={[styles.container, { width: size, height: size }]}
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
    >
      {[
        { diameter: size, opacity: 0.12, scale: getBeat(0.3, 1.05) },
        { diameter: size * 0.73, opacity: 0.24, scale: getBeat(0.2, 1.06) },
      ].map(({ diameter, opacity, scale }) => (
        <Animated.View
          key={opacity}
          style={[
            styles.circle,
            getCircle(diameter),
            { borderColor: ringColor, backgroundColor: ringColor, opacity, transform: [{ scale }] },
          ]}
        />
      ))}
      {isWaiting &&
        waves.map(({ scale, opacity }, index) => (
          <Animated.View
            key={index}
            style={[
              styles.circle,
              styles.wave,
              getCircle(size),
              { opacity, transform: [{ scale }] },
            ]}
          />
        ))}
      <Animated.View
        style={[styles.disc, getCircle(discSize), { transform: [{ scale: getBeat(0.12, 1.06) }] }]}
      >
        <Svg style={StyleSheet.absoluteFill} viewBox="0 0 100 100">
          <Defs>
            <LinearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
              <Stop offset="0" stopColor={isIdle ? COLORS.gaugeTrack : COLORS.orangeDeep} />
              <Stop offset="1" stopColor={isIdle ? COLORS.tileRaised : COLORS.orangeLight} />
            </LinearGradient>
          </Defs>
          <Circle cx={50} cy={50} r={50} fill={`url(#${gradientId})`} />
        </Svg>
        <Icon
          source={isIdle ? 'bluetooth-off' : 'bluetooth'}
          size={discSize * 0.56}
          color={COLORS.text}
        />
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignSelf: 'center',
  },
  circle: {
    position: 'absolute',
    borderWidth: 1,
  },
  wave: {
    borderWidth: 1.5,
    borderColor: COLORS.orangeLight,
  },
  disc: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default BluetoothPulse;
