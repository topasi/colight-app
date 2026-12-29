import { useCallback, useState } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { PaperProvider } from 'react-native-paper';
import { JetBrainsMono_500Medium } from '@expo-google-fonts/jetbrains-mono/500Medium';
import { Oxanium_500Medium } from '@expo-google-fonts/oxanium/500Medium';
import { Oxanium_700Bold } from '@expo-google-fonts/oxanium/700Bold';
import { useFonts } from 'expo-font';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

import { APP_THEME, COLORS } from '@/constants/theme';

import { BackdropProvider } from '@/contexts/BackdropContext';
import { LightingProvider } from '@/contexts/LightingContext';
import { MotionProvider } from '@/contexts/MotionContext';

import LaunchScreen from '@/components/LaunchScreen';

/**
 * Root layout: theme, safe area and the shared lighting state around every screen. The logo
 * covers them while they load.
 */
const RootLayout = () => {
  const [isLaunching, setIsLaunching] = useState(true);
  const [isIntroDone, setIsIntroDone] = useState(false);
  const [areFontsLoaded, fontError] = useFonts({
    ...MaterialCommunityIcons.font,
    JetBrainsMono_500Medium,
    Oxanium_500Medium,
    Oxanium_700Bold,
  });

  // Without the fonts the app still works in the system font.
  const isReady = areFontsLoaded || fontError !== null;

  const handleIntroEnd = useCallback(() => setIsIntroDone(true), []);
  const handleLaunched = useCallback(() => setIsLaunching(false), []);

  return (
    <SafeAreaProvider>
      <PaperProvider theme={APP_THEME}>
        <StatusBar style="light" />
        <MotionProvider>
          {isReady && isIntroDone && (
            <LightingProvider>
              <BackdropProvider>
                <Stack
                  screenOptions={{
                    headerShown: false,
                    contentStyle: { backgroundColor: COLORS.background },
                  }}
                />
              </BackdropProvider>
            </LightingProvider>
          )}
          {isLaunching && (
            <LaunchScreen
              isReady={isReady && isIntroDone}
              onIntroEnd={handleIntroEnd}
              onFinish={handleLaunched}
            />
          )}
        </MotionProvider>
      </PaperProvider>
    </SafeAreaProvider>
  );
};

export default RootLayout;
