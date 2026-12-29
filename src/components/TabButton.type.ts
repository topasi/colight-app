import type { ReactNode } from 'react';

export type TabButtonProps = {
  title?: string;
  /** Name shown below the icon while the tab is open. */
  label?: string;
  isFocused: boolean;
  /** Draws the icon of the tab, open or closed. */
  renderIcon: (isFocused: boolean) => ReactNode;
  onPress: () => void;
};
