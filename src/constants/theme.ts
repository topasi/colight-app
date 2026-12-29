import { MD3DarkTheme } from 'react-native-paper';

import type { MD3Theme } from 'react-native-paper';

// CoLight brand: black, white and orange.
export const BRAND_ORANGE = '#FF5000';

export const APP_THEME: MD3Theme = {
  ...MD3DarkTheme,
  colors: {
    ...MD3DarkTheme.colors,
    primary: BRAND_ORANGE,
    onPrimary: '#000000',
    primaryContainer: BRAND_ORANGE,
    onPrimaryContainer: '#000000',
    secondary: BRAND_ORANGE,
    onSecondary: '#000000',
    secondaryContainer: BRAND_ORANGE,
    onSecondaryContainer: '#000000',
    background: '#000000',
    onBackground: '#FFFFFF',
    surface: '#000000',
    onSurface: '#FFFFFF',
    surfaceVariant: '#161616',
    onSurfaceVariant: '#B3B3B3',
    outline: '#3A3A3A',
    outlineVariant: '#2A2A2A',
    elevation: {
      level0: 'transparent',
      level1: '#0F0F0F',
      level2: '#141414',
      level3: '#181818',
      level4: '#1B1B1B',
      level5: '#1E1E1E',
    },
  },
};
