import type { ReactNode } from 'react';
import type { StyleProp, ViewStyle } from 'react-native';

export type RevealProps = {
  /** Place in the order in which the screen's parts appear, from 0. */
  order: number;
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
};
