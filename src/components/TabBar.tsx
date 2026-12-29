import { Fragment, useId } from 'react';
import { StyleSheet, useWindowDimensions, View } from 'react-native';
import Svg, { Defs, LinearGradient, Path, Rect, Stop } from 'react-native-svg';

import { HOME_ORDER } from '@/constants/homeOrder';
import {
  LIGHTS_BUTTON_SIZE,
  TAB_BAR_HEIGHT,
  TAB_BAR_MARGIN,
  TAB_BAR_SPACE,
} from '@/constants/tabBar';
import { BRAND_ORANGE, COLORS } from '@/constants/theme';

import LightsButton from '@/components/LightsButton';
import Reveal from '@/components/Reveal';
import TabButton from '@/components/TabButton';

import type { BottomTabBarProps } from 'expo-router/js-tabs';

const SIDE_MARGIN = 16;
const MAX_WIDTH = 480 - SIDE_MARGIN * 2;
const CORNER = 26;
// The button's middle sits on the top edge of the bar.
const TOP = LIGHTS_BUTTON_SIZE / 2;
const DIP_DEPTH = 38;
const DIP_WIDTH = 62;
const FADE_HEIGHT = 32;

/**
 * SVG outline of the bar: a rounded box with a smooth dip for the button.
 */
const getOutline = (width: number) => {
  const left = 0.5;
  const right = width - 0.5;
  const bottom = TOP + TAB_BAR_HEIGHT - 0.5;
  const middle = width / 2;

  return [
    `M ${left + CORNER} ${TOP}`,
    `H ${middle - DIP_WIDTH}`,
    `C ${middle - 38} ${TOP} ${middle - 34} ${TOP + DIP_DEPTH} ${middle} ${TOP + DIP_DEPTH}`,
    `C ${middle + 34} ${TOP + DIP_DEPTH} ${middle + 38} ${TOP} ${middle + DIP_WIDTH} ${TOP}`,
    `H ${right - CORNER}`,
    `A ${CORNER} ${CORNER} 0 0 1 ${right} ${TOP + CORNER}`,
    `V ${bottom - CORNER}`,
    `A ${CORNER} ${CORNER} 0 0 1 ${right - CORNER} ${bottom}`,
    `H ${left + CORNER}`,
    `A ${CORNER} ${CORNER} 0 0 1 ${left} ${bottom - CORNER}`,
    `V ${TOP + CORNER}`,
    `A ${CORNER} ${CORNER} 0 0 1 ${left + CORNER} ${TOP}`,
    'Z',
  ].join(' ');
};

/**
 * Floating glass navigation with the tabs on both sides of a raised button that switches all lights.
 */
const TabBar = ({ state, descriptors, emitter, navigateToTab, insets }: BottomTabBarProps) => {
  const gradientId = useId();
  const { width: screenWidth } = useWindowDimensions();
  const width = Math.min(screenWidth - SIDE_MARGIN * 2, MAX_WIDTH);
  const outline = getOutline(width);

  /**
   * Opens a tab, unless its screen handles the press itself.
   */
  const handlePress = (routeKey: string, isFocused: boolean) => {
    const event = emitter.emit({ type: 'tabPress', target: routeKey, canPreventDefault: true });

    if (!isFocused && !event.defaultPrevented) {
      navigateToTab(routeKey);
    }
  };

  return (
    <Reveal
      order={HOME_ORDER.navigation}
      style={[styles.container, { paddingBottom: insets.bottom + TAB_BAR_MARGIN }]}
    >
      {/* Fades the page out behind the bar. */}
      <Svg
        style={[styles.fade, { height: TAB_BAR_SPACE + insets.bottom + FADE_HEIGHT }]}
        viewBox="0 0 1 1"
        preserveAspectRatio="none"
      >
        <Defs>
          <LinearGradient id={`${gradientId}-fade`} x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0" stopColor={COLORS.background} stopOpacity={0} />
            <Stop offset="0.6" stopColor={COLORS.background} stopOpacity={0.85} />
            <Stop offset="1" stopColor={COLORS.background} />
          </LinearGradient>
        </Defs>
        <Rect width={1} height={1} fill={`url(#${gradientId}-fade)`} />
      </Svg>
      <View style={[styles.bar, { width }]}>
        <Svg width={width} height={TOP + TAB_BAR_HEIGHT} style={styles.glass}>
          <Defs>
            {/* The colors of the button while the lights are off. */}
            <LinearGradient id={`${gradientId}-fill`} x1="0" y1="0" x2="0" y2="1">
              <Stop offset="0" stopColor={COLORS.tileRaised} />
              <Stop offset="0.8" stopColor={COLORS.background} />
            </LinearGradient>
            <LinearGradient id={`${gradientId}-shine`} x1="0" y1="0" x2="0.08" y2="1">
              <Stop offset="0" stopColor={COLORS.text} stopOpacity={0.24} />
              <Stop offset="0.5" stopColor={COLORS.text} stopOpacity={0.05} />
              <Stop offset="1" stopColor={COLORS.text} stopOpacity={0} />
            </LinearGradient>
            <LinearGradient id={`${gradientId}-rim`} x1="0" y1="0" x2="1" y2="1">
              <Stop offset="0" stopColor={COLORS.text} stopOpacity={0.5} />
              <Stop offset="0.5" stopColor={COLORS.text} stopOpacity={0.16} />
              <Stop offset="1" stopColor={COLORS.text} stopOpacity={0.28} />
            </LinearGradient>
          </Defs>
          {/* Nearly solid, so the page behind does not show through the icons. */}
          <Path d={outline} fill={`url(#${gradientId}-fill)`} fillOpacity={0.94} />
          <Path
            d={outline}
            fill={`url(#${gradientId}-shine)`}
            stroke={`url(#${gradientId}-rim)`}
            strokeWidth={1}
          />
        </Svg>
        <View style={styles.tabs} accessibilityRole="tablist">
          {state.routes.map((route, index) => {
            const { title, tabBarLabel, tabBarIcon } = descriptors[route.key].options;
            const isFocused = state.index === index;

            return (
              <Fragment key={route.key}>
                {index === state.routes.length / 2 && <View style={styles.dip} />}
                <TabButton
                  title={title}
                  label={typeof tabBarLabel === 'string' ? tabBarLabel : title}
                  isFocused={isFocused}
                  onPress={() => handlePress(route.key, isFocused)}
                  renderIcon={focused =>
                    tabBarIcon?.({
                      focused,
                      color: focused ? BRAND_ORANGE : COLORS.textMuted,
                      size: 26,
                    })
                  }
                />
              </Fragment>
            );
          })}
        </View>
        <View style={styles.lightsButton}>
          <LightsButton />
        </View>
      </View>
    </Reveal>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    alignItems: 'center',
    pointerEvents: 'box-none',
  },
  fade: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    pointerEvents: 'none',
  },
  bar: {
    paddingTop: TOP,
    pointerEvents: 'box-none',
  },
  glass: {
    position: 'absolute',
    pointerEvents: 'none',
  },
  tabs: {
    flexDirection: 'row',
    height: TAB_BAR_HEIGHT,
    paddingHorizontal: 10,
  },
  dip: {
    width: 84,
  },
  lightsButton: {
    position: 'absolute',
    top: 0,
    alignSelf: 'center',
  },
});

export default TabBar;
