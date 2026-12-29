import { StyleSheet } from 'react-native';
import { Text } from 'react-native-paper';

import { COLORS, FONTS } from '@/constants/theme';

import type { LabelProps } from '@/components/Label.type';

/**
 * Small spaced-out caption, as on an instrument panel.
 */
const Label = ({ children, color = COLORS.textMuted, style }: LabelProps) => {
  return <Text style={[styles.label, { color }, style]}>{children}</Text>;
};

const styles = StyleSheet.create({
  label: {
    fontFamily: FONTS.mono,
    fontSize: 11,
    lineHeight: 16,
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
});

export default Label;
