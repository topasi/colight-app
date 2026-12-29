import { StyleSheet, View } from 'react-native';
import { Icon, Text } from 'react-native-paper';

import { PLANNED_SETTINGS } from '@/constants/settings';
import { COLORS, FONTS } from '@/constants/theme';

import InlineMessage from '@/components/InlineMessage';
import Reveal from '@/components/Reveal';
import Screen from '@/components/Screen';
import ScreenHeader from '@/components/ScreenHeader';
import SoonBadge from '@/components/SoonBadge';
import Tile from '@/components/Tile';

/**
 * Settings the controller will support later, with the values it uses today.
 */
const Settings = () => {
  return (
    <Screen>
      <ScreenHeader title="Settings" subtitle="Effects and controller" />
      <Reveal order={0}>
        <InlineMessage
          type="info"
          title="These can’t be changed yet"
          description="The values shown are built into the controller."
        />
      </Reveal>
      {PLANNED_SETTINGS.map(({ title, rows }, index) => (
        <Reveal key={title} order={index + 1}>
          <Tile style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle} accessibilityRole="header">
                {title}
              </Text>
              <SoonBadge />
            </View>
            {rows.map(row => (
              <View key={row.title} style={styles.row} accessible>
                <Icon source={row.icon} size={22} color={COLORS.textMuted} />
                <View style={styles.texts}>
                  <Text>{row.title}</Text>
                  <Text style={styles.description}>{row.description}</Text>
                </View>
                {row.value && <Text style={styles.value}>{row.value}</Text>}
              </View>
            ))}
          </Tile>
        </Reveal>
      ))}
    </Screen>
  );
};

const styles = StyleSheet.create({
  section: {
    gap: 14,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  sectionTitle: {
    fontFamily: FONTS.bold,
    fontSize: 17,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  texts: {
    flex: 1,
  },
  description: {
    color: COLORS.textMuted,
    fontSize: 12,
  },
  value: {
    fontFamily: FONTS.mono,
    color: COLORS.textMuted,
    fontSize: 13,
  },
});

export default Settings;
