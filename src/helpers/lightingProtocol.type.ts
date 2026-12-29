import type { BeamMode, FlasherMode, HaloMode, LightingState } from '@/constants/lighting.type';

export type LightingCommand =
  | { type: 'halo'; value: HaloMode }
  | { type: 'beam'; value: BeamMode }
  | { type: 'flasher'; value: FlasherMode }
  | { type: 'brightness'; value: number }
  | { type: 'allOff' };

/** What the bike or controller is doing on top of the chosen modes. */
export type ControllerActivity = 'leftTurn' | 'rightTurn' | 'passing' | 'horn' | 'welcome';

export type ControllerState = {
  lighting: LightingState;
  /** Test firmware or a hardware fault: modes change but no lamp does. */
  areOutputsDisabled: boolean;
  activities: ControllerActivity[];
};
