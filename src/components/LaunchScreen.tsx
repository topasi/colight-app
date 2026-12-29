import { useEffect, useId, useState } from 'react';
import {
  Animated,
  Easing,
  StyleSheet,
  useAnimatedValue,
  useWindowDimensions,
  View,
} from 'react-native';
import Svg, { Defs, RadialGradient, Rect, Stop } from 'react-native-svg';

import {
  LAUNCH_DELAY_MS,
  LAUNCH_EXIT_MS,
  LAUNCH_INTRO_MS,
  LAUNCH_MIN_MS,
} from '@/constants/motion';
import { BRAND_ORANGE, COLORS } from '@/constants/theme';

import { useIsMotionReduced } from '@/contexts/MotionContext';

import { getCurve } from '@/helpers/getCurve';
import { holdTurns } from '@/helpers/revealQueue';

import HeadlightCone from '@/components/HeadlightCone';
import LaunchStar from '@/components/LaunchStar';
import Logo from '@/components/Logo';
import ScreenBackground from '@/components/ScreenBackground';

import type { LaunchScreenProps } from '@/components/LaunchScreen.type';

const LOGO_HEIGHT = 104;
const GLOW_SIZE = 340;
// Reaches past the edge of the screen, as it fades out there. Fraction of the screen's width.
const CONE_LENGTH = 0.75;
const CONE_HEIGHT = 320;
// Where the beams touch the letters, as fractions of the logo's height.
const BEAMS_X = 186 / 220;
const BEAMS_Y = 50 / 220;
// When the light of the beams reaches each letter, from the C to the T: the nearest comes first.
const LETTER_STARTS = [0.52, 0.44, 0.6, 0.55, 0.49, 0.5, 0.58];
const LETTER_TIME = 0.16;
const PULSE_MS = 1100;

/**
 * Logo shown while the app opens, revealed like a headlight: its star flickers on in the dark, the
 * beams shoot out into a cone of light, and that light reaches the letters one after the other.
 * Stays long enough to be seen, and keeps glowing while the app needs more time.
 */
