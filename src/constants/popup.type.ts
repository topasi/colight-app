export type PopupType = 'delete' | 'success' | 'info' | 'warning';

export type PopupLook = {
  /** Shades of the illustration, from its lit side to its shadow. */
  light: string;
  base: string;
  deep: string;
  /** Gradient of the main button, from left to right. */
  button: readonly [string, string];
  onButton: string;
};
