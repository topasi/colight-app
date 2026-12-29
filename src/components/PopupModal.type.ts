import type { PopupType } from '@/constants/popup.type';

export type PopupModalProps = {
  type: PopupType;
  isVisible: boolean;
  title: string;
  description?: string;
  confirmLabel: string;
  /** Leave out for a popup with a single button. */
  cancelLabel?: string;
  /** Runs after the popup asks to close, when the main button is pressed. */
  onConfirm?: () => void;
  /** Runs whichever way the popup closes: a button, the back gesture or a tap outside. */
  onClose: () => void;
};

export type PopupCardProps = Omit<PopupModalProps, 'isVisible'>;
