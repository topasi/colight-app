import { useId } from 'react';
import { StyleSheet, View } from 'react-native';
import { Icon, Text } from 'react-native-paper';
import Svg, { Defs, G, Line, LinearGradient, Path, Stop, Text as SvgText } from 'react-native-svg';

import { BRAND_ORANGE, COLORS, FONTS } from '@/constants/theme';

import { useCountUp } from '@/hooks/useCountUp';

import GlassTile from '@/components/GlassTile';
import Label from '@/components/Label';
import SoonBadge from '@/components/SoonBadge';

import type { VoltMeterProps } from '@/pages/Home/VoltMeter.type';

const WIDTH = 200;
const HEIGHT = 146;
const CENTER_X = WIDTH / 2;
const CENTER_Y = 102;
const RADIUS = 78;
const RIM_RADIUS = 92;
const TRACK_WIDTH = 13;
const GLOW_WIDTHS = [29, 27, 25, 23, 21, 19, 17, 15];
// Degrees either side of straight up.
const SWEEP = 110;

const MIN_VOLTS = 8;
const MAX_VOLTS = 16;
const TICK_COUNT = MAX_VOLTS - MIN_VOLTS + 1;

/**
 * Degrees from straight up at a voltage.
 */
const getDegrees = (volts: number) =>
  (((volts - MIN_VOLTS) / (MAX_VOLTS - MIN_VOLTS)) * 2 - 1) * SWEEP;

/**
 * Point on the scale at a voltage, at a distance from the centre.
 */
const getPoint = (volts: number, radius: number) => {
  const angle = (getDegrees(volts) * Math.PI) / 180;

  return { x: CENTER_X + radius * Math.sin(angle), y: CENTER_Y - radius * Math.cos(angle) };
};

/**
 * SVG path along the scale, from its start to a voltage.
 */
const getArc = (volts: number, radius: number) => {
  const start = getPoint(MIN_VOLTS, radius);
  const end = getPoint(volts, radius);
  const isLarge = getDegrees(volts) + SWEEP > 180;

  return `M ${start.x} ${start.y} A ${radius} ${radius} 0 ${isLarge ? 1 : 0} 1 ${end.x} ${end.y}`;
};

// Leaf that points at the scale, drawn at the top and then turned to the voltage.
const POINTER_Y = CENTER_Y - RADIUS;
const POINTER = `M ${CENTER_X} ${POINTER_Y - 12} Q ${CENTER_X + 11} ${POINTER_Y - 1} ${CENTER_X} ${POINTER_Y + 13} Q ${CENTER_X - 11} ${POINTER_Y - 1} ${CENTER_X} ${POINTER_Y - 12} Z`;

/**
 * Battery voltage on a round glass instrument. Without a reading it shows 0, and the scale stays
 * dark with no pointer.
 */
