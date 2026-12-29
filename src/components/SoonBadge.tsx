import { StyleSheet, View } from 'react-native';
import { Icon, Text } from 'react-native-paper';

import { BRAND_ORANGE, FONTS } from '@/constants/theme';

/**
 * Small glass pill that marks a feature the controller does not support yet.
 */
const SoonBadge = () => {
  return (
    <View style={styles.badge}>
      <Icon source="clock-outline" size={12} color={BRAND_ORANGE} />
      <Text style={styles.text}>Coming soon</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: 4,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.16)',
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    paddingLeft: 6,
    paddingRight: 8,
    paddingVertical: 3,
  },
  text: {
    fontFamily: FONTS.regular,
    fontSize: 11,
    lineHeight: 14,
    letterSpacing: 0,
  },
});

export default SoonBadge;
