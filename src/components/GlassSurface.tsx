import { useId } from 'react';
import { StyleSheet, View } from 'react-native';
import Svg, { Defs, LinearGradient, Rect, Stop } from 'react-native-svg';

import { COLORS } from '@/constants/theme';

import type { GlassSurfaceProps } from '@/components/GlassSurface.type';

/**
 * Pane of frosted glass to put behind a button's content. The light falls on it from the
 * top left. Drawn as gradients, like the screen background, instead of a real blur.
 */
const GlassSurface = ({ width, height, radius, shine = 1 }: GlassSurfaceProps) => {
  const gradientId = useId();

  return (
    <View style={styles.surface}>
      <Svg width={width} height={height}>
        <Defs>
          <LinearGradient id={`${gradientId}-fill`} x1="0" y1="0" x2="1" y2="1">
            <Stop offset="0" stopColor={COLORS.text} stopOpacity={0.22 * shine} />
            <Stop offset="0.5" stopColor={COLORS.text} stopOpacity={0.08 * shine} />
            <Stop offset="1" stopColor={COLORS.text} stopOpacity={0.04 * shine} />
          </LinearGradient>
          <LinearGradient id={`${gradientId}-edge`} x1="0" y1="0" x2="1" y2="1">
            <Stop offset="0" stopColor={COLORS.text} stopOpacity={0.55} />
            <Stop offset="0.5" stopColor={COLORS.text} stopOpacity={0.12} />
            <Stop offset="1" stopColor={COLORS.text} stopOpacity={0.28} />
          </LinearGradient>
        </Defs>
        <Rect
          x={0.5}
          y={0.5}
          width={width - 1}
          height={height - 1}
          rx={radius}
          fill={`url(#${gradientId}-fill)`}
          stroke={`url(#${gradientId}-edge)`}
          strokeWidth={1}
        />
      </Svg>
    </View>
  );
};

const styles = StyleSheet.create({
  surface: {
    ...StyleSheet.absoluteFill,
    pointerEvents: 'none',
  },
});

export default GlassSurface;
