import { useId } from 'react';
import { StyleSheet, View } from 'react-native';
import Svg, { Defs, RadialGradient, Rect, Stop } from 'react-native-svg';

import { COLORS } from '@/constants/theme';

// Positions and sizes are fractions of the screen.
const GLOWS = [
  { id: 'violet', color: COLORS.glowViolet, opacity: 0.42, cx: 0.95, cy: 0.24, rx: 1, ry: 0.42 },
  { id: 'blue', color: COLORS.glowBlue, opacity: 0.16, cx: 0.1, cy: 0.72, rx: 0.9, ry: 0.34 },
  { id: 'white', color: COLORS.glowWhite, opacity: 0.24, cx: 0, cy: 0.08, rx: 0.62, ry: 0.24 },
];

/**
 * Soft blurred glows behind a screen. Drawn as gradients, which is far cheaper than a real blur.
 */
const ScreenBackground = () => {
  const gradientId = useId();

  return (
    <View style={styles.background}>
      <Svg width="100%" height="100%" viewBox="0 0 1 1" preserveAspectRatio="none">
        <Defs>
          {GLOWS.map(({ id, color, opacity, cx, cy, rx, ry }) => (
            <RadialGradient
              key={id}
              id={`${gradientId}-${id}`}
              gradientUnits="userSpaceOnUse"
              cx={cx}
              cy={cy}
              rx={rx}
              ry={ry}
            >
              {/* Fades out slowly at both ends, so no edge is visible. */}
              <Stop offset="0" stopColor={color} stopOpacity={opacity} />
              <Stop offset="0.25" stopColor={color} stopOpacity={opacity * 0.75} />
              <Stop offset="0.5" stopColor={color} stopOpacity={opacity * 0.36} />
              <Stop offset="0.75" stopColor={color} stopOpacity={opacity * 0.1} />
              <Stop offset="1" stopColor={color} stopOpacity={0} />
            </RadialGradient>
          ))}
        </Defs>
        {GLOWS.map(({ id }) => (
          <Rect key={id} width={1} height={1} fill={`url(#${gradientId}-${id})`} />
        ))}
      </Svg>
    </View>
  );
};

const styles = StyleSheet.create({
  background: {
    ...StyleSheet.absoluteFill,
    pointerEvents: 'none',
  },
});

export default ScreenBackground;
