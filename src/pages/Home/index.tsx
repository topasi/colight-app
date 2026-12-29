import { StyleSheet, View } from 'react-native';
import { Button, Text } from 'react-native-paper';
import { useRouter } from 'expo-router';

import { HOME_ORDER } from '@/constants/homeOrder';
import { BUILT_IN_PRESETS } from '@/constants/presets';
import { BRAND_ORANGE, FONTS } from '@/constants/theme';

import { useLightingContext } from '@/contexts/LightingContext';

import CardRow from '@/pages/Home/CardRow';
import Greeting from '@/pages/Home/Greeting';
import LampTemperatures from '@/pages/Home/LampTemperatures';
import LiveStatus from '@/pages/Home/LiveStatus';
import PresetCard from '@/pages/Home/PresetCard';
import VoltMeter from '@/pages/Home/VoltMeter';

import ConnectionCard from '@/components/ConnectionCard';
import Logo from '@/components/Logo';
import Reveal from '@/components/Reveal';
import Screen from '@/components/Screen';
import SquareButton from '@/components/SquareButton';

/**
 * Home screen: connection, the bike's readings and status, and presets.
 */
const Home = () => {
  const router = useRouter();
  const {
    connectionStatus,
    connectionError,
    areOutputsDisabled,
    savedPresets,
    connect,
    disconnect,
  } = useLightingContext();

  /**
   * Starts connecting, unless that is already running, and shows the progress.
   */
  const handleConnect = () => {
    void connect();
    router.push('/connect');
  };

  return (
    <Screen>
      <Reveal order={HOME_ORDER.header} style={styles.header}>
        <Logo height={42} />
        <View style={styles.headerActions}>
          <SquareButton
            icon="bell-outline"
            label="Notifications"
            onPress={() => router.push('/notifications')}
          />
          <SquareButton
            icon="tune-variant"
            label="Settings"
            onPress={() => router.push('/settings')}
          />
        </View>
      </Reveal>
      <Reveal order={HOME_ORDER.greeting}>
        <Greeting />
      </Reveal>
      <Reveal order={HOME_ORDER.connection} style={styles.connection}>
        <ConnectionCard
          status={connectionStatus}
          error={connectionError}
          areOutputsDisabled={areOutputsDisabled}
          onConnect={handleConnect}
          onDisconnect={disconnect}
        />
      </Reveal>
      <Reveal order={HOME_ORDER.overview} style={styles.overviewTitle}>
        <Text style={styles.sectionTitle} accessibilityRole="header">
          Overview
        </Text>
      </Reveal>
      <View style={styles.meters}>
        <Reveal order={HOME_ORDER.overview} style={styles.voltMeter}>
          {/* The controller has no voltage sensor yet. */}
          <VoltMeter volts={null} />
        </Reveal>
        <Reveal order={HOME_ORDER.overview + 1} style={styles.status}>
          <LiveStatus />
        </Reveal>
      </View>
      <LampTemperatures order={HOME_ORDER.temperatures} />
      <Reveal order={HOME_ORDER.presets} style={styles.sectionHeader}>
        <Text style={styles.sectionTitle} accessibilityRole="header">
          Presets
        </Text>
        <Button
          textColor={BRAND_ORANGE}
          onPress={() => router.push('/presets')}
          accessibilityLabel="Manage presets"
          style={styles.manage}
        >
          Manage
        </Button>
      </Reveal>
      <CardRow>
        {[...BUILT_IN_PRESETS, ...savedPresets].map((preset, index) => (
          <Reveal key={preset.id} order={HOME_ORDER.presets + index}>
            <PresetCard preset={preset} />
          </Reveal>
        ))}
      </CardRow>
    </Screen>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 4,
  },
  headerActions: {
    flexDirection: 'row',
    gap: 8,
  },
  connection: {
    gap: 12,
  },
  overviewTitle: {
    marginTop: 8,
  },
  meters: {
    flexDirection: 'row',
    gap: 12,
  },
  voltMeter: {
    flex: 1.56,
  },
  status: {
    flex: 1,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: -8,
  },
  // Cancels the space inside the button, so its text lines up with the cards.
  manage: {
    marginRight: -12,
  },
  sectionTitle: {
    fontFamily: FONTS.bold,
    fontSize: 18,
  },
});

export default Home;
