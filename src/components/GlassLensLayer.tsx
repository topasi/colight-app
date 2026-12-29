import { useId } from 'react';
import Svg, { Circle, Defs, Ellipse, LinearGradient, RadialGradient, Stop } from 'react-native-svg';

import { LENS_CANVAS_SIZE, LENS_RADIUS, LENS_RIM_RADIUS } from '@/constants/glassLens';
import { BRAND_ORANGE, COLORS } from '@/constants/theme';

import type { GlassLensLayerProps } from '@/components/GlassLensLayer.type';

const CENTER = LENS_CANVAS_SIZE / 2;

/**
 * Glass of a lens, either lit in orange or dark.
 */
const GlassLensLayer = ({ isLit, hasRing, hasGlow, hasStrongEdge, size }: GlassLensLayerProps) => {
  const gradientId = useId();
  const edgeColor = hasStrongEdge ? COLORS.orangePale : COLORS.text;

  return (
    <Svg width={size} height={size} viewBox={`0 0 ${LENS_CANVAS_SIZE} ${LENS_CANVAS_SIZE}`}>
      <Defs>
        <RadialGradient id={`${gradientId}-glow`} cx="50%" cy="50%" r="50%">
          <Stop offset="0.6" stopColor={BRAND_ORANGE} stopOpacity={0.55} />
          <Stop offset="1" stopColor={BRAND_ORANGE} stopOpacity={0} />
        </RadialGradient>
        <LinearGradient id={`${gradientId}-lens`} x1="0" y1="0" x2="1" y2="1">
          <Stop offset="0" stopColor={isLit ? COLORS.orangeLight : COLORS.gaugeTrack} />
          <Stop offset="0.5" stopColor={isLit ? BRAND_ORANGE : COLORS.tileRaised} />
          <Stop offset="1" stopColor={isLit ? COLORS.orangeDeep : COLORS.background} />
        </LinearGradient>
        <LinearGradient id={`${gradientId}-rim`} x1="0" y1="0" x2="1" y2="1">
          <Stop offset="0" stopColor={edgeColor} stopOpacity={hasStrongEdge ? 1 : 0.6} />
          <Stop offset="0.5" stopColor={edgeColor} stopOpacity={hasStrongEdge ? 0.6 : 0.14} />
          <Stop offset="1" stopColor={edgeColor} stopOpacity={hasStrongEdge ? 0.8 : 0.3} />
        </LinearGradient>
        <LinearGradient id={`${gradientId}-shine`} x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor={COLORS.text} stopOpacity={0.35} />
          <Stop offset="1" stopColor={COLORS.text} stopOpacity={0} />
        </LinearGradient>
      </Defs>
      {isLit && hasGlow && (
        <Circle cx={CENTER} cy={CENTER} r={CENTER} fill={`url(#${gradientId}-glow)`} />
      )}
      {hasRing && (
        <Circle
          cx={CENTER}
          cy={CENTER}
          r={LENS_RIM_RADIUS}
          fill={COLORS.text}
          fillOpacity={0.05}
          stroke={`url(#${gradientId}-rim)`}
          strokeWidth={1.5}
        />
      )}
      <Circle
        cx={CENTER}
        cy={CENTER}
        r={LENS_RADIUS}
        fill={`url(#${gradientId}-lens)`}
        stroke={`url(#${gradientId}-rim)`}
        strokeWidth={hasStrongEdge ? 2 : 1}
      />
      {/* Light reflected in the top of the lens. */}
      <Ellipse cx={CENTER} cy={CENTER - 17} rx={25} ry={15} fill={`url(#${gradientId}-shine)`} />
    </Svg>
  );
};

export default GlassLensLayer;
