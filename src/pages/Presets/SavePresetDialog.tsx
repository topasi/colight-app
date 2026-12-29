import { useState } from 'react';
import { StyleSheet } from 'react-native';
import { Button, Dialog, Portal, TextInput } from 'react-native-paper';

import { PRESET_NAME_MAX_LENGTH } from '@/constants/presets';

import InlineMessage from '@/components/InlineMessage';

import type { SavePresetDialogProps } from '@/pages/Presets/SavePresetDialog.type';

/**
 * Asks for a name before saving the current lights as a preset.
 */
const SavePresetDialog = ({ isVisible, onSave, onClose }: SavePresetDialogProps) => {
  const [name, setName] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [hasFailed, setHasFailed] = useState(false);
  const trimmedName = name.trim();

  /**
   * Clears the form and closes it.
   */
  const handleClose = () => {
    setName('');
    setHasFailed(false);
    onClose();
  };

  /**
   * Saves, and keeps the dialog open when that fails.
   */
  const handleSave = async () => {
    setIsSaving(true);
    setHasFailed(false);

    try {
      await onSave(trimmedName);
      handleClose();
    } catch {
      setHasFailed(true);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <Portal>
      <Dialog visible={isVisible} onDismiss={handleClose}>
        <Dialog.Title>Save preset</Dialog.Title>
        <Dialog.Content style={styles.content}>
          <TextInput
            mode="outlined"
            label="Name"
            accessibilityLabel="Preset name"
            value={name}
            onChangeText={setName}
            maxLength={PRESET_NAME_MAX_LENGTH}
            autoFocus
          />
          {hasFailed && (
            <InlineMessage
              type="error"
              title="Could not save the preset"
              description="Try again."
            />
          )}
        </Dialog.Content>
        <Dialog.Actions>
          <Button onPress={handleClose}>Cancel</Button>
          <Button onPress={handleSave} loading={isSaving} disabled={!trimmedName || isSaving}>
            Save
          </Button>
        </Dialog.Actions>
      </Dialog>
    </Portal>
  );
};

const styles = StyleSheet.create({
  content: {
    gap: 12,
  },
});

export default SavePresetDialog;
