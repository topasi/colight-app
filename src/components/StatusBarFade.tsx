import { useId } from 'react';
import { Animated, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Defs, LinearGradient, Rect, Stop } from 'react-native-svg';

import { COLORS } from '@/constants/theme';

import type { StatusBarFadeProps } from '@/components/StatusBarFade.type';

// How far the fade reaches below the status bar.
const FADE_HEIGHT = 12;
// The fade is fully visible after scrolling this far.
const SCROLL_DISTANCE = 32;

/**
 * Fades the page out behind the clock and battery. Hidden at the top of the page, where nothing
 * is behind them, so the background glow stays visible.
 */
const StatusBarFade = ({ scrollY }: StatusBarFadeProps) => {
  const insets = useSafeAreaInsets();
  const gradientId = useId();
  const opacity = scrollY.interpolate({
    inputRange: [0, SCROLL_DISTANCE],
    outputRange: [0, 1],
    extrapolate: 'clamp',
  });

  return (
    <Animated.View style={[styles.fade, { height: insets.top + FADE_HEIGHT, opacity }]}>
      <Svg width="100%" height="100%" viewBox="0 0 1 1" preserveAspectRatio="none">
        <Defs>
          <LinearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0" stopColor={COLORS.background} stopOpacity={0.8} />
            <Stop offset="0.55" stopColor={COLORS.background} stopOpacity={0.6} />
            <Stop offset="1" stopColor={COLORS.background} stopOpacity={0} />
          </LinearGradient>
        </Defs>
        <Rect width={1} height={1} fill={`url(#${gradientId})`} />
      </Svg>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  fade: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    pointerEvents: 'none',
  },
});

export default StatusBarFade;
