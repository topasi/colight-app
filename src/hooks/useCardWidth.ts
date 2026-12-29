import { useWindowDimensions } from 'react-native';

const CARDS_IN_VIEW = 3;
// The screen's padding on both sides and the gaps between the cards in view.
const SPACING = 2 * 16 + 2 * 8;
const MAX_SCREEN_WIDTH = 480;

/**
 * Width of a card in a CardRow, so that three cards fit on the screen.
 */
export const useCardWidth = () => {
  const { width } = useWindowDimensions();

  return (Math.min(width, MAX_SCREEN_WIDTH) - SPACING) / CARDS_IN_VIEW;
};
