import { StyleSheet } from 'react-native';
import { Text } from 'react-native-paper';

import { LAMPS } from '@/constants/lights';
import { FONTS } from '@/constants/theme';

import CardRow from '@/pages/Home/CardRow';
import LampTemperatureCard from '@/pages/Home/LampTemperatureCard';

import Reveal from '@/components/Reveal';
import SoonBadge from '@/components/SoonBadge';

import type { LampTemperaturesProps } from '@/pages/Home/LampTemperatures.type';

/**
 * One temperature card per lamp. They stay at 0: the controller has no temperature sensors yet.
 */
const LampTemperatures = ({ order }: LampTemperaturesProps) => {
  return (
    <>
      <Reveal order={order} style={styles.header}>
        <Text style={styles.title} accessibilityRole="header">
          Lamp temperature
        </Text>
        <SoonBadge />
      </Reveal>
      <CardRow>
        {LAMPS.map((lamp, index) => (
          <Reveal key={lamp.id} order={order + index}>
            <LampTemperatureCard lamp={lamp} celsius={null} />
          </Reveal>
        ))}
      </CardRow>
    </>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  title: {
    fontFamily: FONTS.bold,
    fontSize: 18,
  },
});

export default LampTemperatures;
