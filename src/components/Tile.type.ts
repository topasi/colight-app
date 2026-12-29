import type { ComponentProps, ReactNode } from 'react';
import type { Animated } from 'react-native';

export type TileProps = {
  children: ReactNode;
  style?: ComponentProps<typeof Animated.View>['style'];
};
