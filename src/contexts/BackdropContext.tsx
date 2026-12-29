import { createContext, useContext, useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { BACKDROP_BLUR } from '@/constants/popup';

import type { PropsWithChildren } from 'react';

// Without a provider, as in tests, nothing is blurred.
const BackdropContext = createContext<(isBlurred: boolean) => void>(() => undefined);

/**
 * Blurs the app while a popup is open above it. Works on Android 12 and newer. Other phones only
 * show the dark layer of the popup.
 */
export const BackdropProvider = ({ children }: PropsWithChildren) => {
  const [isBlurred, setIsBlurred] = useState(false);

  return (
    <BackdropContext value={setIsBlurred}>
      <View collapsable={false} style={[styles.app, isBlurred && styles.blurred]}>
        {children}
      </View>
    </BackdropContext>
  );
};

/**
 * Keeps the app blurred while active.
 */
export const useBackdropBlur = (isActive: boolean) => {
  const setIsBlurred = useContext(BackdropContext);

  useEffect(() => {
    if (!isActive) {
      return;
    }

    setIsBlurred(true);
    return () => setIsBlurred(false);
  }, [isActive, setIsBlurred]);
};

const styles = StyleSheet.create({
  app: {
    flex: 1,
  },
  blurred: {
    filter: [{ blur: BACKDROP_BLUR }],
  },
});
