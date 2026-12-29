import { Animated, StyleSheet } from 'react-native';

import { COLORS } from '@/constants/theme';

import type { TileProps } from '@/components/Tile.type';

/**
 * Rounded panel that groups related content.
 */
const Tile = ({ children, style }: TileProps) => {
  return <Animated.View style={[styles.tile, style]}>{children}</Animated.View>;
};

const styles = StyleSheet.create({
  tile: {
    borderRadius: 24,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.tileGlass,
    padding: 16,
  },
});

export default Tile;
