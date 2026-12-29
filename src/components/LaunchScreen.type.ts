export type LaunchScreenProps = {
  /** Whether the app behind it can be shown. */
  isReady: boolean;
  /** Called when the logo is complete. Loading the app before this would interrupt its drawing. */
  onIntroEnd?: () => void;
  /** Called when the logo has been seen long enough and has faded out. */
  onFinish: () => void;
};
