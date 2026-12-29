import { StyleSheet, View } from 'react-native';
import { Text } from 'react-native-paper';
import Svg, { Circle, Line, Path } from 'react-native-svg';

import { BRIGHTNESS_STEP, MAX_BRIGHTNESS, MIN_BRIGHTNESS } from '@/constants/lighting';
import { BRAND_ORANGE, COLORS, FONTS } from '@/constants/theme';

import { useCountUp } from '@/hooks/useCountUp';

import Label from '@/components/Label';
import SoonBadge from '@/components/SoonBadge';
import SquareButton from '@/components/SquareButton';

import type { BrightnessDialProps } from '@/pages/Light/BrightnessDial.type';

const WIDTH = 160;
const HEIGHT = 292;
const CENTER_X = WIDTH;
const CENTER_Y = HEIGHT / 2;
const RADIUS = 118;
const TICK_COUNT = 41;
// Keeps the ends of the scale on screen: the arc itself runs into the screen edge.
const SCALE_START = 0.05;
const SCALE_LENGTH = 0.9;

/**
 * Point on the half circle. Position 0 is the bottom, 1 the top, going round the left side.
 */
const getPoint = (position: number, radius: number) => ({
  x: CENTER_X - radius * Math.sin(Math.PI * position),
  y: CENTER_Y + radius * Math.cos(Math.PI * position),
});

/**
 * SVG path along the half circle between two positions.
 */
const getArc = (from: number, to: number) => {
  const start = getPoint(from, RADIUS);
  const end = getPoint(to, RADIUS);

  return `M ${start.x} ${start.y} A ${RADIUS} ${RADIUS} 0 0 1 ${end.x} ${end.y}`;
};

/**
 * Half dial at the screen edge with plus and minus buttons.
 */
const BrightnessDial = ({ value, isLit, onChange }: BrightnessDialProps) => {
  const shownValue = Math.round(value * useCountUp());
  const position = SCALE_START + (shownValue / MAX_BRIGHTNESS) * SCALE_LENGTH;
  const knob = getPoint(position, RADIUS);
  const activeColor = isLit ? COLORS.orangeLight : COLORS.textDim;

  /**
   * Moves the brightness one step, within the allowed range.
   */
  const handleStep = (step: number) =>
    onChange?.(Math.min(MAX_BRIGHTNESS, Math.max(MIN_BRIGHTNESS, value + step)));

  return (
    <View style={styles.dial}>
      <SquareButton
        icon="plus"
        label="More brightness"
        isAccent
        disabled={!onChange || value >= MAX_BRIGHTNESS}
        onPress={() => handleStep(BRIGHTNESS_STEP)}
      />
      <View style={styles.scale}>
        <Svg width={WIDTH} height={HEIGHT}>
          {Array.from({ length: TICK_COUNT }, (_, index) => {
            const tick = index / (TICK_COUNT - 1);
            const tickPosition = SCALE_START + tick * SCALE_LENGTH;
            const isMajor = index % 10 === 0;
            const start = getPoint(tickPosition, RADIUS + 10);
            const end = getPoint(tickPosition, RADIUS + (isMajor ? 24 : 17));

            return (
              <Line
                key={index}
                x1={start.x}
                y1={start.y}
                x2={end.x}
                y2={end.y}
                stroke={tickPosition <= position ? activeColor : COLORS.gaugeTrack}
                strokeWidth={isMajor ? 2 : 1}
              />
            );
          })}
          <Path d={getArc(0, 1)} stroke={COLORS.gaugeTrack} strokeWidth={2} fill="none" />
          <Path
            d={getArc(0, position)}
            stroke={isLit ? BRAND_ORANGE : activeColor}
            strokeWidth={6}
            fill="none"
          />
          <Circle
            cx={knob.x}
            cy={knob.y}
            r={8}
            fill={activeColor}
            stroke={COLORS.text}
            strokeWidth={2}
          />
        </Svg>
        <View style={styles.reading}>
          <Text style={[styles.value, !isLit && styles.valueOff]}>{shownValue}%</Text>
          <Label>Brightness</Label>
          {!onChange && (
            <View style={styles.badge}>
              <SoonBadge />
            </View>
          )}
        </View>
      </View>
      <SquareButton
        icon="minus"
        label="Less brightness"
        isAccent
        disabled={!onChange || value <= MIN_BRIGHTNESS}
        onPress={() => handleStep(-BRIGHTNESS_STEP)}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  dial: {
    alignItems: 'flex-end',
    paddingRight: 16,
  },
  scale: {
    width: WIDTH,
    height: HEIGHT,
    marginRight: -16,
    marginVertical: -4,
  },
  reading: {
    position: 'absolute',
    right: 12,
    top: 0,
    bottom: 0,
    alignItems: 'flex-end',
    justifyContent: 'center',
  },
  value: {
    fontFamily: FONTS.bold,
    fontSize: 36,
    lineHeight: 44,
  },
  valueOff: {
    color: COLORS.textMuted,
  },
  badge: {
    marginTop: 8,
  },
});

export default BrightnessDial;
