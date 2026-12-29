import type {
  BeamMode,
  BrightnessLevel,
  FlasherMode,
  HaloMode,
  LightingState,
} from '@/constants/lighting.type';

export type UseLightingResult = {
  lightingState: LightingState;
  setHalo: (halo: HaloMode) => void;
  setBeam: (beam: BeamMode) => void;
  setFlasher: (flasher: FlasherMode) => void;
  setBrightness: (brightness: BrightnessLevel) => void;
  turnAllOff: () => void;
};
