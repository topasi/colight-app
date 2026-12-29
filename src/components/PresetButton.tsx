import { Animated, StyleSheet } from 'react-native';
import { Text } from 'react-native-paper';

import { COLORS, FONTS } from '@/constants/theme';

import { useLightingContext } from '@/contexts/LightingContext';

import { useTransition } from '@/hooks/useTransition';

import { describeModes, hasSameModes } from '@/helpers/lightingModes';

import Touchable from '@/components/Touchable';

import type { PresetButtonProps } from '@/components/PresetButton.type';

/**
 * Switches a preset on, or off again. Highlighted while the lights match it.
 */
const PresetButton = ({ preset }: PresetButtonProps) => {
  const { lightingState, toggleModes } = useLightingContext();
  const isActive = hasSameModes(lightingState, preset.modes);
  const progress = useTransition(isActive);

  return (
    <Touchable
      pressedScale={0.97}
      onPress={() => toggleModes(preset.modes)}
      accessibilityRole="button"
      accessibilityLabel={`Preset ${preset.name}`}
      accessibilityState={{ selected: isActive }}
      style={styles.preset}
    >
      <Animated.View style={[styles.active, { opacity: progress }]} />
      <Text style={[styles.name, isActive && styles.nameActive]}>{preset.name}</Text>
      <Text style={styles.modes}>{describeModes(preset.modes)}</Text>
    </Touchable>
  );
};

const styles = StyleSheet.create({
  preset: {
    minHeight: 60,
    justifyContent: 'center',
    borderRadius: 18,
    backgroundColor: COLORS.tileRaised,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  active: {
    ...StyleSheet.absoluteFill,
    borderRadius: 18,
    borderWidth: 1.5,
    borderColor: COLORS.orangeLight,
    backgroundColor: COLORS.tileActive,
  },
  name: {
    fontFamily: FONTS.bold,
    fontSize: 15,
  },
  nameActive: {
    color: COLORS.orangeLight,
  },
  modes: {
    fontSize: 12,
    color: COLORS.textMuted,
  },
});

export default PresetButton;
