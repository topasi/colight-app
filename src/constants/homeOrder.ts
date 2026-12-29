import { LAMPS } from '@/constants/lights';

const OVERVIEW = 3;
// The overview has two cards.
const TEMPERATURES = OVERVIEW + 2;
const PRESETS = TEMPERATURES + LAMPS.length;

/**
 * Order in which the home screen appears, from top to bottom. Every visible card has its own turn.
 * The bottom navigation appears together with the overview.
 */
export const HOME_ORDER = {
  header: 0,
  greeting: 1,
  connection: 2,
  overview: OVERVIEW,
  temperatures: TEMPERATURES,
  presets: PRESETS,
  navigation: OVERVIEW,
};
