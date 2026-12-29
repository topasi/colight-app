import type { ControllerState, LightingCommand } from '@/helpers/lightingProtocol.type';

/** Problems the rider can solve on the phone itself. */
export type ControllerErrorReason = 'permissionDenied' | 'permissionBlocked' | 'bluetoothOff';

export type ControllerEvents = {
  onConnecting: () => void;
  onState: (state: ControllerState) => void;
  onDisconnected: () => void;
};

export type OpenControllerOptions = {
  /**
   * Reconnects to this controller without asking the rider anything: it fails when a permission,
   * Bluetooth or the pairing is missing.
   */
  knownId?: string;
};

export type ControllerSession = {
  /** Device id, to reconnect to the same controller later. */
  id: string;
  send: (command: LightingCommand) => void;
  close: () => Promise<void>;
};
