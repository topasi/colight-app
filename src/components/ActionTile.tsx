import { Pressable, StyleSheet, View } from 'react-native';
import { Icon, Text } from 'react-native-paper';

import { COLORS, FONTS } from '@/constants/theme';

import type { ActionTileProps } from '@/components/ActionTile.type';

/**
 * Large button: an icon block with a label beside it.
 */
const ActionTile = ({ icon, label, isActive = false, disabled, onPress }: ActionTileProps) => {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled }}
      style={({ pressed }) => [styles.tile, pressed && styles.pressed, disabled && styles.disabled]}
    >
      <View style={[styles.icon, isActive && styles.iconActive]}>
        <Icon source={icon} size={24} color={isActive ? COLORS.onOrange : COLORS.text} />
      </View>
      <Text style={styles.label}>{label}</Text>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  tile: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.tileGlass,
    padding: 9,
  },
  pressed: {
    backgroundColor: COLORS.tileRaised,
  },
  disabled: {
    opacity: 0.45,
  },
  icon: {
    width: 52,
    height: 52,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.tileRaised,
  },
  iconActive: {
    backgroundColor: COLORS.orangeLight,
  },
  label: {
    flex: 1,
    fontFamily: FONTS.bold,
    fontSize: 15,
  },
});

export default ActionTile;
