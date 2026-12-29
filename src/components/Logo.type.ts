export type LogoPart = 'letters' | 'beams' | 'sparkle';

export type LogoProps = {
  height: number;
  /** Draws only this part, in its place in the logo. Used to move the parts on their own. */
  part?: LogoPart;
  /** With the part "letters": draws only this one, counted from 0 for the C to 6 for the T. */
  letter?: number;
};
