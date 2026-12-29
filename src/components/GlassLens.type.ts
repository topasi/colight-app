import type { ReactNode } from 'react';

export type GlassLensProps = {
  icon?: string;
  /** Shown instead of the icon. */
  children?: ReactNode;
  /** Lights the glass up in orange. */
  isActive: boolean;
  /** Draws a second ring around the glass. */
  hasRing?: boolean;
  /** Draws an orange glow around the glass while it is active. */
  hasGlow?: boolean;
  /** Draws a thicker, pale orange edge, which stays visible on orange glass. */
  hasStrongEdge?: boolean;
  /** Size of the glass and its ring, without the glow around it. */
  diameter?: number;
};
