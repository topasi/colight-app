import { Animated, StyleSheet } from 'react-native';

import { useTransition } from '@/hooks/useTransition';

import TabHighlight from '@/components/TabHighlight';
import TabLabel from '@/components/TabLabel';
import Touchable from '@/components/Touchable';

import type { TabButtonProps } from '@/components/TabButton.type';

/**
 * One tab of the navigation. When it opens, its icon lights up and moves up for its name.
 */
const TabButton = ({ title, label, isFocused, renderIcon, onPress }: TabButtonProps) => {
  const progress = useTransition(isFocused);
  const closedOpacity = progress.interpolate({ inputRange: [0, 1], outputRange: [1, 0] });
  const iconScale = progress.interpolate({ inputRange: [0, 1], outputRange: [0.8, 1] });
  const iconY = progress.interpolate({ inputRange: [0, 1], outputRange: [0, -5] });
  const labelY = progress.interpolate({ inputRange: [0, 1], outputRange: [6, 0] });

  return (
    <Touchable
      accessibilityRole="tab"
      accessibilityLabel={title}
      accessibilityState={{ selected: isFocused }}
      onPress={onPress}
      style={styles.tab}
      pressedScale={0.88}
    >
      <Animated.View style={[styles.highlight, { opacity: progress }]}>
        <TabHighlight />
      </Animated.View>
      <Animated.View style={{ opacity: closedOpacity }}>{renderIcon(false)}</Animated.View>
      <Animated.View
        style={[
          styles.openIcon,
          { opacity: progress, transform: [{ translateY: iconY }, { scale: iconScale }] },
        ]}
      >
        {renderIcon(true)}
      </Animated.View>
      <Animated.View
        style={[styles.label, { opacity: progress, transform: [{ translateY: labelY }] }]}
      >
        <TabLabel text={label} />
      </Animated.View>
    </Touchable>
  );
};

const styles = StyleSheet.create({
  tab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingBottom: 9,
  },
  highlight: {
    ...StyleSheet.absoluteFill,
    pointerEvents: 'none',
  },
  openIcon: {
    ...StyleSheet.absoluteFill,
    alignItems: 'center',
    justifyContent: 'center',
    paddingBottom: 9,
  },
  label: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 12,
    alignItems: 'center',
    pointerEvents: 'none',
  },
});

export default TabButton;
