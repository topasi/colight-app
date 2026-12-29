// Mirrors the firmware's modes (colight lib/LightingCore/src/Types.h).

export type HaloMode = 'off' | 'white' | 'amber';

export type BeamMode = 'off' | 'low' | 'combined';

export type FlasherMode = 'off' | 'alternating' | 'simultaneous';

export type BrightnessLevel = '40' | '70' | '100';

export type LightingState = {
  halo: HaloMode;
  beam: BeamMode;
  flasher: FlasherMode;
  brightness: BrightnessLevel;
};

export type ModeOption<TValue extends string> = {
  value: TValue;
  label: string;
};
