import { StyleSheet, View } from 'react-native';
import { Text } from 'react-native-paper';

import { COLORS, FONTS } from '@/constants/theme';

import Label from '@/components/Label';
import SoonBadge from '@/components/SoonBadge';
import Tile from '@/components/Tile';

/**
 * Place for the on and off times. The controller cannot run a schedule yet.
 */
const ScheduleTile = () => {
  return (
    <Tile style={styles.tile}>
      <Text style={styles.title}>Schedule</Text>
      <SoonBadge />
      <View style={styles.times}>
        {['From', 'To'].map(label => (
          <View key={label} style={styles.time}>
            <Label>{label}</Label>
            <Text style={styles.value} accessibilityLabel={`${label}: not set`}>
              --:--
            </Text>
          </View>
        ))}
      </View>
    </Tile>
  );
};

const styles = StyleSheet.create({
  tile: {
    flexGrow: 1,
    gap: 6,
    padding: 14,
  },
  title: {
    fontFamily: FONTS.bold,
    fontSize: 18,
  },
  times: {
    flexGrow: 1,
    flexDirection: 'row',
    gap: 8,
  },
  time: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingVertical: 6,
  },
  value: {
    fontFamily: FONTS.mono,
    color: COLORS.textMuted,
  },
});

export default ScheduleTile;
