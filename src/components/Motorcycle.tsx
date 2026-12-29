import motorcycleSide from '@/assets/images/motorcycle-side.webp';
import motorcycleTop from '@/assets/images/motorcycle-top.webp';

import { Image } from 'react-native';

import type { MotorcycleProps, MotorcycleView } from '@/components/Motorcycle.type';

const VIEWS: Record<MotorcycleView, { source: number; aspectRatio: number }> = {
  side: { source: motorcycleSide, aspectRatio: 1200 / 720 },
  top: { source: motorcycleTop, aspectRatio: 520 / 1200 },
};

/**
 * Picture of a motorcycle from the side or from above. Rendered from design/blender/bike.py.
 */
const Motorcycle = ({ view, width }: MotorcycleProps) => {
  const { source, aspectRatio } = VIEWS[view];

  return (
    <Image
      source={source}
      style={{ width, height: width / aspectRatio }}
      resizeMode="contain"
      accessible
      accessibilityRole="image"
      accessibilityLabel="Motorcycle"
    />
  );
};

export default Motorcycle;
