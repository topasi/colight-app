import { Animated, StyleSheet } from 'react-native';
import { Icon, Text } from 'react-native-paper';

import { COLORS, FONTS } from '@/constants/theme';

import { useTransition } from '@/hooks/useTransition';

import Touchable from '@/components/Touchable';

import type { ModeButtonProps } from '@/pages/Light/ModeButton.type';

/**
 * Button for one mode of a light. Lights up while the mode is chosen.
 */
const ModeButton = ({ title, option, isSelected, onSelect }: ModeButtonProps) => {
  const progress = useTransition(isSelected);

  return (
    <Touchable
      onPress={onSelect}
      accessibilityRole="radio"
      accessibilityLabel={`${title} ${option.label}`}
      accessibilityState={{ checked: isSelected }}
      style={styles.mode}
    >
      <Animated.View style={[styles.selected, { opacity: progress }]} />
      <Icon source={option.icon} size={24} color={isSelected ? COLORS.orangeLight : COLORS.text} />
      <Text style={[styles.label, isSelected && styles.labelSelected]}>{option.label}</Text>
    </Touchable>
  );
};

const styles = StyleSheet.create({
  mode: {
    flex: 1,
    minHeight: 64,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    borderRadius: 20,
    backgroundColor: COLORS.tileRaised,
  },
  selected: {
    ...StyleSheet.absoluteFill,
    borderRadius: 20,
    borderWidth: 1.5,
    borderColor: COLORS.orangeLight,
    backgroundColor: COLORS.tileActive,
  },
  label: {
    fontFamily: FONTS.regular,
    fontSize: 14,
  },
  labelSelected: {
    color: COLORS.orangeLight,
  },
});

export default ModeButton;
