import { useId } from 'react';
import { StyleSheet, View } from 'react-native';
import { Icon, Text } from 'react-native-paper';
import Svg, { Defs, LinearGradient, Rect, Stop } from 'react-native-svg';

import { COLORS, FONTS } from '@/constants/theme';

import GlassTile from '@/components/GlassTile';

import type { InlineMessageProps, InlineMessageType } from '@/components/InlineMessage.type';

const LOOKS: Record<InlineMessageType, { icon: string; color: string }> = {
  success: { icon: 'check-circle', color: COLORS.success },
  error: { icon: 'close-circle', color: COLORS.error },
  warning: { icon: 'alert-circle', color: COLORS.warning },
  info: { icon: 'information', color: COLORS.info },
};

/**
 * Message inside a screen, on a pane of glass: an icon on a coloured glow, a title and an optional
 * explanation.
 */
const InlineMessage = ({ type, title, description }: InlineMessageProps) => {
  const gradientId = useId();
  const { icon, color } = LOOKS[type];

  return (
    <View accessible accessibilityLiveRegion={type === 'info' ? 'none' : 'polite'}>
      <GlassTile style={styles.message}>
        <Svg style={StyleSheet.absoluteFill} viewBox="0 0 1 1" preserveAspectRatio="none">
          <Defs>
            <LinearGradient id={gradientId} x1="0" y1="0" x2="1" y2="0">
              <Stop offset="0" stopColor={color} stopOpacity={0.28} />
              <Stop offset="0.45" stopColor={color} stopOpacity={0} />
            </LinearGradient>
          </Defs>
          <Rect width={1} height={1} fill={`url(#${gradientId})`} />
        </Svg>
        <Icon source={icon} size={28} color={color} />
        <View style={styles.texts}>
          <Text style={[styles.title, { color }]}>{title}</Text>
          {description && <Text style={styles.description}>{description}</Text>}
        </View>
      </GlassTile>
    </View>
  );
};

const styles = StyleSheet.create({
  message: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    paddingHorizontal: 18,
  },
  texts: {
    flex: 1,
    gap: 2,
  },
  title: {
    fontFamily: FONTS.bold,
    fontSize: 15,
    lineHeight: 20,
  },
  description: {
    color: COLORS.textMuted,
    fontSize: 14,
    lineHeight: 19,
  },
});

export default InlineMessage;
