import { useId } from 'react';
import Svg, { Defs, RadialGradient, Rect, Stop } from 'react-native-svg';

import { BRAND_ORANGE, COLORS } from '@/constants/theme';

import type { GlowProps } from '@/components/Glow.type';

/**
 * Soft oval light that turns orange towards its edge.
 */
const Glow = ({ width, height, opacity, color = COLORS.orangeLight }: GlowProps) => {
  const gradientId = useId();

  return (
    <Svg width={width} height={height}>
      <Defs>
        <RadialGradient id={gradientId} cx="50%" cy="50%" rx="50%" ry="50%">
          <Stop offset="0" stopColor={color} stopOpacity={opacity} />
          <Stop offset="0.35" stopColor={BRAND_ORANGE} stopOpacity={opacity * 0.5} />
          <Stop offset="0.7" stopColor={BRAND_ORANGE} stopOpacity={opacity * 0.12} />
          <Stop offset="1" stopColor={BRAND_ORANGE} stopOpacity={0} />
        </RadialGradient>
      </Defs>
      <Rect width="100%" height="100%" fill={`url(#${gradientId})`} />
    </Svg>
  );
};

export default Glow;
