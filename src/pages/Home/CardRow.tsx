import { ScrollView, StyleSheet } from 'react-native';

import { checkWaitingParts } from '@/helpers/revealQueue';

import type { PropsWithChildren } from 'react';

// Same as the padding at the sides of Screen.
const SCREEN_PADDING = 16;

/**
 * Row of cards that scrolls sideways, up to the edges of the screen.
 */
const CardRow = ({ children }: PropsWithChildren) => {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      onScroll={checkWaitingParts}
      scrollEventThrottle={32}
      style={styles.row}
      contentContainerStyle={styles.content}
    >
      {children}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  row: {
    flexGrow: 0,
    marginHorizontal: -SCREEN_PADDING,
  },
  content: {
    gap: 8,
    paddingHorizontal: SCREEN_PADDING,
  },
});

export default CardRow;
