import { useId } from 'react';
import { StyleSheet, View } from 'react-native';
import { Text } from 'react-native-paper';
import Svg, { Defs, Ellipse, RadialGradient, Stop } from 'react-native-svg';

import { BRAND_ORANGE, COLORS, FONTS } from '@/constants/theme';

import ControllerBoard from '@/components/ControllerBoard';
import GlassLens from '@/components/GlassLens';
import GlassTile from '@/components/GlassTile';
import Touchable from '@/components/Touchable';

import type { ConnectedCardProps } from '@/components/ConnectedCard.type';

const BOARD_WIDTH = 112;
const SHADOW_WIDTH = 116;
const SHADOW_HEIGHT = 44;
const BUTTON_SIZE = 56;
const LENS_SIZE = 46;

/**
 * Card for the connected controller, with a button to disconnect.
 */
const ConnectedCard = ({ areOutputsDisabled, onDisconnect }: ConnectedCardProps) => {
  const gradientId = useId();

  return (
    <GlassTile style={styles.card}>
      <View style={styles.board}>
        <Svg width={SHADOW_WIDTH} height={SHADOW_HEIGHT} style={styles.shadow}>
          <Defs>
            <RadialGradient id={`${gradientId}-shadow`} cx="50%" cy="50%" r="50%">
              <Stop offset="0" stopColor="#000000" stopOpacity={0.6} />
              <Stop offset="0.5" stopColor="#000000" stopOpacity={0.28} />
              <Stop offset="1" stopColor="#000000" stopOpacity={0} />
            </RadialGradient>
          </Defs>
          <Ellipse
            cx={SHADOW_WIDTH / 2}
            cy={SHADOW_HEIGHT / 2}
            rx={SHADOW_WIDTH / 2}
            ry={SHADOW_HEIGHT / 2}
            fill={`url(#${gradientId}-shadow)`}
          />
        </Svg>
        <ControllerBoard width={BOARD_WIDTH} />
      </View>
      <View style={styles.texts}>
        <Text style={styles.name}>CoLight Controller</Text>
        <View style={styles.status}>
          <View style={styles.dot} />
          <Text style={styles.statusText}>Connected</Text>
        </View>
        <Text style={styles.detail}>Lamp outputs {areOutputsDisabled ? 'off' : 'on'}</Text>
      </View>
      <Touchable
        accessibilityRole="button"
        accessibilityLabel="Disconnect"
        onPress={onDisconnect}
        style={[styles.disconnect]}
      >
        <GlassLens
          icon="bluetooth-off"
          isActive
          hasRing={false}
          hasGlow={false}
          hasStrongEdge
          diameter={LENS_SIZE}
        />
      </Touchable>
    </GlassTile>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  // Reaches a little into the card's padding, to leave room for the name.
  board: {
    marginLeft: -6,
  },
  shadow: {
    position: 'absolute',
    bottom: -12,
    left: -2,
  },
  texts: {
    flex: 1,
    gap: 4,
  },
  name: {
    fontFamily: FONTS.bold,
    fontSize: 17,
    lineHeight: 23,
  },
  status: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: BRAND_ORANGE,
  },
  statusText: {
    color: BRAND_ORANGE,
    fontSize: 14,
  },
  detail: {
    color: COLORS.textMuted,
    fontSize: 13,
  },
  // Larger than the lens, so it is easy to press.
  disconnect: {
    alignItems: 'center',
    justifyContent: 'center',
    width: BUTTON_SIZE,
    height: BUTTON_SIZE,
  },
});

export default ConnectedCard;
