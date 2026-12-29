import type { GlassLensProps } from '@/components/GlassLens.type';

export type GlassLensLayerProps = Required<
  Pick<GlassLensProps, 'hasRing' | 'hasGlow' | 'hasStrongEdge'>
> & {
  isLit: boolean;
  size: number;
};
