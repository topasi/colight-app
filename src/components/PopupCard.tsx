import { useEffect, useId } from 'react';
import { Animated, Pressable, StyleSheet, useAnimatedValue, View } from 'react-native';
import { Text } from 'react-native-paper';
import Svg, { Defs, LinearGradient, Rect, Stop } from 'react-native-svg';

import { POPUP_LOOKS } from '@/constants/popup';
import { COLORS, FONTS } from '@/constants/theme';

import { useIsMotionReduced } from '@/contexts/MotionContext';

import GlassTile from '@/components/GlassTile';
import PopupArt from '@/components/PopupArt';
import Touchable from '@/components/Touchable';

import type { PopupCardProps } from '@/components/PopupModal.type';

/**
 * Content of a popup: a dark layer over the app and the glass card, which springs up as it opens.
 */
const PopupCard = ({
  type,
  title,
  description,
  confirmLabel,
  cancelLabel,
  onConfirm,
  onClose,
}: PopupCardProps) => {
  const gradientId = useId();
  const isReduced = useIsMotionReduced();
  const entrance = useAnimatedValue(isReduced ? 1 : 0);
  const { button, onButton } = POPUP_LOOKS[type];
  const scale = entrance.interpolate({ inputRange: [0, 1], outputRange: [0.88, 1] });

  useEffect(() => {
    const animation = Animated.spring(entrance, {
      toValue: 1,
      speed: 16,
      bounciness: 8,
      useNativeDriver: true,
    });

    animation.start();
    return () => animation.stop();
  }, [entrance]);

  /**
   * Closes the popup and does what the main button says.
   */
  const handleConfirm = () => {
    onClose();
    onConfirm?.();
  };

  return (
    <View style={styles.layer} accessibilityViewIsModal>
      {/* Screen readers use the buttons instead. */}
      <Pressable
        testID="popup-backdrop"
        style={styles.backdrop}
        onPress={onClose}
        accessible={false}
        importantForAccessibility="no"
      />
      <Animated.View style={[styles.frame, { transform: [{ scale }] }]}>
        <GlassTile style={styles.card}>
          <PopupArt type={type} />
          <Text style={styles.title} accessibilityRole="header">
            {title}
          </Text>
          {description && <Text style={styles.description}>{description}</Text>}
          <View style={styles.buttons}>
            {cancelLabel && (
              <Touchable
                accessibilityRole="button"
                onPress={onClose}
                style={[styles.button, styles.buttonShared, styles.cancel]}
              >
                <Text style={styles.buttonText} maxFontSizeMultiplier={1.3}>
                  {cancelLabel}
                </Text>
              </Touchable>
            )}
            {/* A new button when the layout changes, so no width of the old one stays. */}
            <Touchable
              key={cancelLabel ? 'shared' : 'alone'}
              accessibilityRole="button"
              onPress={handleConfirm}
              style={[styles.button, cancelLabel ? styles.buttonShared : styles.buttonAlone]}
            >
              <Svg style={StyleSheet.absoluteFill} viewBox="0 0 1 1" preserveAspectRatio="none">
                <Defs>
                  <LinearGradient id={gradientId} x1="0" y1="0" x2="1" y2="0">
                    <Stop offset="0" stopColor={button[0]} />
                    <Stop offset="1" stopColor={button[1]} />
                  </LinearGradient>
                </Defs>
                <Rect width={1} height={1} fill={`url(#${gradientId})`} />
              </Svg>
              <Text style={[styles.buttonText, { color: onButton }]} maxFontSizeMultiplier={1.3}>
                {confirmLabel}
              </Text>
            </Touchable>
          </View>
        </GlassTile>
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  layer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  backdrop: {
    ...StyleSheet.absoluteFill,
    backgroundColor: COLORS.backdrop,
  },
  frame: {
    width: '100%',
    maxWidth: 400,
  },
  card: {
    alignItems: 'center',
    borderRadius: 28,
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 20,
  },
  title: {
    marginTop: 12,
    fontFamily: FONTS.bold,
    fontSize: 21,
    lineHeight: 28,
    textAlign: 'center',
  },
  description: {
    marginTop: 8,
    color: COLORS.textMuted,
    fontSize: 15,
    lineHeight: 22,
    textAlign: 'center',
  },
  buttons: {
    flexDirection: 'row',
    alignSelf: 'stretch',
    justifyContent: 'center',
    gap: 12,
    marginTop: 24,
  },
  button: {
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 52,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 16,
    overflow: 'hidden',
  },
  buttonShared: {
    flex: 1,
  },
  // As wide as its label needs, instead of the whole card.
  buttonAlone: {
    flexShrink: 1,
    minWidth: 160,
    paddingHorizontal: 28,
  },
  cancel: {
    borderWidth: 1,
    borderColor: COLORS.glassBorder,
    backgroundColor: COLORS.glassButton,
  },
  buttonText: {
    fontFamily: FONTS.bold,
    fontSize: 16,
    lineHeight: 22,
    textAlign: 'center',
  },
});

export default PopupCard;
