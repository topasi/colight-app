import type { ReactNode } from 'react';

export type ScreenHeaderProps = {
  title: string;
  subtitle: string;
  /** Replaces the back button, for screens that are a tab. */
  left?: ReactNode;
  right?: ReactNode;
};
