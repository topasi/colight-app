import type { LightControl } from '@/hooks/useLight.type';

export type ModePickerProps = Pick<LightControl, 'options' | 'selected' | 'select'> & {
  title: string;
};