const LaunchScreen = ({ isReady, onIntroEnd, onFinish }: LaunchScreenProps) => {
  const gradientId = useId();
  const { width: screenWidth } = useWindowDimensions();
  const isReduced = useIsMotionReduced();
  const intro = useAnimatedValue(isReduced ? 1 : 0);
  const pulse = useAnimatedValue(0);
  const exit = useAnimatedValue(0);
  const [hasBeenSeen, setHasBeenSeen] = useState(false);
  const isLeaving = isReady && hasBeenSeen;

  // The screen behind makes its entrance once the logo is gone.
  useEffect(() => holdTurns(), []);

  useEffect(() => {
    const timer = setTimeout(() => setHasBeenSeen(true), LAUNCH_MIN_MS);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => onIntroEnd?.(), LAUNCH_DELAY_MS + LAUNCH_INTRO_MS);

    return () => clearTimeout(timer);
  }, [onIntroEnd]);

  useEffect(() => {
    if (isReduced) {
      return undefined;
    }
    const step = { duration: PULSE_MS, easing: Easing.inOut(Easing.quad), useNativeDriver: true };
    const animation = Animated.parallel([
      Animated.timing(intro, {
        toValue: 1,
        delay: LAUNCH_DELAY_MS,
        duration: LAUNCH_INTRO_MS,
        easing: Easing.linear,
        useNativeDriver: true,
      }),
      Animated.loop(
        Animated.sequence([
          Animated.timing(pulse, { ...step, toValue: 1 }),
          Animated.timing(pulse, { ...step, toValue: 0 }),
        ]),
      ),
    ]);

    animation.start();
    return () => animation.stop();
  }, [intro, pulse, isReduced]);

  useEffect(() => {
    if (!isLeaving) {
      return undefined;
    }
    const animation = Animated.timing(exit, {
      toValue: 1,
      duration: isReduced ? 0 : LAUNCH_EXIT_MS,
      easing: Easing.in(Easing.quad),
      useNativeDriver: true,
    });

    animation.start(({ finished }) => {
      if (finished) {
        onFinish();
      }
    });
    return () => animation.stop();
  }, [exit, isLeaving, isReduced, onFinish]);

  /**
   * Part of the intro, eased out: from one value to another between two moments of it.
   */
  const getStep = (start: number, end: number, from: number, to: number) =>
    intro.interpolate(
      getCurve(start, end, progress => from + (to - from) * Easing.out(Easing.cubic)(progress)),
    );

  // The colors of the background come up slowly, once the lamp is on.
  const backgroundOpacity = intro.interpolate(getCurve(0.25, 0.85, Easing.inOut(Easing.quad)));
  // Two flickers before the lamp stays on.
  const light = intro.interpolate({
    inputRange: [0, 0.04, 0.09, 0.15, 0.18, 0.23, 0.27, 0.32, 1],
    outputRange: [0, 0.7, 0.05, 0.05, 0.85, 0.2, 0.2, 1, 1],
  });
  // The beam is brightest when it shoots out.
  const coneOpacity = intro.interpolate({
    inputRange: [0, 0.36, 0.5, 0.62, 1],
    outputRange: [0, 0, 1, 1, 0.7],
  });

  return (
    <View style={styles.screen}>
      <Animated.View style={[StyleSheet.absoluteFill, { opacity: backgroundOpacity }]}>
        <ScreenBackground />
      </Animated.View>
      <Animated.View
        style={[
          styles.content,
          {
            opacity: exit.interpolate({ inputRange: [0, 1], outputRange: [1, 0] }),
            transform: [
              { scale: exit.interpolate({ inputRange: [0, 1], outputRange: [1, 1.12] }) },
            ],
          },
        ]}
      >
        {/* Light of the beams around the logo. */}
        <Animated.View style={[styles.glow, { opacity: getStep(0.35, 1, 0, 1) }]}>
          <Animated.View
            style={{
              opacity: pulse.interpolate({ inputRange: [0, 1], outputRange: [0.55, 1] }),
              transform: [
                { scale: pulse.interpolate({ inputRange: [0, 1], outputRange: [0.92, 1.08] }) },
              ],
            }}
          >
            <Svg width={GLOW_SIZE} height={GLOW_SIZE}>
              <Defs>
                <RadialGradient id={`${gradientId}-glow`} cx="50%" cy="50%" r="50%">
                  <Stop offset="0" stopColor={BRAND_ORANGE} stopOpacity={0.24} />
                  <Stop offset="0.5" stopColor={BRAND_ORANGE} stopOpacity={0.08} />
                  <Stop offset="1" stopColor={BRAND_ORANGE} stopOpacity={0} />
                </RadialGradient>
              </Defs>
              <Rect width="100%" height="100%" fill={`url(#${gradientId}-glow)`} />
            </Svg>
          </Animated.View>
        </Animated.View>
        <View accessible accessibilityRole="image" accessibilityLabel="CoLight">
          <Animated.View
            style={[
              styles.cone,
              { opacity: coneOpacity, transform: [{ scaleX: getStep(0.36, 0.66, 0, 1) }] },
            ]}
          >
            <HeadlightCone width={screenWidth * CONE_LENGTH} height={CONE_HEIGHT} />
          </Animated.View>
          {/* The letters in the dark, only lit a little by the star. */}
          <Animated.View
            style={{
              opacity: light.interpolate({ inputRange: [0, 1], outputRange: [0.04, 0.14] }),
            }}
          >
            <Logo height={LOGO_HEIGHT} part="letters" />
          </Animated.View>
          {LETTER_STARTS.map((start, index) => (
            <Animated.View
              key={start}
              style={[
                StyleSheet.absoluteFill,
                { opacity: getStep(start, start + LETTER_TIME, 0, 1) },
              ]}
            >
              <Logo height={LOGO_HEIGHT} part="letters" letter={index} />
            </Animated.View>
          ))}
          <Animated.View
            style={[
              styles.beams,
              {
                opacity: getStep(0.34, 0.4, 0, 1),
                transform: [{ scaleX: getStep(0.34, 0.56, 0, 1) }],
              },
            ]}
          >
            <Logo height={LOGO_HEIGHT} part="beams" />
          </Animated.View>
          <LaunchStar intro={intro} light={light} pulse={pulse} logoHeight={LOGO_HEIGHT} />
        </View>
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  // The color of the system's launch window, so the change is not visible.
  screen: {
    ...StyleSheet.absoluteFill,
    backgroundColor: COLORS.background,
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  glow: {
    position: 'absolute',
  },
  // Starts where the beams touch the letters, and widens to the edge of the screen.
  cone: {
    position: 'absolute',
    left: BEAMS_X * LOGO_HEIGHT,
    top: BEAMS_Y * LOGO_HEIGHT - CONE_HEIGHT / 2,
    transformOrigin: '0% 50%',
  },
  // The beams grow from the letters they touch.
  beams: {
    ...StyleSheet.absoluteFill,
    transformOrigin: '49.7% 50%',
  },
});

export default LaunchScreen;
