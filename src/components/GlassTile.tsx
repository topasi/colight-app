import { useId } from 'react';
import { StyleSheet } from 'react-native';
import Svg, { Defs, LinearGradient, Rect, Stop } from 'react-native-svg';

import { COLORS } from '@/constants/theme';

import Tile from '@/components/Tile';

import type { TileProps } from '@/components/Tile.type';

/**
 * Tile that looks like a pane of glass, with light falling on it from the top left.
 */
const GlassTile = ({ children, style }: TileProps) => {
  const gradientId = useId();

  return (
    <Tile style={[styles.tile, style]}>
      <Svg style={StyleSheet.absoluteFill} viewBox="0 0 1 1" preserveAspectRatio="none">
        <Defs>
          <LinearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
            <Stop offset="0" stopColor={COLORS.text} stopOpacity={0.14} />
            <Stop offset="0.45" stopColor={COLORS.text} stopOpacity={0.03} />
            <Stop offset="1" stopColor={COLORS.text} stopOpacity={0.05} />
          </LinearGradient>
        </Defs>
        <Rect width={1} height={1} fill={`url(#${gradientId})`} />
      </Svg>
      {children}
    </Tile>
  );
};

const styles = StyleSheet.create({
  tile: {
    overflow: 'hidden',
    borderColor: COLORS.glassBorder,
  },
});

export default GlassTile;
