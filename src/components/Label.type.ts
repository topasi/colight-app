import type { ReactNode } from 'react';
import type { StyleProp, TextStyle } from 'react-native';

export type LabelProps = {
  children: ReactNode;
  color?: string;
  style?: StyleProp<TextStyle>;
};
