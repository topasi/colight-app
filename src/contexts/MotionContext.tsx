import { createContext, useContext, useEffect, useState } from 'react';
import { AccessibilityInfo } from 'react-native';

import { getIsMotionReduced } from '@/helpers/motion';

import type { PropsWithChildren } from 'react';

// Without a provider, as in tests, everything stands still.
const MotionContext = createContext(true);

/**
 * Tells every animation at once whether the phone asks for less motion. Shows the app as soon as
 * that is known, so no animation has to wait for it.
 */
export const MotionProvider = ({ children }: PropsWithChildren) => {
  const [isReduced, setIsReduced] = useState<boolean | null>(null);

  useEffect(() => {
    let isMounted = true;
    const subscription = AccessibilityInfo.addEventListener('reduceMotionChanged', setIsReduced);

    void getIsMotionReduced().then(isInitiallyReduced => {
      if (isMounted) {
        setIsReduced(isInitiallyReduced);
      }
    });

    return () => {
      isMounted = false;
      subscription.remove();
    };
  }, []);

  return isReduced === null ? null : <MotionContext value={isReduced}>{children}</MotionContext>;
};

/**
 * Whether to change at once instead of moving.
 */
export const useIsMotionReduced = () => useContext(MotionContext);
