import { useId } from 'react';
import { StyleSheet, View } from 'react-native';
import { Icon, Text } from 'react-native-paper';
import Svg, {
  Circle,
  Defs,
  Ellipse,
  LinearGradient,
  RadialGradient,
  Rect,
  Stop,
} from 'react-native-svg';

import { BRAND_ORANGE, COLORS, FONTS } from '@/constants/theme';

import GlassSurface from '@/components/GlassSurface';
import Label from '@/components/Label';
import LampImage from '@/components/LampImage';
import Touchable from '@/components/Touchable';

import type { ConnectHeroProps } from '@/components/ConnectHero.type';

const BUTTON_WIDTH = 144;
const BUTTON_HEIGHT = 48;
// Oblong bubbles of light in the glass, brightest at the edge of the button they are near.
const BUBBLES = [
  { id: 'topLeft', x: 11, y: 4, width: 82, height: 17, topOpacity: 0.32, bottomOpacity: 0 },
  { id: 'bottomRight', x: 83, y: 34, width: 48, height: 10, topOpacity: 0, bottomOpacity: 0.26 },
];
const LAMP_WIDTH = 132;
const SIGNAL_RADII = [66, 80, 94];

/**
 * Large card shown without a connection. It looks the same while connecting, because the
 * Bluetooth screen shows the progress.
 */
const ConnectHero = ({ onConnect }: ConnectHeroProps) => {
  const gradientId = useId();

  return (
    <Touchable
      pressedScale={0.98}
      onPress={onConnect}
      accessibilityRole="button"
      accessibilityLabel="Connect"
      accessibilityHint="Opens the Bluetooth screen and looks for the controller"
      accessibilityValue={{ text: 'Not connected' }}
      style={[styles.card]}
    >
      <Svg style={StyleSheet.absoluteFill} viewBox="0 0 1 1" preserveAspectRatio="none">
        <Defs>
          {/* Darker on the left, so the white text stays readable. */}
          <LinearGradient id={`${gradientId}-base`} x1="0" y1="1" x2="1" y2="0">
            <Stop offset="0" stopColor={COLORS.orangeDark} />
            <Stop offset="0.45" stopColor={COLORS.orangeDeep} />
            <Stop offset="0.75" stopColor={BRAND_ORANGE} />
            <Stop offset="1" stopColor={COLORS.orangeLight} />
          </LinearGradient>
        </Defs>
        <Rect width={1} height={1} fill={`url(#${gradientId}-base)`} />
      </Svg>
      <View style={styles.lamp}>
        {/* Warm glow and signal rings behind the lamp, and its shadow on the ground. */}
        <Svg width={300} height={280} style={styles.stage}>
          <Defs>
            <RadialGradient id={`${gradientId}-glow`} cx="50%" cy="50%" r="50%">
              <Stop offset="0" stopColor={COLORS.orangeLight} stopOpacity={0.9} />
              <Stop offset="0.5" stopColor={COLORS.orangeLight} stopOpacity={0.45} />
              <Stop offset="1" stopColor={COLORS.orangeLight} stopOpacity={0} />
            </RadialGradient>
            <RadialGradient id={`${gradientId}-shadow`} cx="50%" cy="50%" r="50%">
              <Stop offset="0" stopColor={COLORS.onOrange} stopOpacity={0.75} />
              <Stop offset="0.6" stopColor={COLORS.onOrange} stopOpacity={0.35} />
              <Stop offset="1" stopColor={COLORS.onOrange} stopOpacity={0} />
            </RadialGradient>
          </Defs>
          <Circle cx={135} cy={130} r={125} fill={`url(#${gradientId}-glow)`} />
          {SIGNAL_RADII.map((radius, index) => (
            <Circle
              key={radius}
              cx={135}
              cy={130}
              r={radius}
              stroke={COLORS.text}
              strokeOpacity={0.4 - index * 0.13}
              fill="none"
            />
          ))}
          <Ellipse cx={150} cy={197} rx={72} ry={11} fill={`url(#${gradientId}-shadow)`} />
        </Svg>
        <LampImage look="off" width={LAMP_WIDTH} />
      </View>
      <Label color={COLORS.text}>Bluetooth</Label>
      <Text style={styles.title}>Not connected</Text>
      <Text style={styles.subtitle}>CoLight Controller</Text>
      {/* Looks like a button, but the whole card can be pressed. */}
      <View style={styles.button}>
        <Svg style={StyleSheet.absoluteFill} viewBox="0 0 1 1" preserveAspectRatio="none">
          <Defs>
            <LinearGradient id={`${gradientId}-button`} x1="0" y1="0" x2="1" y2="0.3">
              <Stop offset="0" stopColor={COLORS.nightBlack} />
              <Stop offset="0.5" stopColor={COLORS.nightNavy} />
              <Stop offset="1" stopColor={COLORS.nightViolet} />
            </LinearGradient>
          </Defs>
          <Rect width={1} height={1} fill={`url(#${gradientId}-button)`} />
        </Svg>
        <GlassSurface
          width={BUTTON_WIDTH}
          height={BUTTON_HEIGHT}
          radius={BUTTON_HEIGHT / 2}
          shine={0.2}
        />
        <Svg style={StyleSheet.absoluteFill}>
          <Defs>
            {BUBBLES.map(({ id, topOpacity, bottomOpacity }) => (
              <LinearGradient key={id} id={`${gradientId}-${id}`} x1="0" y1="0" x2="0" y2="1">
                <Stop offset="0" stopColor={COLORS.text} stopOpacity={topOpacity} />
                <Stop offset="1" stopColor={COLORS.text} stopOpacity={bottomOpacity} />
              </LinearGradient>
            ))}
          </Defs>
          {BUBBLES.map(({ id, x, y, width, height }) => (
            <Rect
              key={id}
              x={x}
              y={y}
              width={width}
              height={height}
              rx={height / 2}
              fill={`url(#${gradientId}-${id})`}
            />
          ))}
        </Svg>
        <Icon source="bluetooth" size={20} color={COLORS.text} />
        <Text style={styles.buttonText} maxFontSizeMultiplier={1.3}>
          Connect
        </Text>
      </View>
    </Touchable>
  );
};

const styles = StyleSheet.create({
  card: {
    overflow: 'hidden',
    borderRadius: 24,
    backgroundColor: COLORS.orangeDeep,
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  lamp: {
    position: 'absolute',
    right: 16,
    bottom: 22,
  },
  // Puts the glow's centre on the lamp's face.
  stage: {
    position: 'absolute',
    left: -81,
    top: -72,
  },
  title: {
    marginTop: 8,
    fontFamily: FONTS.bold,
    fontSize: 24,
    lineHeight: 30,
  },
  subtitle: {
    fontFamily: FONTS.regular,
    fontSize: 14,
    lineHeight: 20,
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    width: BUTTON_WIDTH,
    height: BUTTON_HEIGHT,
    marginTop: 18,
    borderRadius: BUTTON_HEIGHT / 2,
    overflow: 'hidden',
    backgroundColor: COLORS.nightNavy,
  },
  buttonText: {
    fontFamily: FONTS.bold,
    fontSize: 18,
    lineHeight: 24,
  },
});

export default ConnectHero;
