import { Animated, StyleSheet, View } from 'react-native';
import { Icon, Text } from 'react-native-paper';

import { COLORS, FONTS } from '@/constants/theme';

import { useTransition } from '@/hooks/useTransition';

import Label from '@/components/Label';
import Touchable from '@/components/Touchable';

import type { PowerCardProps } from '@/pages/Light/PowerCard.type';

/**
 * Large on/off button. The whole card can be tapped, so it is easy to hit.
 */
const PowerCard = ({ isOn, onToggle }: PowerCardProps) => {
  const progress = useTransition(isOn);

  return (
    <Touchable
      pressedScale={0.96}
      onPress={onToggle}
      accessibilityRole="button"
      accessibilityLabel={isOn ? 'Switch off' : 'Switch on'}
      style={styles.card}
    >
      <Animated.View style={[styles.cardOn, { opacity: progress }]} />
      <View style={styles.icon}>
        <Animated.View style={[styles.iconOn, { opacity: progress }]} />
        <Icon source="power" size={30} color={isOn ? COLORS.onOrange : COLORS.text} />
      </View>
      <View style={styles.texts}>
        <Text style={[styles.state, isOn && styles.stateOn]}>{isOn ? 'On' : 'Off'}</Text>
        <Label>{isOn ? 'Tap to switch off' : 'Tap to switch on'}</Label>
      </View>
    </Touchable>
  );
};

const styles = StyleSheet.create({
  card: {
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.tileGlass,
    padding: 12,
  },
  // Covers the border of the card too.
  cardOn: {
    position: 'absolute',
    top: -1,
    bottom: -1,
    left: -1,
    right: -1,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: COLORS.orangeLight,
    backgroundColor: COLORS.tileActive,
  },
  icon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.tileRaised,
  },
  iconOn: {
    ...StyleSheet.absoluteFill,
    borderRadius: 28,
    backgroundColor: COLORS.orangeLight,
  },
  texts: {
    alignItems: 'center',
  },
  state: {
    fontFamily: FONTS.bold,
    fontSize: 18,
    lineHeight: 24,
  },
  stateOn: {
    color: COLORS.orangeLight,
  },
});

export default PowerCard;
