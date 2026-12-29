import { useEffect } from 'react';
import { AppState } from 'react-native';

import { FIRST_RECONNECT_MS, RECONNECT_PAUSE_MS } from '@/constants/bluetooth';

/**
 * Tries to reconnect again and again while enabled and the app is open. Starts over at once when
 * the rider comes back to the app.
 */
export const useAutoReconnect = (isEnabled: boolean, reconnect: () => Promise<void>) => {
  useEffect(() => {
    if (!isEnabled) {
      return undefined;
    }
    let isStopped = false;
    let timer: ReturnType<typeof setTimeout> | undefined;

    /**
     * Plans the next try, in place of one already planned.
     */
    const plan = (delayMs: number) => {
      clearTimeout(timer);
      timer = setTimeout(async () => {
        await reconnect();

        // Saves the battery while the app is not on the screen.
        if (!isStopped && AppState.currentState !== 'background') {
          plan(RECONNECT_PAUSE_MS);
        }
      }, delayMs);
    };

    const subscription = AppState.addEventListener('change', state => {
      if (state === 'active') {
        plan(FIRST_RECONNECT_MS);
      } else if (state === 'background') {
        clearTimeout(timer);
      }
    });

    if (AppState.currentState !== 'background') {
      plan(FIRST_RECONNECT_MS);
    }
    return () => {
      isStopped = true;
      clearTimeout(timer);
      subscription.remove();
    };
  }, [isEnabled, reconnect]);
};
