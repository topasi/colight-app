import { useId } from 'react';
import { StyleSheet, View } from 'react-native';
import Svg, { Defs, Ellipse, RadialGradient, Stop } from 'react-native-svg';

import { TAB_BAR_HEIGHT } from '@/constants/tabBar';
import { BRAND_ORANGE } from '@/constants/theme';

const WIDTH = 60;
const CENTER = WIDTH / 2;

/**
 * Orange light behind the icon and name of the open tab.
 */
const TabHighlight = () => {
  const gradientId = useId();

  return (
    <View style={styles.highlight}>
      <Svg width={WIDTH} height={TAB_BAR_HEIGHT}>
        <Defs>
          <RadialGradient id={`${gradientId}-glow`} cx="50%" cy="50%" r="50%">
            <Stop offset="0" stopColor={BRAND_ORANGE} stopOpacity={0.22} />
            <Stop offset="0.5" stopColor={BRAND_ORANGE} stopOpacity={0.08} />
            <Stop offset="1" stopColor={BRAND_ORANGE} stopOpacity={0} />
          </RadialGradient>
        </Defs>
        <Ellipse cx={CENTER} cy={38} rx={CENTER} ry={29} fill={`url(#${gradientId}-glow)`} />
      </Svg>
    </View>
  );
};

const styles = StyleSheet.create({
  highlight: {
    position: 'absolute',
    top: 0,
    alignSelf: 'center',
    pointerEvents: 'none',
  },
});

export default TabHighlight;
