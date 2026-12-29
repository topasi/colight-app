export type ControllerBoardProps = {
  width: number;
};

/** Colors of the sides that can be seen: the top, the front left and the front right. */
export type BlockColors = {
  top: string;
  left: string;
  right: string;
};

export type BlockProps = {
  /** Position on the board. X runs to the front right, y to the front left and z up. */
  x: number;
  y: number;
  z?: number;
  length: number;
  depth: number;
  height: number;
  colors: BlockColors;
};
