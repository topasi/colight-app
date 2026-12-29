import { StyleSheet } from 'react-native';

import { LIGHTS_BUTTON_SIZE } from '@/constants/tabBar';

import { useLightingContext } from '@/contexts/LightingContext';

import { isAnyLightOn } from '@/helpers/lightingModes';

import GlassLens from '@/components/GlassLens';
import Touchable from '@/components/Touchable';

/**
 * Round glass button that turns all lights off, and back on as they were. It glows while a light is on.
 */
const LightsButton = () => {
  const { lightingState, toggleAll } = useLightingContext();
  const isOn = isAnyLightOn(lightingState);

  return (
    <Touchable
      accessibilityRole="switch"
      accessibilityLabel="All lights"
      accessibilityState={{ checked: isOn }}
      hitSlop={6}
      onPress={toggleAll}
      style={[styles.button]}
    >
      <GlassLens icon="power" isActive={isOn} hasRing={false} diameter={LIGHTS_BUTTON_SIZE} />
    </Touchable>
  );
};

const styles = StyleSheet.create({
  // The glow of the lens reaches outside the button.
  button: {
    alignItems: 'center',
    justifyContent: 'center',
    width: LIGHTS_BUTTON_SIZE,
    height: LIGHTS_BUTTON_SIZE,
  },
});

export default LightsButton;
