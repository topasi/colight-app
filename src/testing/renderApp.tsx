import { SafeAreaProvider } from 'react-native-safe-area-context';
import { PaperProvider } from 'react-native-paper';
import { render } from '@testing-library/react-native';

import { APP_THEME } from '@/constants/theme';

import { LightingProvider } from '@/contexts/LightingContext';

import type { ReactElement } from 'react';

const METRICS = {
  frame: { x: 0, y: 0, width: 390, height: 844 },
  insets: { top: 0, left: 0, right: 0, bottom: 0 },
};

/**
 * Renders screens for tests inside the providers of the root layout.
 */
export const renderApp = (screens: ReactElement) =>
  render(
    <SafeAreaProvider initialMetrics={METRICS}>
      <PaperProvider theme={APP_THEME}>
        <LightingProvider>{screens}</LightingProvider>
      </PaperProvider>
    </SafeAreaProvider>,
  );
