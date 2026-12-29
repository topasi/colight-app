import { useContext } from 'react';
import { Animated, StyleSheet, useAnimatedValue, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { BottomTabBarHeightContext } from 'expo-router/js-tabs';

import { TAB_BAR_SPACE } from '@/constants/tabBar';
import { COLORS } from '@/constants/theme';

import { CoveredSpaceContext } from '@/contexts/RevealContext';

import { checkWaitingParts } from '@/helpers/revealQueue';

import ScreenBackground from '@/components/ScreenBackground';
import StatusBarFade from '@/components/StatusBarFade';

import type { PropsWithChildren } from 'react';

/**
 * Scrolling page over a still, glowing background, that keeps clear of the notch and system bars.
 * Tabs share the background of their layout, so it stays in place when the tab changes.
 */
const Screen = ({ children }: PropsWithChildren) => {
  const insets = useSafeAreaInsets();
  const scrollY = useAnimatedValue(0);
  const hasTabBar = useContext(BottomTabBarHeightContext) !== undefined;
  const bottomSpace = insets.bottom + (hasTabBar ? TAB_BAR_SPACE : 0);

  return (
    <View style={[styles.screen, !hasTabBar && styles.screenFilled]}>
      {!hasTabBar && <ScreenBackground />}
      <Animated.ScrollView
        onScroll={Animated.event([{ nativeEvent: { contentOffset: { y: scrollY } } }], {
          useNativeDriver: true,
          listener: checkWaitingParts,
        })}
        scrollEventThrottle={16}
        contentContainerStyle={[
          styles.content,
          { paddingTop: insets.top + 4, paddingBottom: bottomSpace + 20 },
        ]}
      >
        <CoveredSpaceContext value={hasTabBar ? bottomSpace : 0}>{children}</CoveredSpaceContext>
      </Animated.ScrollView>
      {hasTabBar && <StatusBarFade scrollY={scrollY} />}
    </View>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  screenFilled: {
    backgroundColor: COLORS.background,
  },
  content: {
    flexGrow: 1,
    width: '100%',
    maxWidth: 480,
    alignSelf: 'center',
    paddingHorizontal: 16,
    gap: 12,
  },
});

export default Screen;