const VoltMeter = ({ volts }: VoltMeterProps) => {
  const gradientId = useId();
  const countUp = useCountUp();
  const hasReading = volts !== null;
  const scaleVolts = Math.min(MAX_VOLTS, Math.max(MIN_VOLTS, volts ?? MIN_VOLTS));
  // The number counts up from 0, and the pointer from the start of the scale.
  const shownVolts = MIN_VOLTS + (scaleVolts - MIN_VOLTS) * countUp;
  const reading = hasReading ? `${volts.toFixed(1)} volts` : 'no reading';
  const fillArc = getArc(shownVolts, RADIUS);

  return (
    <GlassTile style={styles.card}>
      <View style={styles.header}>
        <Label style={styles.title}>Volt Meter</Label>
        {hasReading ? (
          <Icon source="lightning-bolt" size={18} color={BRAND_ORANGE} />
        ) : (
          <SoonBadge />
        )}
      </View>
      <View style={styles.gauge} accessible accessibilityLabel={`Volt meter: ${reading}`}>
        <Svg width="100%" height="100%" viewBox={`0 0 ${WIDTH} ${HEIGHT}`}>
          <Defs>
            <LinearGradient
              id={`${gradientId}-fill`}
              gradientUnits="userSpaceOnUse"
              x1={CENTER_X - RADIUS}
              y1={HEIGHT}
              x2={CENTER_X + RADIUS / 2}
              y2={CENTER_Y - RADIUS}
            >
              <Stop offset="0" stopColor={COLORS.orangeDeep} />
              <Stop offset="0.5" stopColor={BRAND_ORANGE} />
              <Stop offset="1" stopColor={COLORS.orangeLight} />
            </LinearGradient>
            <LinearGradient
              id={`${gradientId}-glass`}
              gradientUnits="userSpaceOnUse"
              x1={0}
              y1={0}
              x2={WIDTH}
              y2={HEIGHT}
            >
              <Stop offset="0" stopColor={COLORS.text} stopOpacity={0.5} />
              <Stop offset="0.5" stopColor={COLORS.text} stopOpacity={0.16} />
              <Stop offset="1" stopColor={COLORS.text} stopOpacity={0.08} />
            </LinearGradient>
          </Defs>
          <Path
            d={getArc(MAX_VOLTS, RIM_RADIUS)}
            stroke={`url(#${gradientId}-glass)`}
            strokeWidth={1.5}
            strokeLinecap="round"
            fill="none"
          />
          <Path
            d={getArc(MAX_VOLTS, RADIUS)}
            stroke={COLORS.gaugeTrack}
            strokeOpacity={0.55}
            strokeWidth={TRACK_WIDTH}
            strokeLinecap="round"
            fill="none"
          />
          {Array.from({ length: TICK_COUNT }, (_, index) => {
            const tickVolts = MIN_VOLTS + index;
            const isMajor = index % 2 === 0;
            const start = getPoint(tickVolts, RADIUS - 11);
            const end = getPoint(tickVolts, RADIUS - (isMajor ? 17 : 14));
            const label = getPoint(tickVolts, RADIUS - 26);

            return (
              <G key={tickVolts}>
                <Line
                  x1={start.x}
                  y1={start.y}
                  x2={end.x}
                  y2={end.y}
                  stroke={isMajor ? COLORS.textMuted : COLORS.gaugeTrack}
                  strokeWidth={1.5}
                />
                {isMajor && (
                  <SvgText
                    x={label.x}
                    y={label.y + 3}
                    fill={COLORS.textMuted}
                    fontFamily={FONTS.mono}
                    fontSize={9}
                    textAnchor="middle"
                  >
                    {tickVolts}
                  </SvgText>
                )}
              </G>
            );
          })}
          {hasReading && (
            <>
              {/* Wide faint strokes make the scale look lit. */}
              {GLOW_WIDTHS.map(strokeWidth => (
                <Path
                  key={strokeWidth}
                  d={fillArc}
                  stroke={BRAND_ORANGE}
                  strokeOpacity={0.05}
                  strokeWidth={strokeWidth}
                  strokeLinecap="round"
                  fill="none"
                />
              ))}
              <Path
                d={fillArc}
                stroke={`url(#${gradientId}-fill)`}
                strokeWidth={TRACK_WIDTH}
                strokeLinecap="round"
                fill="none"
              />
              <Path
                d={POINTER}
                transform={`rotate(${getDegrees(shownVolts)} ${CENTER_X} ${CENTER_Y})`}
                fill={COLORS.text}
                stroke={BRAND_ORANGE}
                strokeWidth={2}
              />
            </>
          )}
        </Svg>
        <View style={styles.reading}>
          <Text
            style={[styles.value, !hasReading && styles.valueEmpty]}
            maxFontSizeMultiplier={1.1}
          >
            {hasReading ? (volts * countUp).toFixed(1) : '0'}
          </Text>
          <Label color={hasReading ? COLORS.orangeLight : COLORS.textMuted}>Volts</Label>
        </View>
      </View>
    </GlassTile>
  );
};

const styles = StyleSheet.create({
  card: {
    flexGrow: 1,
    gap: 8,
    padding: 12,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  title: {
    flex: 1,
  },
  gauge: {
    width: '100%',
    maxWidth: 260,
    aspectRatio: WIDTH / HEIGHT,
    alignSelf: 'center',
  },
  reading: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 4,
    alignItems: 'center',
  },
  value: {
    fontFamily: FONTS.bold,
    fontSize: 32,
    lineHeight: 38,
  },
  valueEmpty: {
    color: COLORS.textMuted,
  },
});

export default VoltMeter;
