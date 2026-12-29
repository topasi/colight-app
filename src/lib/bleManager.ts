import type BleManager from 'react-native-ble-manager';

/**
 * Loads the Bluetooth library on first use. It throws on import when the native
 * module is missing (Expo Go), so this returns null there and demo mode keeps working.
 */
export const getBleManager = (): typeof BleManager | null => {
  try {
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    return require('react-native-ble-manager').default;
  } catch {
    return null;
  }
};
