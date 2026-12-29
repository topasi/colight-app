import { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { useIsFocused } from 'expo-router';

import { getIsMotionReduced } from '@/helpers/motion';

import Label from '@/components/Label';
import LampImage from '@/components/LampImage';

import type { FlasherLampsProps } from '@/pages/Light/FlasherLamps.type';

// Much slower than the real flasher, so the screen is safe to look at.
const STEP_MS = 700;

/**
 * Left and right lamp showing the flasher pattern. Stays still when the phone asks for less motion.
 */
const FlasherLamps = ({ mode }: FlasherLampsProps) => {
  // Tabs stay mounted in the background, where the pattern should not keep running.
  const isFocused = useIsFocused();
  const [isFirstHalf, setIsFirstHalf] = useState(true);

  useEffect(() => {
    let timer: ReturnType<typeof setInterval> | undefined;
    let isMounted = true;

    if (mode && isFocused) {
      void getIsMotionReduced().then(isReduced => {
        if (isMounted && !isReduced) {
          timer = setInterval(() => setIsFirstHalf(current => !current), STEP_MS);
        }
      });
    }

    return () => {
      isMounted = false;
      clearInterval(timer);
      setIsFirstHalf(true);
    };
  }, [mode, isFocused]);

  const isLeftLit = Boolean(mode) && isFirstHalf;
  const isRightLit = mode === 'simultaneous' ? isFirstHalf : Boolean(mode) && !isFirstHalf;

  return (
    <View style={styles.lamps}>
      <View style={styles.lamp}>
        <LampImage look={isLeftLit ? 'beam' : 'off'} width={92} />
        <Label>Left</Label>
      </View>
      <View style={[styles.lamp, styles.rightLamp]}>
        <LampImage look={isRightLit ? 'beam' : 'off'} width={92} />
        <Label>Right</Label>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  lamps: {
    flex: 1,
    justifyContent: 'center',
    gap: 12,
  },
  lamp: {
    alignSelf: 'flex-start',
    alignItems: 'center',
    gap: 4,
    marginLeft: 8,
  },
  rightLamp: {
    alignSelf: 'flex-end',
    marginRight: 4,
  },
});

export default FlasherLamps;
