export type BluetoothPulseProps = {
  /** Moves while the phone or the controller is still busy. */
  isWaiting: boolean;
  /** Grey instead of orange, when nothing is running. */
  isIdle: boolean;
  /** Smaller, to leave room for the found controller. */
  isCompact: boolean;
};
