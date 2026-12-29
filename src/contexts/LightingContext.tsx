import { createContext, useContext } from 'react';

import useLighting from '@/hooks/useLighting';
import usePresets from '@/hooks/usePresets';

import type { PropsWithChildren } from 'react';
import type { LightingContextValue } from '@/contexts/LightingContext.type';

const LightingContext = createContext<LightingContextValue | null>(null);

/**
 * Shares one controller connection, lighting state and preset list between all screens.
 */
export const LightingProvider = ({ children }: PropsWithChildren) => {
  const lighting = useLighting();
  const presets = usePresets();

  return (
    <LightingContext.Provider value={{ ...lighting, ...presets }}>
      {children}
    </LightingContext.Provider>
  );
};

/**
 * Reads the shared lighting state.
 */
export const useLightingContext = () => {
  const value = useContext(LightingContext);

  if (!value) {
    throw new Error('useLightingContext needs a LightingProvider above it.');
  }
  return value;
};
