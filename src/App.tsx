import { SafeAreaProvider } from 'react-native-safe-area-context';
import { PaperProvider } from 'react-native-paper';
import { StatusBar } from 'expo-status-bar';

import { APP_THEME } from '@/constants/theme';

import Lighting from '@/pages/Lighting';

/**
 * Root component: theme and safe-area providers around the single lighting screen.
 */
const App = () => {
  return (
    <SafeAreaProvider>
      <PaperProvider theme={APP_THEME}>
        <StatusBar style="light" />
        <Lighting />
      </PaperProvider>
    </SafeAreaProvider>
  );
};

export default App;
