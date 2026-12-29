import colightLogo from '@/assets/images/colight-logo.png';

import { Image, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  Appbar,
  Avatar,
  Button,
  Card,
  Chip,
  SegmentedButtons,
  Text,
  useTheme,
} from 'react-native-paper';

import {
  BEAM_OPTIONS,
  BRIGHTNESS_OPTIONS,
  FLASHER_OPTIONS,
  HALO_OPTIONS,
} from '@/constants/lighting';

import useLighting from '@/hooks/useLighting';

import ModeCard from '@/pages/Lighting/ModeCard';

/**
 * The single control screen: halo, main beam, flasher and brightness.
 * Not connected to the controller yet (demo mode).
 */
const Lighting = () => {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const { lightingState, setHalo, setBeam, setFlasher, setBrightness, turnAllOff } = useLighting();

  /**
   * Applies a brightness level picked in the segmented control.
   */
  const handleBrightnessChange = (level: string) => {
    const option = BRIGHTNESS_OPTIONS.find(item => item.value === level);

    if (option) {
      setBrightness(option.value);
    }
  };

  const isAnythingOn =
    lightingState.halo !== 'off' || lightingState.beam !== 'off' || lightingState.flasher !== 'off';

  return (
    <View style={[styles.screen, { backgroundColor: theme.colors.background }]}>
      <Appbar.Header style={styles.header}>
        <Appbar.Content
          title={
            <Image
              source={colightLogo}
              style={styles.logo}
              resizeMode="contain"
              accessibilityRole="image"
              accessibilityLabel="CoLight"
            />
          }
        />
      </Appbar.Header>
      <ScrollView contentContainerStyle={[styles.content, { paddingBottom: insets.bottom + 24 }]}>
        <Chip mode="outlined" icon="bluetooth-off" style={styles.connection} compact>
          Not connected · demo mode
        </Chip>

        <ModeCard
          title="Halo"
          description="Ring light on all four lamps"
          icon="circle-double"
          value={lightingState.halo}
          options={HALO_OPTIONS}
          onChange={setHalo}
        />
        <ModeCard
          title="Main beam"
          description="Low, or low and high together"
          icon="car-light-dimmed"
          value={lightingState.beam}
          options={BEAM_OPTIONS}
          onChange={setBeam}
        />
        <ModeCard
          title="Flasher"
          description="Bursts on the main beams"
          icon="alarm-light-outline"
          value={lightingState.flasher}
          options={FLASHER_OPTIONS}
          onChange={setFlasher}
        />

        <Card mode="contained" style={styles.card}>
          <Card.Title
            title="Brightness"
            subtitle="Resets to 100% at every ignition"
            left={({ size }) => <Avatar.Icon icon="brightness-6" size={size} />}
          />
          <Card.Content>
            <SegmentedButtons
              value={lightingState.brightness}
              onValueChange={handleBrightnessChange}
              buttons={BRIGHTNESS_OPTIONS.map(option => ({
                value: option.value,
                label: option.label,
                accessibilityLabel: `Brightness ${option.label}`,
              }))}
            />
          </Card.Content>
        </Card>

        <Button
          mode="contained-tonal"
          icon="power"
          onPress={turnAllOff}
          accessibilityLabel="All off"
          disabled={!isAnythingOn}
        >
          All off
        </Button>
        <Text variant="bodySmall" style={styles.footnote}>
          Turn signals and the passing light always take priority on the bike.
        </Text>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  header: {
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#2A2A2A',
  },
  logo: {
    width: 110,
    height: 52,
  },
  content: {
    padding: 16,
    width: '100%',
    maxWidth: 600,
    alignSelf: 'center',
  },
  connection: {
    alignSelf: 'flex-start',
    marginBottom: 16,
  },
  card: {
    marginBottom: 16,
  },
  footnote: {
    marginTop: 12,
    opacity: 0.7,
    textAlign: 'center',
  },
});

export default Lighting;
