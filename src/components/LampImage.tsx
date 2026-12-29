import lampAmber from '@/assets/images/aux-lamp-amber.webp';
import lampBeam from '@/assets/images/aux-lamp-beam.webp';
import lampOff from '@/assets/images/aux-lamp-off.webp';
import lampWhite from '@/assets/images/aux-lamp-white.webp';

import { useId, useState } from 'react';
import { Animated, Image, StyleSheet, View } from 'react-native';
import Svg, { Defs, RadialGradient, Rect, Stop } from 'react-native-svg';

import { COLORS } from '@/constants/theme';

import { useTransition } from '@/hooks/useTransition';

import type { LampImageProps, LampLook } from '@/components/LampImage.type';

const ASPECT_RATIO = 596 / 613;

// Middle of the lamp's face in the picture. The lamp is turned, so its body fills the right side.
const FACE_X = 0.41;
const FACE_Y = 0.45;

const LIT_LOOKS: Record<Exclude<LampLook, 'off'>, { source: number; glow: string }> = {
  white: { source: lampWhite, glow: COLORS.haloWhite },
  amber: { source: lampAmber, glow: COLORS.haloAmber },
  beam: { source: lampBeam, glow: COLORS.haloWhite },
};

/**
 * Picture of the Apex lamp in one of its lit states, with matching light around it, which fades in and
 * out.
 * Rendered from design/blender/lamp.py.
 */
const LampImage = ({ look, width }: LampImageProps) => {
  const gradientId = useId();
  const height = width * ASPECT_RATIO;
  const progress = useTransition(look !== 'off');
  // Remembered while the light fades out.
  const [litLook, setLitLook] = useState(look);

  if (look !== 'off' && look !== litLook) {
    setLitLook(look);
  }
  const lit = litLook === 'off' ? null : LIT_LOOKS[litLook];

  /**
   * Soft round light that spreads past the lamp without taking up layout space.
   */
  const renderLight = (color: string, opacity: number, spread: number, id: string) => (
    <Svg
      width={width * spread}
      height={height * spread}
      style={[
        styles.light,
        { left: width * (FACE_X - spread / 2), top: height * (FACE_Y - spread / 2) },
      ]}
    >
      <Defs>
        <RadialGradient id={id} cx="50%" cy="50%" r="50%">
          <Stop offset="0" stopColor={color} stopOpacity={opacity} />
          <Stop offset="0.5" stopColor={color} stopOpacity={opacity * 0.4} />
          <Stop offset="1" stopColor={color} stopOpacity={0} />
        </RadialGradient>
      </Defs>
      <Rect width="100%" height="100%" fill={`url(#${id})`} />
    </Svg>
  );

  return (
    <View style={[styles.lamp, { width, height }]}>
      <Image source={lampOff} style={{ width, height }} resizeMode="contain" />
      {lit && (
        <Animated.View style={[StyleSheet.absoluteFill, { opacity: progress }]}>
          {renderLight(lit.glow, 0.35, 1.7, `${gradientId}-glow`)}
          <Image source={lit.source} style={{ width, height }} resizeMode="contain" />
          {litLook === 'beam' && renderLight('#FFFFFF', 0.6, 1.1, `${gradientId}-beam`)}
        </Animated.View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  lamp: {
    pointerEvents: 'none',
  },
  light: {
    position: 'absolute',
  },
});

export default LampImage;
