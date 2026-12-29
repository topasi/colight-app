import { StyleSheet } from 'react-native';
import { Icon } from 'react-native-paper';

import { COLORS } from '@/constants/theme';

import GlassSurface from '@/components/GlassSurface';
import Touchable from '@/components/Touchable';

import type { SquareButtonProps } from '@/components/SquareButton.type';

const SIZE = 48;
const RADIUS = 16;

/**
 * Rounded square icon button, made of glass unless it is an accent.
 */
const SquareButton = ({ icon, label, isAccent = false, disabled, onPress }: SquareButtonProps) => {
  return (
    <Touchable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled }}
      style={[styles.button, isAccent && styles.accent, disabled && styles.disabled]}
    >
      {!isAccent && <GlassSurface width={SIZE} height={SIZE} radius={RADIUS} />}
      <Icon source={icon} size={24} color={isAccent ? COLORS.onOrange : COLORS.text} />
    </Touchable>
  );
};

const styles = StyleSheet.create({
  button: {
    width: SIZE,
    height: SIZE,
    borderRadius: RADIUS,
    alignItems: 'center',
    justifyContent: 'center',
  },
  accent: {
    backgroundColor: COLORS.orangeLight,
  },
  disabled: {
    opacity: 0.35,
  },
});

export default SquareButton;
