import { Animated, StyleSheet, View } from 'react-native';
import { Icon } from 'react-native-paper';

import { LENS_CANVAS_SIZE, LENS_RADIUS, LENS_RIM_RADIUS } from '@/constants/glassLens';
import { COLORS } from '@/constants/theme';

import { useTransition } from '@/hooks/useTransition';

import GlassLensLayer from '@/components/GlassLensLayer';

import type { GlassLensProps } from '@/components/GlassLens.type';

const ICON_SIZE = 34;

/**
 * Round glass lens with an icon, made to match the volt meter. It lights up while something is
 * active.
 */
const GlassLens = ({
  icon,
  children,
  isActive,
  hasRing = true,
  hasGlow = true,
  hasStrongEdge = false,
  diameter = LENS_RIM_RADIUS * 2,
}: GlassLensProps) => {
  const progress = useTransition(isActive);
  // The dark glass stays until the lit glass covers it, so the lens never turns see-through.
  const darkOpacity = progress.interpolate({ inputRange: [0, 0.99, 1], outputRange: [1, 1, 0] });
  const scale = diameter / ((hasRing ? LENS_RIM_RADIUS : LENS_RADIUS) * 2);
  const size = LENS_CANVAS_SIZE * scale;
  const layer = { hasRing, hasGlow, hasStrongEdge, size };

  return (
    <View style={[styles.container, { width: size, height: size }]}>
      <Animated.View style={[StyleSheet.absoluteFill, { opacity: darkOpacity }]}>
        <GlassLensLayer {...layer} isLit={false} />
      </Animated.View>
      <Animated.View style={[StyleSheet.absoluteFill, { opacity: progress }]}>
        <GlassLensLayer {...layer} isLit />
      </Animated.View>
      {children ?? <Icon source={icon} size={ICON_SIZE * scale} color={COLORS.text} />}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default GlassLens;
