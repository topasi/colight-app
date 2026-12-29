import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = 'colight.controllerId';

/**
 * Reads the device id of the controller to reconnect to, or null when there is none.
 */
export const loadControllerId = () => AsyncStorage.getItem(STORAGE_KEY);

/**
 * Remembers the controller to reconnect to.
 */
export const storeControllerId = (id: string) => AsyncStorage.setItem(STORAGE_KEY, id);

/**
 * Forgets the controller, so the app no longer reconnects by itself.
 */
export const clearControllerId = () => AsyncStorage.removeItem(STORAGE_KEY);
