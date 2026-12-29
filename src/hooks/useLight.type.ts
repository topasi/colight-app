import type { ModeOption } from '@/constants/lighting.type';

export type LightControl = {
  options: ModeOption<string>[];
  /** The chosen option, or undefined while the light is off. */
  selected: ModeOption<string> | undefined;
  isOn: boolean;
  select: (value: string) => void;
  toggle: () => void;
};
