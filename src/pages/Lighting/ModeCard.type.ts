import type { ModeOption } from '@/constants/lighting.type';

export type ModeCardProps<TMode extends string> = {
  title: string;
  description: string;
  icon: string;
  value: TMode | 'off';
  options: ModeOption<TMode>[];
  onChange: (value: TMode | 'off') => void;
};
