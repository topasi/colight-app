import type { ModePickerProps } from '@/pages/Light/ModePicker.type';

export type ModeButtonProps = Pick<ModePickerProps, 'title'> & {
  option: ModePickerProps['options'][number];
  isSelected: boolean;
  onSelect: () => void;
};
