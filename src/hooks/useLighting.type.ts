import type {
  BeamMode,
  FlasherMode,
  HaloMode,
  LightingModes,
  LightingState,
} from '@/constants/lighting.type';
import type { ControllerActivity } from '@/helpers/lightingProtocol.type';
import type { ControllerErrorReason } from '@/services/controller.type';

/** Searching includes asking for permission and turning on Bluetooth. */
export type ConnectionStatus = 'demo' | 'searching' | 'connecting' | 'connected';

export type UseLightingResult = {
  lightingState: LightingState;
  connectionStatus: ConnectionStatus;
  connectionError: string | null;
  /** Set when the rider can solve the error on the phone. */
  connectionErrorReason: ControllerErrorReason | null;
  areOutputsDisabled: boolean;
  /** Turn signals and other overrides the controller reports. Empty without a connection. */
  activities: ControllerActivity[];
  connect: () => Promise<void>;
  disconnect: () => Promise<void>;
  setHalo: (halo: HaloMode) => void;
  setBeam: (beam: BeamMode) => void;
  setFlasher: (flasher: FlasherMode) => void;
  setBrightness: (brightness: number) => void;
  /** Sets the lights to a preset's modes, or turns them off when they already match it. */
  toggleModes: (modes: LightingModes) => void;
  /** Turns all lights off, or back on as they last were. */
  toggleAll: () => void;
};
