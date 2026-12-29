import { Animated, StyleSheet, View } from 'react-native';

import { COLORS } from '@/constants/theme';

import Glow from '@/components/Glow';
import Logo from '@/components/Logo';

import type { LaunchStarProps } from '@/components/LaunchStar.type';

const LOGO_RATIO = 374 / 220;
// Middle of the star, as fractions of the logo.
const STAR_X = 92 / 374;
const STAR_Y = 126 / 220;
const HALO_SIZE = 170;
const CORE_SIZE = 34;
const STREAK_WIDTH = 420;
const STREAK_HEIGHT = 10;

/**
 * Star of the logo, which switches on like a lamp: it flickers twice, flashes, then keeps a soft
 * glow. Lies in the logo's box, in front of the letters.
 */
const LaunchStar = ({ intro, light, pulse, logoHeight }: LaunchStarProps) => {
  const x = STAR_X * logoHeight * LOGO_RATIO;
  const y = STAR_Y * logoHeight;

  const scale = intro.interpolate({
    inputRange: [0, 0.26, 0.33, 0.45, 1],
    outputRange: [1, 1, 1.5, 1, 1],
  });
  // Calms down after the flash.
  const heat = intro.interpolate({
    inputRange: [0, 0.36, 0.65, 1],
    outputRange: [1, 1, 0.65, 0.55],
  });
  const streakOpacity = intro.interpolate({
    inputRange: [0, 0.34, 0.6, 1],
    outputRange: [1, 1, 0, 0],
  });
  const haloScale = pulse.interpolate({ inputRange: [0, 1], outputRange: [0.88, 1.12] });

  return (
    <>
      {/* The star before it is lit. */}
      <View style={[StyleSheet.absoluteFill, styles.unlit]}>
        <Logo height={logoHeight} part="sparkle" />
      </View>
      <Animated.View
        style={[
          StyleSheet.absoluteFill,
          { opacity: light, transformOrigin: [x, y, 0], transform: [{ scale }] },
        ]}
      >
        <Animated.View
          style={[
            styles.glow,
            { left: x - STREAK_WIDTH / 2, top: y - STREAK_HEIGHT / 2, opacity: streakOpacity },
          ]}
        >
          <Glow width={STREAK_WIDTH} height={STREAK_HEIGHT} opacity={0.9} />
        </Animated.View>
        <Animated.View
          style={[
            styles.glow,
            {
              left: x - HALO_SIZE / 2,
              top: y - HALO_SIZE / 2,
              opacity: heat,
              transform: [{ scale: haloScale }],
            },
          ]}
        >
          <Glow width={HALO_SIZE} height={HALO_SIZE} opacity={0.75} />
        </Animated.View>
        <Logo height={logoHeight} part="sparkle" />
        <Animated.View
          style={[styles.glow, { left: x - CORE_SIZE / 2, top: y - CORE_SIZE / 2, opacity: heat }]}
        >
          <Glow width={CORE_SIZE} height={CORE_SIZE} opacity={0.95} color={COLORS.orangeGlow} />
        </Animated.View>
      </Animated.View>
    </>
  );
};

const styles = StyleSheet.create({
  unlit: {
    opacity: 0.12,
  },
  glow: {
    position: 'absolute',
  },
});

export default LaunchStar;
