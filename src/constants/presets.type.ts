import type { LightingModes } from '@/constants/lighting.type';
import type { GradientIconProps } from '@/components/GradientIcon.type';

export type Preset = {
  id: string;
  name: string;
  /** Only built-in presets have their own icon. */
  icon?: GradientIconProps['source'];
  modes: LightingModes;
};
