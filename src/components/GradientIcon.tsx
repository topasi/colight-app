import { useId } from 'react';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import Svg, { Defs, LinearGradient, Stop, Text } from 'react-native-svg';

import { BRAND_ORANGE, COLORS } from '@/constants/theme';

import type { GradientIconProps } from '@/components/GradientIcon.type';

// Where the icon font puts its baseline, as a part of the icon's size.
const BASELINE = 0.875;

/**
 * Glossy glass icon, in the orange gradient of the thermometers or in white.
 * The root layout loads the icon font first, because SVG text does not wait for it.
 */
const GradientIcon = ({ source, size, isWhite = false }: GradientIconProps) => {
  const gradientId = useId();
  const character = String.fromCodePoint(Number(MaterialCommunityIcons.glyphMap[source]));
  const glyph = {
    x: 0,
    y: size * BASELINE,
    fontFamily: MaterialCommunityIcons.getFontFamily(),
    fontSize: size,
  };

  return (
    <Svg width={size} height={size}>
      <Defs>
        <LinearGradient
          id={`${gradientId}-fill`}
          gradientUnits="userSpaceOnUse"
          x1={0}
          y1={size * 0.1}
          x2={0}
          y2={size * 0.9}
        >
          <Stop offset="0" stopColor={isWhite ? COLORS.text : COLORS.orangeLight} />
          <Stop
            offset="0.6"
            stopColor={isWhite ? COLORS.text : BRAND_ORANGE}
            stopOpacity={isWhite ? 0.85 : 1}
          />
          <Stop
            offset="1"
            stopColor={isWhite ? COLORS.text : COLORS.orangeDeep}
            stopOpacity={isWhite ? 0.6 : 1}
          />
        </LinearGradient>
        <LinearGradient
          id={`${gradientId}-shine`}
          gradientUnits="userSpaceOnUse"
          x1={0}
          y1={size * 0.1}
          x2={0}
          y2={size * 0.55}
        >
          <Stop offset="0" stopColor={COLORS.text} stopOpacity={0.6} />
          <Stop offset="0.95" stopColor={COLORS.text} stopOpacity={0.12} />
          <Stop offset="1" stopColor={COLORS.text} stopOpacity={0} />
        </LinearGradient>
        <LinearGradient
          id={`${gradientId}-rim`}
          gradientUnits="userSpaceOnUse"
          x1={0}
          y1={0}
          x2={size}
          y2={size}
        >
          <Stop offset="0" stopColor={COLORS.text} stopOpacity={0.8} />
          <Stop offset="0.55" stopColor={COLORS.text} stopOpacity={0.1} />
          <Stop offset="1" stopColor={COLORS.text} stopOpacity={0.3} />
        </LinearGradient>
      </Defs>
      <Text {...glyph} fill={`url(#${gradientId}-fill)`}>
        {character}
      </Text>
      {/* Light reflected in the top of the glass, and along its edge. */}
      <Text
        {...glyph}
        fill={`url(#${gradientId}-shine)`}
        stroke={`url(#${gradientId}-rim)`}
        strokeWidth={0.7}
      >
        {character}
      </Text>
    </Svg>
  );
};

export default GradientIcon;
