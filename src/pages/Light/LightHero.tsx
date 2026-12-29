import roadCombined from '@/assets/images/road-combined.webp';
import roadLow from '@/assets/images/road-low.webp';

import { Animated, StyleSheet, View } from 'react-native';

import { useTransition } from '@/hooks/useTransition';

import FlasherLamps from '@/pages/Light/FlasherLamps';

import LampImage from '@/components/LampImage';

import type { LightHeroProps } from '@/pages/Light/LightHero.type';

/**
 * Picture of what the light does in its current mode.
 */
const LightHero = ({ light, mode }: LightHeroProps) => {
  const progress = useTransition(mode !== undefined);
  const roadOpacity = progress.interpolate({ inputRange: [0, 1], outputRange: [0.12, 1] });

  if (light === 'flasher') {
    return <FlasherLamps mode={mode} />;
  }

  if (light === 'beam') {
    return (
      <View style={styles.hero}>
        <LampImage look={mode ? 'beam' : 'off'} width={104} />
        <Animated.Image
          source={mode === 'combined' ? roadCombined : roadLow}
          style={[styles.road, { opacity: roadOpacity }]}
          resizeMode="contain"
        />
      </View>
    );
  }

  return (
    <View style={styles.hero}>
      <LampImage look={mode === 'white' || mode === 'amber' ? mode : 'off'} width={172} />
    </View>
  );
};

const styles = StyleSheet.create({
  hero: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  road: {
    width: 216,
    height: 112,
    marginTop: 8,
  },
});

export default LightHero;
