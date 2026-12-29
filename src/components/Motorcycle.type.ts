export type MotorcycleView = 'side' | 'top';

export type MotorcycleProps = {
  /** From the side with the front on the right, or from above with the front pointing up. */
  view: MotorcycleView;
  width: number;
};
