import type { UseLightingResult } from '@/hooks/useLighting.type';
import type { UsePresetsResult } from '@/hooks/usePresets.type';

export type LightingContextValue = UseLightingResult & UsePresetsResult;
