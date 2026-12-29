import { StyleSheet, View } from 'react-native';
import { Icon, Text } from 'react-native-paper';

import { BRAND_ORANGE, COLORS, FONTS } from '@/constants/theme';

import { useLightingContext } from '@/contexts/LightingContext';

import GlassLens from '@/components/GlassLens';
import GlassTile from '@/components/GlassTile';
import Label from '@/components/Label';

import type { ControllerActivity } from '@/helpers/lightingProtocol.type';

// The first active one gives the card its icon.
const ACTIVITIES: { id: ControllerActivity; label: string; icon: string }[] = [
  { id: 'passing', label: 'Passing', icon: 'car-light-high' },
  { id: 'leftTurn', label: 'Left turn', icon: 'arrow-left-bold' },
  { id: 'rightTurn', label: 'Right turn', icon: 'arrow-right-bold' },
  { id: 'horn', label: 'Horn', icon: 'bullhorn' },
  { id: 'welcome', label: 'Welcome', icon: 'creation' },
];

/**
 * What the bike is doing now, as the controller reports it. Only live once connected.
 */
const LiveStatus = () => {
  const { connectionStatus, activities } = useLightingContext();
  const isConnected = connectionStatus === 'connected';
  const active = ACTIVITIES.filter(({ id }) => activities.includes(id));
  const signals = active.map(({ label }) => label).join(' + ') || 'No signals';
  const status = isConnected ? signals : 'Not connected';

  return (
    <GlassTile style={styles.card}>
      <View style={styles.header}>
        <Label>Status</Label>
        {/* Orange while the status comes live from the bike. */}
        <Icon
          source={isConnected ? 'access-point' : 'access-point-off'}
          size={18}
          color={isConnected ? BRAND_ORANGE : COLORS.textMuted}
        />
      </View>
      <View style={styles.status} accessible accessibilityLabel={`Status: ${status}`}>
        <GlassLens icon={active[0]?.icon ?? 'motorbike'} isActive={active.length > 0} />
        <Text style={styles.statusText}>{status}</Text>
      </View>
    </GlassTile>
  );
};

const styles = StyleSheet.create({
  card: {
    flexGrow: 1,
    padding: 12,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    // As high as the volt meter's header, so both titles line up.
    minHeight: 20,
  },
  status: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 2,
  },
  statusText: {
    marginTop: 6,
    fontFamily: FONTS.bold,
    fontSize: 15,
    lineHeight: 20,
    textAlign: 'center',
  },
});

export default LiveStatus;
