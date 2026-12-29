import { StyleSheet, View } from 'react-native';
import { Avatar, Card, SegmentedButtons, Switch, Text } from 'react-native-paper';

import type { ModeCardProps } from '@/pages/Lighting/ModeCard.type';

/**
 * One lamp function: an on/off switch plus the mode choices, which are only
 * active while the switch is on. Switching on selects the first option.
 */
const ModeCard = <TMode extends string>({
  title,
  description,
  icon,
  value,
  options,
  onChange,
}: ModeCardProps<TMode>) => {
  const isOn = value !== 'off';

  /**
   * Turns the function on at its first mode, or off.
   */
  const handleToggle = (shouldTurnOn: boolean) => {
    onChange(shouldTurnOn ? options[0].value : 'off');
  };

  /**
   * Selects a mode while the function is on.
   */
  const handleSelect = (selected: string) => {
    const option = options.find(item => item.value === selected);

    if (option) {
      onChange(option.value);
    }
  };

  return (
    <Card mode="contained" style={styles.card}>
      <Card.Title
        title={title}
        subtitle={description}
        left={({ size }) => <Avatar.Icon icon={icon} size={size} />}
        right={() => (
          <Switch
            value={isOn}
            onValueChange={handleToggle}
            style={styles.switch}
            accessibilityLabel={`${title} switch`}
          />
        )}
      />
      <Card.Content>
        <View style={isOn ? undefined : styles.dimmed}>
          <SegmentedButtons
            value={isOn ? value : ''}
            onValueChange={handleSelect}
            buttons={options.map(option => ({
              value: option.value,
              label: option.label,
              disabled: !isOn,
              accessibilityLabel: `${title} ${option.label}`,
            }))}
          />
        </View>
        {!isOn && (
          <Text variant="bodySmall" style={styles.hint}>
            Off
          </Text>
        )}
      </Card.Content>
    </Card>
  );
};

const styles = StyleSheet.create({
  card: {
    marginBottom: 12,
  },
  switch: {
    marginRight: 16,
  },
  dimmed: {
    opacity: 0.5,
  },
  hint: {
    marginTop: 8,
    opacity: 0.7,
  },
});

export default ModeCard;
