import { StyleSheet, View } from 'react-native';
import { Icon } from 'react-native-paper';
import { useRouter } from 'expo-router';

import { MAX_BRIGHTNESS } from '@/constants/lighting';
import { LIGHTS } from '@/constants/lights';
import { COLORS } from '@/constants/theme';

import { useLightingContext } from '@/contexts/LightingContext';

import useLight from '@/hooks/useLight';

import BrightnessDial from '@/pages/Light/BrightnessDial';
import LightHero from '@/pages/Light/LightHero';
import ModePicker from '@/pages/Light/ModePicker';
import PowerCard from '@/pages/Light/PowerCard';
import ScheduleTile from '@/pages/Light/ScheduleTile';

import Reveal from '@/components/Reveal';
import Screen from '@/components/Screen';
import ScreenHeader from '@/components/ScreenHeader';
import SquareButton from '@/components/SquareButton';

import type { LightProps } from '@/pages/Light/index.type';

/**
 * Screen of one light: picture, brightness, modes and on/off.
 */
const Light = ({ light }: LightProps) => {
  const router = useRouter();
  const { connectionStatus } = useLightingContext();
  const { options, selected, isOn, select, toggle } = useLight(light);
  const { title, subtitle } = LIGHTS[light];
  const isConnected = connectionStatus === 'connected';

  return (
    <Screen>
      <ScreenHeader
        title={title}
        subtitle={subtitle}
        left={
          <View
            accessible
            accessibilityRole="image"
            accessibilityLabel={isConnected ? 'Connected' : 'Not connected'}
          >
            <Icon
              source={isConnected ? 'bluetooth' : 'bluetooth-off'}
              size={24}
              color={isConnected ? COLORS.orangeLight : COLORS.textMuted}
            />
          </View>
        }
        right={
          <SquareButton
            icon="tune-variant"
            label="Settings"
            onPress={() => router.push('/settings')}
          />
        }
      />
      <Reveal order={0} style={styles.stage}>
        <LightHero light={light} mode={selected?.value} />
        {/* Relays cannot dim, so a lit lamp is always at full power. */}
        <BrightnessDial value={MAX_BRIGHTNESS} isLit={isOn} />
      </Reveal>
      <Reveal order={2}>
        <ModePicker title={title} options={options} selected={selected} select={select} />
      </Reveal>
      <View style={styles.tiles}>
        <Reveal order={3} style={styles.tile}>
          <ScheduleTile />
        </Reveal>
        <Reveal order={4} style={styles.tile}>
          <PowerCard isOn={isOn} onToggle={toggle} />
        </Reveal>
      </View>
    </Screen>
  );
};

const styles = StyleSheet.create({
  stage: {
    flexGrow: 1,
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: -16,
  },
  tile: {
    flex: 1,
  },
  tiles: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 4,
  },
});

export default Light;
