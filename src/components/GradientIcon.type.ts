import type MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';

export type GradientIconProps = {
  source: keyof typeof MaterialCommunityIcons.glyphMap;
  size: number;
  /** Clear white glass, for on an orange background. */
  isWhite?: boolean;
};
