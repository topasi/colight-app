import { COLORS } from '@/constants/theme';

import type { PopupLook, PopupType } from '@/constants/popup.type';

// Strength of the blur on the app behind an open popup.
export const BACKDROP_BLUR = 14;

export const POPUP_LOOKS: Record<PopupType, PopupLook> = {
  delete: {
    light: '#FF8FA3',
    base: COLORS.error,
    deep: '#B3173D',
    button: ['#C81E45', '#EE3A5C'],
    onButton: COLORS.text,
  },
  success: {
    light: '#8CFFC4',
    base: '#12D977',
    deep: '#00804A',
    button: ['#00C968', '#4DF0A0'],
    onButton: '#00210F',
  },
  info: {
    light: '#B5DCFF',
    base: '#4A9DFF',
    deep: '#1D4FC4',
    button: ['#4A9DFF', '#8CC8FF'],
    onButton: '#04142E',
  },
  warning: {
    light: '#FFE08A',
    base: COLORS.warning,
    deep: '#C96A00',
    button: ['#FFA41C', '#FFCB57'],
    onButton: '#241400',
  },
};
