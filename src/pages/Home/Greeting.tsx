import { useEffect, useState } from 'react';
import { AppState, StyleSheet } from 'react-native';
import { Text } from 'react-native-paper';

import { COLORS } from '@/constants/theme';

import { getGreeting } from '@/helpers/greeting';

/**
 * One line that greets the rider. Checks the time again when the app is reopened.
 */
const Greeting = () => {
  const [greeting, setGreeting] = useState(() => getGreeting(new Date()));

  useEffect(() => {
    const subscription = AppState.addEventListener('change', state => {
      if (state === 'active') {
        setGreeting(getGreeting(new Date()));
      }
    });

    return () => subscription.remove();
  }, []);

  return <Text style={styles.greeting}>{greeting}, Rider</Text>;
};

const styles = StyleSheet.create({
  greeting: {
    color: COLORS.textMuted,
    fontSize: 15,
    lineHeight: 21,
  },
});

export default Greeting;
