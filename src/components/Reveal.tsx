import { useContext, useEffect, useRef, useState } from 'react';
import { Animated, Easing, useAnimatedValue } from 'react-native';

import { REVEAL_MS } from '@/constants/motion';

import { useIsMotionReduced } from '@/contexts/MotionContext';
import { CoveredSpaceContext, RevealContext } from '@/contexts/RevealContext';

import { getIsOnScreen } from '@/helpers/isOnScreen';
import { checkWaitingParts, requestTurn, waitForScroll } from '@/helpers/revealQueue';

import type { HostInstance } from 'react-native';
import type { RevealProps } from '@/components/Reveal.type';

/**
 * Fades and slides its content in once it is on screen, after the parts before it. Shows it at once
 * when the phone asks for less motion.
 */
const Reveal = ({ order, children, style }: RevealProps) => {
  const isReduced = useIsMotionReduced();
  const coveredSpace = useContext(CoveredSpaceContext);
  const view = useRef<HostInstance>(null);
  const progress = useAnimatedValue(isReduced ? 1 : 0);
  const [delay, setDelay] = useState<number | 'waiting'>('waiting');
  const isWaiting = delay === 'waiting' && !isReduced;

  useEffect(() => {
    if (!isWaiting) {
      return undefined;
    }
    let cancelTurn: (() => void) | undefined;
    let isMounted = true;

    const stopWaiting = waitForScroll(() => {
      if (view.current) {
        getIsOnScreen(view.current, coveredSpace, isOnScreen => {
          if (isMounted && isOnScreen && !cancelTurn) {
            cancelTurn = requestTurn(order, setDelay);
          }
        });
      }
    });

    checkWaitingParts();
    return () => {
      isMounted = false;
      stopWaiting();
      cancelTurn?.();
    };
  }, [isWaiting, order, coveredSpace]);

  useEffect(() => {
    if (isWaiting) {
      return undefined;
    }
    const animation = Animated.timing(progress, {
      toValue: 1,
      delay: isReduced || delay === 'waiting' ? 0 : delay,
      duration: isReduced ? 0 : REVEAL_MS,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    });

    animation.start();
    return () => animation.stop();
  }, [progress, isWaiting, delay, isReduced]);

  const translateY = progress.interpolate({ inputRange: [0, 1], outputRange: [28, 0] });
  const scale = progress.interpolate({ inputRange: [0, 1], outputRange: [0.96, 1] });

  return (
    <RevealContext value={delay}>
      <Animated.View
        ref={view}
        // Another part changed size, which can bring this one on screen.
        onLayout={checkWaitingParts}
        style={[style, { opacity: progress, transform: [{ translateY }, { scale }] }]}
      >
        {children}
      </Animated.View>
    </RevealContext>
  );
};

export default Reveal;
