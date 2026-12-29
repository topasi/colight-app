import { StyleSheet, View } from 'react-native';
import { Text } from 'react-native-paper';
import { useRouter } from 'expo-router';

import { COLORS, FONTS } from '@/constants/theme';

import SquareButton from '@/components/SquareButton';

import type { ScreenHeaderProps } from '@/components/ScreenHeader.type';

/**
 * Centred title with a back button, or the screen's own content, beside it.
 */
const ScreenHeader = ({ title, subtitle, left, right }: ScreenHeaderProps) => {
  const router = useRouter();

  /**
   * Goes back, or home when the screen was opened directly.
   */
  const handleBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/');
    }
  };

  return (
    <View style={styles.header}>
      <View style={styles.side}>
        {left ?? <SquareButton icon="chevron-left" label="Back" onPress={handleBack} />}
      </View>
      <View style={styles.titles}>
        <Text style={styles.title} accessibilityRole="header">
          {title}
        </Text>
        <Text style={styles.subtitle}>{subtitle}</Text>
      </View>
      <View style={styles.side}>{right}</View>
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 4,
  },
  titles: {
    flex: 1,
    alignItems: 'center',
  },
  title: {
    fontFamily: FONTS.bold,
    fontSize: 20,
    lineHeight: 26,
  },
  subtitle: {
    color: COLORS.textMuted,
    fontSize: 14,
  },
  side: {
    width: 48,
    alignItems: 'center',
  },
});

export default ScreenHeader;
