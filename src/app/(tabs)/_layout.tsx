import { StyleSheet, View } from 'react-native';
import { Icon } from 'react-native-paper';
import { Tabs } from 'expo-router';

import { LIGHT_IDS, LIGHTS } from '@/constants/lights';
import { COLORS } from '@/constants/theme';

import { useIsMotionReduced } from '@/contexts/MotionContext';

import GradientIcon from '@/components/GradientIcon';
import ScreenBackground from '@/components/ScreenBackground';
import TabBar from '@/components/TabBar';

const TABS = [
  {
    name: 'index',
    title: 'Home',
    tabLabel: 'Home',
    icon: 'home-variant-outline',
    activeIcon: 'home-variant' as const,
  },
  ...LIGHT_IDS.map(id => ({ name: id, ...LIGHTS[id] })),
];

/**
 * Bottom navigation: the home screen and one tab per light, over one shared background.
 */
const TabsLayout = () => {
  const isMotionReduced = useIsMotionReduced();

  return (
    <View style={styles.layout}>
      <ScreenBackground />
      <Tabs
        tabBar={props => <TabBar {...props} />}
        screenOptions={{
          animation: isMotionReduced ? 'fade' : 'shift',
          headerShown: false,
          sceneStyle: styles.scene,
        }}
      >
        {TABS.map(({ name, title, tabLabel, icon, activeIcon }) => (
          <Tabs.Screen
            key={name}
            name={name}
            options={{
              title,
              tabBarLabel: tabLabel ?? title,
              tabBarIcon: ({ focused, color, size }) =>
                focused ? (
                  <GradientIcon source={activeIcon} size={size} />
                ) : (
                  <Icon source={icon} size={size} color={color as string} />
                ),
            }}
          />
        ))}
      </Tabs>
    </View>
  );
};

const styles = StyleSheet.create({
  layout: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scene: {
    backgroundColor: 'transparent',
  },
});

export default TabsLayout;
