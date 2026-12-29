export type GlassSurfaceProps = {
  width: number;
  height: number;
  radius: number;
  /** Strength of the light on the glass, from 0 to 1. The edge keeps its light. */
  shine?: number;
};
