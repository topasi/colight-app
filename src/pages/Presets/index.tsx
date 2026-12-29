import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { Button, IconButton, Text } from 'react-native-paper';

import { BUILT_IN_PRESETS } from '@/constants/presets';

import { useLightingContext } from '@/contexts/LightingContext';

import { describeModes, isAnyLightOn } from '@/helpers/lightingModes';

import SavePresetDialog from '@/pages/Presets/SavePresetDialog';

import InlineMessage from '@/components/InlineMessage';
import Label from '@/components/Label';
import PopupModal from '@/components/PopupModal';
import PresetButton from '@/components/PresetButton';
import Reveal from '@/components/Reveal';
import Screen from '@/components/Screen';
import ScreenHeader from '@/components/ScreenHeader';
import Tile from '@/components/Tile';

import type { Preset } from '@/constants/presets.type';

/**
 * Applies presets, saves the current lights as a new one and removes saved ones.
 */
const Presets = () => {
  const { lightingState, savedPresets, savePreset, deletePreset } = useLightingContext();
  const [isDialogVisible, setIsDialogVisible] = useState(false);
  // Stays set while the popup closes, so its text does not change on the way out.
  const [presetToDelete, setPresetToDelete] = useState<Preset | null>(null);
  const [isDeleteVisible, setIsDeleteVisible] = useState(false);
  const [hasDeleteFailed, setHasDeleteFailed] = useState(false);

  /**
   * Asks before removing a saved preset.
   */
  const handleAskDelete = (preset: Preset) => {
    setPresetToDelete(preset);
    setIsDeleteVisible(true);
  };

  /**
   * Removes the chosen preset and reports a failure.
   */
  const handleDelete = () => {
    if (!presetToDelete) {
      return;
    }

    setHasDeleteFailed(false);
    deletePreset(presetToDelete.id).catch(() => setHasDeleteFailed(true));
  };

  return (
    <Screen>
      <ScreenHeader title="Presets" subtitle="All lights in one tap" />
      <Reveal order={0}>
        <Tile style={styles.current}>
          <Label>Lights now</Label>
          <Text>{describeModes(lightingState)}</Text>
          <Button
            mode="contained"
            icon="content-save-outline"
            disabled={!isAnyLightOn(lightingState)}
            onPress={() => setIsDialogVisible(true)}
          >
            Save as preset
          </Button>
        </Tile>
      </Reveal>
      <Label style={styles.section}>Built in</Label>
      {BUILT_IN_PRESETS.map((preset, index) => (
        <Reveal key={preset.id} order={index + 1}>
          <PresetButton preset={preset} />
        </Reveal>
      ))}
      <Label style={styles.section}>Yours</Label>
      {savedPresets.length === 0 && (
        <Reveal order={BUILT_IN_PRESETS.length + 1}>
          <InlineMessage
            type="info"
            title="No saved presets yet"
            description="Set the lights the way you like them, then save them here."
          />
        </Reveal>
      )}
      {savedPresets.map(preset => (
        <Reveal key={preset.id} order={0} style={styles.saved}>
          <View style={styles.savedButton}>
            <PresetButton preset={preset} />
          </View>
          <IconButton
            icon="trash-can-outline"
            size={24}
            onPress={() => handleAskDelete(preset)}
            accessibilityLabel={`Delete preset ${preset.name}`}
          />
        </Reveal>
      ))}
      {hasDeleteFailed && (
        <Reveal order={0}>
          <InlineMessage
            type="error"
            title="Could not delete the preset"
            description="Try again."
          />
        </Reveal>
      )}
      <SavePresetDialog
        isVisible={isDialogVisible}
        onSave={name => savePreset(name, lightingState)}
        onClose={() => setIsDialogVisible(false)}
      />
      <PopupModal
        type="delete"
        isVisible={isDeleteVisible}
        title="Delete this preset?"
        description={`“${presetToDelete?.name}” will be permanently deleted. This action cannot be undone.`}
        confirmLabel="Yes, delete"
        cancelLabel="No, cancel"
        onConfirm={handleDelete}
        onClose={() => setIsDeleteVisible(false)}
      />
    </Screen>
  );
};

const styles = StyleSheet.create({
  current: {
    gap: 10,
  },
  section: {
    marginTop: 8,
  },
  saved: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  savedButton: {
    flex: 1,
  },
});

export default Presets;
