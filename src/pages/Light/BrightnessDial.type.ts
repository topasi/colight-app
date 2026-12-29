export type BrightnessDialProps = {
  /** Percent. */
  value: number;
  isLit: boolean;
  /** Leave out while the lamps cannot be dimmed: the dial then only shows the value. */
  onChange?: (value: number) => void;
};
