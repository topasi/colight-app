// Mirrors the firmware's modes (colight-controller/lib/LightingCore/src/Types.h).

export type HaloMode = 'off' | 'white' | 'amber';

export type BeamMode = 'off' | 'low' | 'combined';

export type FlasherMode = 'off' | 'alternating' | 'simultaneous';

export type LightingState = {
  halo: HaloMode;
  beam: BeamMode;
  flasher: FlasherMode;
  /** Percent, from MIN_BRIGHTNESS to MAX_BRIGHTNESS. */
  brightness: number;
};

/** The part of the state a preset stores. */
export type LightingModes = Pick<LightingState, 'halo' | 'beam' | 'flasher'>;

export type ModeOption<TValue extends string> = {
  value: TValue;
  label: string;
  description: string;
  icon: string;
};
