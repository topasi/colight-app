import { Linking, StyleSheet, View } from 'react-native';
import { Button, Text } from 'react-native-paper';
import { useRouter } from 'expo-router';

import { COLORS, FONTS } from '@/constants/theme';

import { useLightingContext } from '@/contexts/LightingContext';

import BluetoothPulse from '@/pages/Connect/BluetoothPulse';
import FoundController from '@/pages/Connect/FoundController';

import Reveal from '@/components/Reveal';
import Screen from '@/components/Screen';
import ScreenHeader from '@/components/ScreenHeader';

import type { ConnectionStatus } from '@/hooks/useLighting.type';
import type { ControllerErrorReason } from '@/services/controller.type';

const CONTENT: Record<ConnectionStatus, { title: string; description: string; button: string }> = {
  demo: {
    title: 'Not connected',
    description: 'Turn on the bike and keep your phone close to it.',
    button: 'Connect',
  },
  searching: {
    title: 'Looking for your CoLight Controller',
    description: 'Turn on the bike and keep your phone close to it.',
    button: 'Searching…',
  },
  connecting: {
    title: '1 controller found',
    description: 'First time? Type your controller’s 6-digit pairing code when the phone asks.',
    button: 'Connecting…',
  },
  connected: {
    title: 'You’re connected',
    description: 'The app now controls the lights on your bike.',
    button: 'Done',
  },
};

// What to show when the rider can solve the problem on the phone.
const PROBLEMS: Record<ControllerErrorReason, { title: string; button: string }> = {
  permissionDenied: { title: 'Permission needed', button: 'Allow Bluetooth' },
  permissionBlocked: { title: 'Permission needed', button: 'Open settings' },
  bluetoothOff: { title: 'Bluetooth is off', button: 'Turn on Bluetooth' },
};

const OTHER_PROBLEM = { title: 'Could not connect', button: 'Try again' };

/**
 * Follows the connection from the Bluetooth permission to the controller, with a way forward when
 * a step fails.
 */
const Connect = () => {
  const router = useRouter();
  const { connectionStatus, connectionError, connectionErrorReason, connect } =
    useLightingContext();
  const { title, description, button } = CONTENT[connectionStatus];

  const isConnected = connectionStatus === 'connected';
  const isIdle = connectionStatus === 'demo';
  const isWaiting = !isIdle && !isConnected;
  const isFound = isConnected || connectionStatus === 'connecting';
  const isBlocked = connectionErrorReason === 'permissionBlocked';
  const reasonProblem = connectionErrorReason ? PROBLEMS[connectionErrorReason] : OTHER_PROBLEM;
  const problem = connectionError ? reasonProblem : null;

  /**
   * Does what the main button says. Asking again starts the connection from the first step.
   */
  const handlePress = () => {
    if (isConnected) {
      router.dismissTo('/');
    } else if (isBlocked) {
      void Linking.openSettings();
    } else {
      void connect();
    }
  };

  return (
    <Screen>
      <ScreenHeader title="Bluetooth" subtitle="Find your controller" />
      <View style={styles.content}>
        <BluetoothPulse isWaiting={isWaiting} isIdle={isIdle} isCompact={isFound} />
        <View accessibilityLiveRegion="polite">
          <Reveal key={problem?.title ?? title} order={0} style={styles.texts}>
            <Text style={styles.title}>{problem?.title ?? title}</Text>
            <Text style={styles.description}>{connectionError ?? description}</Text>
          </Reveal>
        </View>
        {isFound && (
          <Reveal order={1}>
            <FoundController isConnected={isConnected} />
          </Reveal>
        )}
        <View style={styles.actions}>
          <Button
            mode="contained"
            textColor={COLORS.text}
            disabled={isWaiting}
            onPress={handlePress}
            style={styles.button}
            contentStyle={styles.buttonContent}
          >
            {problem?.button ?? button}
          </Button>
          {isBlocked && (
            <Button
              textColor={COLORS.orangeLight}
              onPress={() => void connect()}
              contentStyle={styles.buttonContent}
            >
              Try again
            </Button>
          )}
        </View>
      </View>
    </Screen>
  );
};

const styles = StyleSheet.create({
  content: {
    flex: 1,
    gap: 28,
    paddingTop: 44,
    paddingBottom: 16,
  },
  texts: {
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 24,
  },
  title: {
    fontFamily: FONTS.bold,
    fontSize: 24,
    lineHeight: 30,
    textAlign: 'center',
  },
  description: {
    color: COLORS.textMuted,
    fontSize: 15,
    lineHeight: 21,
    textAlign: 'center',
  },
  actions: {
    marginTop: 'auto',
    alignItems: 'center',
    gap: 4,
  },
  button: {
    width: '70%',
    borderRadius: 26,
  },
  buttonContent: {
    minHeight: 52,
  },
});

export default Connect;
