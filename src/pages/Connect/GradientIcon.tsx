import { useId } from 'react';
import { StyleSheet, View } from 'react-native';
import { Icon } from 'react-native-paper';
import Svg, { Circle, Defs, LinearGradient, Stop } from 'react-native-svg';

import { COLORS } from '@/constants/theme';

import type { GradientIconProps } from '@/pages/Connect/GradientIcon.type';

/**
 * Small version of the Bluetooth button: a white icon on a gradient disc inside a soft circle.
 */
const GradientIcon = ({ icon, size, ringColor }: GradientIconProps) => {
  const gradientId = useId();

  return (
    <View style={[styles.container, { width: size, height: size }]}>
      <Svg style={StyleSheet.absoluteFill} viewBox="0 0 52 52">
        <Defs>
          <LinearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
            <Stop offset="0" stopColor={COLORS.orangeDeep} />
            <Stop offset="1" stopColor={COLORS.orangeLight} />
          </LinearGradient>
        </Defs>
        <Circle
          cx={26}
          cy={26}
          r={25.5}
          fill={ringColor}
          fillOpacity={0.3}
          stroke={ringColor}
          strokeOpacity={0.5}
        />
        <Circle cx={26} cy={26} r={19} fill={`url(#${gradientId})`} />
      </Svg>
      <Icon source={icon} size={size * 0.46} color={COLORS.text} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default GradientIcon;
