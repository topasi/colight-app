import type { GradientIconProps } from '@/components/GradientIcon.type';

export type LightId = 'halo' | 'beam' | 'flasher';

export type LightInfo = {
  title: string;
  /** Shorter name for the navigation, when the title is too long. */
  tabLabel?: string;
  subtitle: string;
  icon: string;
  /** Filled version, for the open tab. */
  activeIcon: GradientIconProps['source'];
};

export type LampPosition = {
  id: string;
  name: 'Primary' | 'Secondary';
  side: 'Left' | 'Right';
  size: string;
};
