// Must match colight-controller/docs/bluetooth.md.
export const SERVICE_UUID = '050af1f1-2ac3-491e-a553-3e3ab4ab04b3';
export const COMMAND_UUID = '35c7888c-7c13-4f99-a83d-52bfa662f6f4';
export const STATE_UUID = 'b22cd54c-4375-42c7-82d4-8af79ea998e2';
export const PROTOCOL_VERSION = 1;

// iPhone only: leaves time to answer the Bluetooth permission question.
export const POWER_ON_TIMEOUT_MS = 30000;
export const SCAN_TIMEOUT_MS = 12000;
export const CONNECT_TIMEOUT_MS = 15000;
// The controller gives up on an unpaired phone after 60 seconds.
export const PAIRING_TIMEOUT_MS = 60000;
export const REQUEST_TIMEOUT_MS = 10000;

// Reconnecting to a known controller. The first try starts behind the logo screen, so the app is
// mostly connected once Home appears. The pause saves battery between two searches.
export const FIRST_RECONNECT_MS = 50;
export const RECONNECT_PAUSE_MS = 20000;
// Stops after this many failures with a controller that was found, as it may need pairing again.
export const MAX_FAILED_RECONNECTS = 3;
