import { useId } from 'react';
import Svg, { Defs, LinearGradient, Stop, Text } from 'react-native-svg';

import { BRAND_ORANGE, COLORS, FONTS } from '@/constants/theme';

import type { TabLabelProps } from '@/components/TabLabel.type';

const WIDTH = 64;
const HEIGHT = 14;
const FONT_SIZE = 10.5;
const BASELINE = 10.5;

/**
 * Name of the open tab, in the orange gradient of its icon.
 */
const TabLabel = ({ text }: TabLabelProps) => {
  const gradientId = useId();

  return (
    <Svg width={WIDTH} height={HEIGHT}>
      <Defs>
        <LinearGradient
          id={gradientId}
          gradientUnits="userSpaceOnUse"
          x1={0}
          y1={BASELINE - FONT_SIZE * 0.75}
          x2={0}
          y2={BASELINE}
        >
          <Stop offset="0" stopColor={COLORS.orangePale} />
          <Stop offset="0.45" stopColor={COLORS.orangeLight} />
          <Stop offset="1" stopColor={BRAND_ORANGE} />
        </LinearGradient>
      </Defs>
      <Text
        x={WIDTH / 2}
        y={BASELINE}
        textAnchor="middle"
        fontFamily={FONTS.bold}
        fontSize={FONT_SIZE}
        fill={`url(#${gradientId})`}
      >
        {text}
      </Text>
    </Svg>
  );
};

export default TabLabel;
