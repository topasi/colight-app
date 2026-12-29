export type SavePresetDialogProps = {
  isVisible: boolean;
  onSave: (name: string) => Promise<void>;
  onClose: () => void;
};
