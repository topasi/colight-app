import { useId } from 'react';
import { StyleSheet, View } from 'react-native';
import { Icon, Text } from 'react-native-paper';
import Svg, {
  Circle,
  Defs,
  Ellipse,
  Line,
  LinearGradient,
  Path,
  RadialGradient,
  Rect,
  Stop,
} from 'react-native-svg';

import { BRAND_ORANGE, COLORS, FONTS } from '@/constants/theme';

import { useCardWidth } from '@/hooks/useCardWidth';
import { useCountUp } from '@/hooks/useCountUp';

import GlassTile from '@/components/GlassTile';
import Label from '@/components/Label';

import type { LampTemperatureCardProps } from '@/pages/Home/LampTemperatureCard.type';

const WIDTH = 40;
const HEIGHT = 94;
const TUBE_X = 16;
const TUBE_RADIUS = 7;
const TUBE_TOP = 4;
const BULB_Y = 77;
const BULB_RADIUS = 13;
// Where the tube meets the bulb.
const NECK_Y = BULB_Y - Math.sqrt(BULB_RADIUS ** 2 - TUBE_RADIUS ** 2);
const GLASS = [
  `M ${TUBE_X - TUBE_RADIUS} ${TUBE_TOP + TUBE_RADIUS}`,
  `A ${TUBE_RADIUS} ${TUBE_RADIUS} 0 0 1 ${TUBE_X + TUBE_RADIUS} ${TUBE_TOP + TUBE_RADIUS}`,
  `V ${NECK_Y}`,
  `A ${BULB_RADIUS} ${BULB_RADIUS} 0 1 1 ${TUBE_X - TUBE_RADIUS} ${NECK_Y}`,
  'Z',
].join(' ');

const SCALE_TOP = 14;
const SCALE_BOTTOM = 58;
const MAX_CELSIUS = 120;
const TICKS = [0, 30, 60, 90, 120];

/**
 * Height on the tube at a temperature.
 */
const getY = (celsius: number) =>
  SCALE_BOTTOM - (celsius / MAX_CELSIUS) * (SCALE_BOTTOM - SCALE_TOP);

/**
 * Temperature of one lamp beside a glass thermometer. Without a reading it shows 0 and the
 * thermometer stays empty.
 */
const LampTemperatureCard = ({ lamp, celsius }: LampTemperatureCardProps) => {
  const gradientId = useId();
  const width = useCardWidth();
  const countUp = useCountUp();
  const hasReading = celsius !== null;
  const shownReading = Math.round((celsius ?? 0) * countUp);
  const fillTop = getY(Math.min(MAX_CELSIUS, Math.max(0, celsius ?? 0)) * countUp);
  const name = `${lamp.name} lamp, ${lamp.side} ${lamp.size}`;

  return (
    <GlassTile style={[styles.card, { width }]}>
      <View
        accessible
        accessibilityLabel={
          hasReading ? `${name}: ${Math.round(celsius)} degrees Celsius` : `${name}: no reading`
        }
      >
        <View style={styles.header}>
          <Label style={styles.title}>{lamp.name}</Label>
          <Icon source="car-light-high" size={16} color={BRAND_ORANGE} />
        </View>
        <View style={styles.content}>
          <Svg width={WIDTH} height={HEIGHT}>
            <Defs>
              <LinearGradient id={`${gradientId}-glass`} x1="0" y1="0" x2="1" y2="0">
                <Stop offset="0" stopColor={COLORS.text} stopOpacity={0.28} />
                <Stop offset="0.5" stopColor={COLORS.text} stopOpacity={0.06} />
                <Stop offset="1" stopColor={COLORS.text} stopOpacity={0.16} />
              </LinearGradient>
              <LinearGradient id={`${gradientId}-rim`} x1="0" y1="0" x2="1" y2="1">
                <Stop offset="0" stopColor={COLORS.text} stopOpacity={0.7} />
                <Stop offset="0.5" stopColor={COLORS.text} stopOpacity={0.2} />
                <Stop offset="1" stopColor={COLORS.text} stopOpacity={0.4} />
              </LinearGradient>
              <LinearGradient
                id={`${gradientId}-liquid`}
                gradientUnits="userSpaceOnUse"
                x1={0}
                y1={SCALE_TOP}
                x2={0}
                y2={BULB_Y + BULB_RADIUS}
              >
                <Stop offset="0" stopColor={COLORS.orangeLight} />
                <Stop offset="0.6" stopColor={BRAND_ORANGE} />
                <Stop offset="1" stopColor={COLORS.orangeDeep} />
              </LinearGradient>
              <RadialGradient id={`${gradientId}-glow`} cx="50%" cy="50%" r="50%">
                <Stop offset="0.5" stopColor={BRAND_ORANGE} stopOpacity={0.5} />
                <Stop offset="1" stopColor={BRAND_ORANGE} stopOpacity={0} />
              </RadialGradient>
            </Defs>
            {hasReading && (
              <Circle cx={TUBE_X} cy={BULB_Y} r={16} fill={`url(#${gradientId}-glow)`} />
            )}
            <Path
              d={GLASS}
              fill={`url(#${gradientId}-glass)`}
              stroke={`url(#${gradientId}-rim)`}
              strokeWidth={1.2}
            />
            {hasReading && (
              <Rect
                x={TUBE_X - 4}
                y={fillTop}
                width={8}
                height={BULB_Y - fillTop}
                rx={4}
                fill={`url(#${gradientId}-liquid)`}
              />
            )}
            <Circle
              cx={TUBE_X}
              cy={BULB_Y}
              r={BULB_RADIUS - 3}
              fill={hasReading ? `url(#${gradientId}-liquid)` : COLORS.gaugeTrack}
            />
            {/* Light reflected in the glass. */}
            <Line
              x1={TUBE_X - 3.5}
              x2={TUBE_X - 3.5}
              y1={SCALE_TOP - 3}
              y2={SCALE_BOTTOM}
              stroke={COLORS.text}
              strokeOpacity={0.55}
              strokeWidth={1.5}
              strokeLinecap="round"
            />
            <Ellipse
              cx={TUBE_X - 4}
              cy={BULB_Y - 4}
              rx={3}
              ry={2}
              fill={COLORS.text}
              fillOpacity={0.6}
            />
            {TICKS.map((tick, index) => (
              <Line
                key={tick}
                x1={28}
                x2={index % 2 === 0 ? 37 : 33}
                y1={getY(tick)}
                y2={getY(tick)}
                stroke={index % 2 === 0 ? COLORS.textMuted : COLORS.gaugeTrack}
                strokeWidth={1.5}
              />
            ))}
          </Svg>
          <View>
            <Text style={styles.side}>{lamp.side}</Text>
            <Label>{lamp.size}</Label>
            <Text style={[styles.value, !hasReading && styles.valueEmpty]}>{shownReading} °C</Text>
          </View>
        </View>
      </View>
    </GlassTile>
  );
};

const styles = StyleSheet.create({
  card: {
    paddingHorizontal: 4,
    paddingVertical: 12,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
    paddingHorizontal: 8,
  },
  // Tighter than other labels, so that "Secondary" fits beside the icon.
  title: {
    letterSpacing: 0,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  side: {
    fontFamily: FONTS.regular,
    fontSize: 15,
  },
  value: {
    marginTop: 6,
    fontFamily: FONTS.bold,
    fontSize: 20,
    lineHeight: 26,
  },
  valueEmpty: {
    color: COLORS.textMuted,
  },
});

export default LampTemperatureCard;
