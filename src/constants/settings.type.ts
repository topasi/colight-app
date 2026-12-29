export type SettingRow = {
  icon: string;
  title: string;
  description: string;
  /** The fixed value the controller uses now. */
  value?: string;
};

export type SettingSection = {
  title: string;
  rows: SettingRow[];
};
