import { configureFonts, MD3DarkTheme } from 'react-native-paper';

import type { MD3Theme } from 'react-native-paper';

// CoLight's brand orange, on a dark navy theme.
export const BRAND_ORANGE = '#FF5000';

export const COLORS = {
  background: '#090F1D',
  tile: '#0C1322',
  // See-through, so the screen's background glow shows behind it.
  tileGlass: 'rgba(18, 27, 50, 0.6)',
  // Dark gradient of the Connect button.
  nightBlack: '#010204',
  nightNavy: '#060B1E',
  nightViolet: '#140A3A',
  tileRaised: '#1A2440',
  tileActive: '#241B26',
  border: '#1F2A45',
  glassBorder: 'rgba(255, 255, 255, 0.16)',
  glassButton: 'rgba(255, 255, 255, 0.1)',
  // Dims the app behind a popup.
  backdrop: 'rgba(4, 8, 18, 0.6)',
  text: '#FFFFFF',
  textMuted: '#9CA6BD',
  textDim: '#5F6B88',
  gaugeTrack: '#3C4866',
  onOrange: '#1A0800',
  // Dark enough for small white text.
  orangeDeep: '#D24000',
  orangeDark: '#A32E00',
  orangeLight: '#FF9A4D',
  orangePale: '#FFBE8F',
  orangeGlow: '#FFEBDC',
  haloWhite: '#EAF2FF',
  haloAmber: '#FF9A1F',
  glowViolet: '#3A1FD1',
  glowBlue: '#1D4ED8',
  glowWhite: '#C9D4FF',
  success: '#00E676',
  error: '#FF4D6A',
  warning: '#FFB020',
  info: '#5AB0FF',
} as const;

// Loaded in src/app/_layout.tsx.
export const FONTS = {
  regular: 'Oxanium_500Medium',
  bold: 'Oxanium_700Bold',
  mono: 'JetBrainsMono_500Medium',
} as const;

export const APP_THEME: MD3Theme = {
  ...MD3DarkTheme,
  fonts: configureFonts({ config: { fontFamily: FONTS.regular } }),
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
    error: COLORS.error,
    background: COLORS.background,
    onBackground: '#FFFFFF',
    surface: COLORS.background,
    onSurface: '#FFFFFF',
    surfaceVariant: COLORS.tile,
    onSurfaceVariant: COLORS.textMuted,
    outline: COLORS.gaugeTrack,
    outlineVariant: COLORS.border,
    elevation: {
      level0: 'transparent',
      level1: '#0A111F',
      level2: '#0B1220',
      level3: COLORS.tile,
      level4: '#10182B',
      level5: '#131C32',
    },
  },
};
