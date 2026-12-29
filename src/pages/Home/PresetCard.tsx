import { Animated, StyleSheet, View } from 'react-native';
import { Icon, Text } from 'react-native-paper';

import { COLORS, FONTS } from '@/constants/theme';

import { useLightingContext } from '@/contexts/LightingContext';

import { useCardWidth } from '@/hooks/useCardWidth';
import { useTransition } from '@/hooks/useTransition';

import { describeModes, hasSameModes } from '@/helpers/lightingModes';

import GlassLens from '@/components/GlassLens';
import GlassTile from '@/components/GlassTile';
import GradientIcon from '@/components/GradientIcon';
import Touchable from '@/components/Touchable';

import type { PresetCardProps } from '@/pages/Home/PresetCard.type';

const ICON_CIRCLE_SIZE = 42;
const ICON_SIZE = 22;

/**
 * Glass card that switches a preset on, or off again. Highlighted while the lights match it.
 */
const PresetCard = ({ preset }: PresetCardProps) => {
  const width = useCardWidth();
  const { lightingState, toggleModes } = useLightingContext();
  const isActive = hasSameModes(lightingState, preset.modes);
  const progress = useTransition(isActive);
  const icon = preset.icon ?? 'star-outline';

  // Runs from the look while off to the look while on.
  const borderColor = progress.interpolate({
    inputRange: [0, 1],
    outputRange: [COLORS.glassBorder, COLORS.orangeLight],
  });
  const backgroundColor = progress.interpolate({
    inputRange: [0, 1],
    outputRange: [COLORS.tileGlass, COLORS.tileActive],
  });
  const inactiveOpacity = progress.interpolate({ inputRange: [0, 1], outputRange: [1, 0] });
  const lensScale = progress.interpolate({ inputRange: [0, 1], outputRange: [0.7, 1] });

  return (
    <Touchable
      pressedScale={0.96}
      onPress={() => toggleModes(preset.modes)}
      accessibilityRole="button"
      accessibilityLabel={`Preset ${preset.name}`}
      accessibilityState={{ selected: isActive }}
      style={[styles.button, { width }]}
    >
      <GlassTile style={[styles.card, { borderColor, backgroundColor }]}>
        <View style={styles.icon}>
          <Animated.View style={[styles.circle, { opacity: inactiveOpacity }]}>
            <Icon source={icon} size={ICON_SIZE} color={COLORS.text} />
          </Animated.View>
          <Animated.View
            style={[styles.lens, { opacity: progress, transform: [{ scale: lensScale }] }]}
          >
            <GlassLens isActive hasRing={false} diameter={ICON_CIRCLE_SIZE}>
              <GradientIcon source={icon} size={ICON_SIZE} isWhite />
            </GlassLens>
          </Animated.View>
        </View>
        <Text style={[styles.name, isActive && styles.nameActive]} numberOfLines={2}>
          {preset.name}
        </Text>
        <Text style={styles.modes}>{describeModes(preset.modes)}</Text>
      </GlassTile>
    </Touchable>
  );
};

const styles = StyleSheet.create({
  button: {
    flexGrow: 1,
  },
  card: {
    flexGrow: 1,
    padding: 12,
  },
  icon: {
    width: ICON_CIRCLE_SIZE,
    height: ICON_CIRCLE_SIZE,
    marginBottom: 12,
  },
  lens: {
    ...StyleSheet.absoluteFill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  circle: {
    ...StyleSheet.absoluteFill,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: ICON_CIRCLE_SIZE / 2,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.24)',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  name: {
    fontFamily: FONTS.bold,
    fontSize: 15,
    lineHeight: 20,
  },
  nameActive: {
    color: COLORS.orangeLight,
  },
  modes: {
    marginTop: 2,
    color: COLORS.textMuted,
    fontSize: 12,
    lineHeight: 16,
  },
});

export default PresetCard;
