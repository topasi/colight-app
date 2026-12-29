import { AccessibilityInfo } from 'react-native';

/**
 * Tells whether the phone asks for less motion. Assumes so when it cannot tell.
 */
export const getIsMotionReduced = () => AccessibilityInfo.isReduceMotionEnabled().catch(() => true);
