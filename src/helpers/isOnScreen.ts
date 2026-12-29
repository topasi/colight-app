import { Dimensions } from 'react-native';

import type { HostInstance } from 'react-native';

// How much of a part has to show above the bottom of the page.
const MIN_VISIBLE = 24;

/**
 * Finds out whether a part can be seen. The bottom space is the area covered by the navigation.
 */
export const getIsOnScreen = (
  view: HostInstance,
  bottomSpace: number,
  onResult: (isOnScreen: boolean) => void,
) =>
  view.measureInWindow((x, y, width, height) => {
    const screen = Dimensions.get('window');
    const isInHeight = y + height > 0 && y + MIN_VISIBLE < screen.height - bottomSpace;

    onResult(height > 0 && isInHeight && x + width > 0 && x < screen.width);
  });
