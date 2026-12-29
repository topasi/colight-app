import { createContext } from 'react';

/**
 * Milliseconds until the surrounding Reveal appears, 'waiting' while it is not on screen yet, or
 * null outside one.
 */
export const RevealContext = createContext<number | 'waiting' | null>(null);

/**
 * Height at the bottom of the page that the navigation covers.
 */
export const CoveredSpaceContext = createContext(0);
