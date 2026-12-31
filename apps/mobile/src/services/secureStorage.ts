import { Platform } from 'react-native';
import * as SecureStore from 'expo-secure-store';

const TOKEN_KEY = 'shubamasthu_mobile_token';

/**
 * Native-safe token storage wrapper.
 * Uses Expo SecureStore (iOS Keychain / Android Keystore) on native devices.
 */
export async function getSecureToken(): Promise<string | null> {
  if (Platform.OS === 'web') {
    return null;
  }
  return SecureStore.getItemAsync(TOKEN_KEY);
}

export async function setSecureToken(token: string): Promise<void> {
  if (Platform.OS === 'web') {
    return;
  }
  await SecureStore.setItemAsync(TOKEN_KEY, token);
}

export async function deleteSecureToken(): Promise<void> {
  if (Platform.OS === 'web') {
    return;
  }
  await SecureStore.deleteItemAsync(TOKEN_KEY);
}
