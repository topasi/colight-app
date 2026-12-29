import { useEffect, useId } from 'react';
import { Animated, StyleSheet, useAnimatedValue, View } from 'react-native';
import { ActivityIndicator, Text } from 'react-native-paper';
import Svg, { Defs, LinearGradient, Rect, Stop } from 'react-native-svg';

import { COLORS, FONTS } from '@/constants/theme';

import GradientIcon from '@/pages/Connect/GradientIcon';

import Tile from '@/components/Tile';

import type { FoundControllerProps } from '@/pages/Connect/FoundController.type';

const FADE_MS = 500;

/**
 * Card for the controller the search found. It fades to solid orange once connected.
 */
const FoundController = ({ isConnected }: FoundControllerProps) => {
  const gradientId = useId();
  const fade = useAnimatedValue(isConnected ? 1 : 0);

  useEffect(() => {
    const animation = Animated.timing(fade, {
      toValue: isConnected ? 1 : 0,
      duration: FADE_MS,
      useNativeDriver: true,
    });

    animation.start();
    return () => animation.stop();
  }, [fade, isConnected]);

  return (
    <Tile style={styles.card}>
      <View style={styles.glass} />
      <Animated.View style={[StyleSheet.absoluteFill, { opacity: fade }]}>
        <Svg width="100%" height="100%" viewBox="0 0 1 1" preserveAspectRatio="none">
          <Defs>
            {/* Stays dark behind the white text. */}
            <LinearGradient id={gradientId} x1="0" y1="0" x2="1" y2="0">
              <Stop offset="0.4" stopColor={COLORS.orangeDeep} />
              <Stop offset="1" stopColor={COLORS.orangeLight} />
            </LinearGradient>
          </Defs>
          <Rect width={1} height={1} fill={`url(#${gradientId})`} />
        </Svg>
      </Animated.View>
      <GradientIcon icon="motorbike" size={52} ringColor={COLORS.orangeLight} />
      <View style={styles.texts}>
        <Text style={styles.name}>CoLight Controller</Text>
        <Text style={[styles.status, isConnected && styles.statusConnected]}>
          {isConnected ? 'Connected' : 'Connecting…'}
        </Text>
      </View>
      {isConnected ? (
        <Animated.View style={{ opacity: fade }}>
          <GradientIcon icon="check-bold" size={40} ringColor={COLORS.orangeDeep} />
        </Animated.View>
      ) : (
        <ActivityIndicator size={20} color={COLORS.orangeLight} />
      )}
    </Tile>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    overflow: 'hidden',
    // The glass layer draws the border, so the orange can cover it.
    borderWidth: 0,
    padding: 17,
    backgroundColor: 'transparent',
  },
  glass: {
    ...StyleSheet.absoluteFill,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.tileGlass,
  },
  texts: {
    flex: 1,
  },
  name: {
    fontFamily: FONTS.bold,
    fontSize: 16,
    lineHeight: 22,
  },
  status: {
    color: COLORS.textMuted,
    fontSize: 13,
  },
  statusConnected: {
    color: COLORS.text,
  },
});

export default FoundController;
