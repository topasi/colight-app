import { StyleSheet, View } from 'react-native';

import { COLORS } from '@/constants/theme';

import ModeButton from '@/pages/Light/ModeButton';

import Label from '@/components/Label';

import type { ModePickerProps } from '@/pages/Light/ModePicker.type';

/**
 * One button per mode. Choosing a mode also turns the light on.
 */
const ModePicker = ({ title, options, selected, select }: ModePickerProps) => {
  return (
    <View style={styles.picker}>
      <View style={styles.modes} accessibilityRole="radiogroup">
        {options.map(option => (
          <ModeButton
            key={option.value}
            title={title}
            option={option}
            isSelected={option === selected}
            onSelect={() => select(option.value)}
          />
        ))}
      </View>
      <Label color={selected ? COLORS.orangeLight : COLORS.textMuted}>
        {selected ? selected.description : 'Off'}
      </Label>
    </View>
  );
};

const styles = StyleSheet.create({
  picker: {
    alignItems: 'center',
    gap: 10,
  },
  modes: {
    flexDirection: 'row',
    gap: 10,
    alignSelf: 'stretch',
  },
});

export default ModePicker;
