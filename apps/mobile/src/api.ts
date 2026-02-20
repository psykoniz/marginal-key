import { Platform } from 'react-native';
import { useAuthStore } from './store';

const ENV_API_URL = process.env.EXPO_PUBLIC_API_URL?.trim();

const getApiUrl = () => {
  if (Platform.OS === 'web') {
    // When running on web, the API is on the same host
    return '/api';
  }

  // Prefer explicit env override for physical devices.
  if (ENV_API_URL) {
    return ENV_API_URL;
  }

  // Android emulator loopback.
  if (Platform.OS === 'android') {
    return 'http://10.0.2.2:3000/api';
  }

  // iOS simulator fallback (physical iPhone must use EXPO_PUBLIC_API_URL on LAN).
  return 'http://127.0.0.1:3000/api';
};

const API_URL = getApiUrl();

export const apiCall = async (endpoint: string, options: RequestInit = {}) => {
  const token = useAuthStore.getState().token;
  
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(options.headers as Record<string, string>),
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  let response: Response;
  try {
    response = await fetch(`${API_URL}${endpoint}`, {
      ...options,
      headers,
    });
  } catch {
    throw new Error(
      `Impossible de joindre l'API (${API_URL}). Verifiez EXPO_PUBLIC_API_URL et que le serveur API est demarre.`
    );
  }

  let data: any = null;
  try {
    data = await response.json();
  } catch {
    data = null;
  }

  if (!response.ok) {
    throw new Error(data?.error || `API Error (${response.status})`);
  }

  return data;
};
