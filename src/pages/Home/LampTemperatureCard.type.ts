import type { LampPosition } from '@/constants/lights.type';

export type LampTemperatureCardProps = {
  lamp: LampPosition;
  /** Degrees Celsius, or null while there is no reading. */
  celsius: number | null;
};
