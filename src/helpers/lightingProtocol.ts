import { PROTOCOL_VERSION } from '@/constants/bluetooth';
import { MAX_BRIGHTNESS, MIN_BRIGHTNESS } from '@/constants/lighting';

import type { BeamMode, FlasherMode, HaloMode } from '@/constants/lighting.type';
import type {
  ControllerActivity,
  ControllerState,
  LightingCommand,
} from '@/helpers/lightingProtocol.type';

// Byte format of colight-controller/docs/bluetooth.md. A mode's index is its wire value.
const HALO_VALUES: HaloMode[] = ['off', 'white', 'amber'];
const BEAM_VALUES: BeamMode[] = ['off', 'low', 'combined'];
const FLASHER_VALUES: FlasherMode[] = ['off', 'alternating', 'simultaneous'];

// An activity's index is its bit in the flags byte.
const ACTIVITY_FLAGS: ControllerActivity[] = [
  'leftTurn',
  'rightTurn',
  'passing',
  'horn',
  'welcome',
];

const STATE_SIZE = 6;
const OUTPUTS_DISABLED_FLAG = 1 << 5;

/**
 * Turns a command into the bytes the controller expects.
 */
export const encodeCommand = (command: LightingCommand): number[] => {
  switch (command.type) {
    case 'halo':
      return [PROTOCOL_VERSION, 1, HALO_VALUES.indexOf(command.value)];
    case 'beam':
      return [PROTOCOL_VERSION, 2, BEAM_VALUES.indexOf(command.value)];
    case 'flasher':
      return [PROTOCOL_VERSION, 3, FLASHER_VALUES.indexOf(command.value)];
    case 'brightness':
      return [
        PROTOCOL_VERSION,
        4,
        Math.min(MAX_BRIGHTNESS, Math.max(MIN_BRIGHTNESS, Math.round(command.value))),
      ];
    case 'allOff':
      return [PROTOCOL_VERSION, 5, 0];
  }
};

/**
 * Reads a state packet. Returns null when this app version does not understand it.
 */
export const decodeState = (bytes: number[]): ControllerState | null => {
  if (bytes.length !== STATE_SIZE || bytes[0] !== PROTOCOL_VERSION) {
    return null;
  }

  const halo = HALO_VALUES[bytes[1]];
  const beam = BEAM_VALUES[bytes[2]];
  const flasher = FLASHER_VALUES[bytes[3]];
  const brightness = bytes[4];

  if (!halo || !beam || !flasher || brightness > MAX_BRIGHTNESS) {
    return null;
  }

  return {
    lighting: { halo, beam, flasher, brightness },
    areOutputsDisabled: (bytes[5] & OUTPUTS_DISABLED_FLAG) !== 0,
    activities: ACTIVITY_FLAGS.filter((_, bit) => (bytes[5] & (1 << bit)) !== 0),
  };
};
