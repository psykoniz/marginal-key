import { Platform } from 'react-native';
import { useAuthStore } from './store';

const getApiUrl = () => {
  if (Platform.OS === 'web') {
    // When running on web, the API is on the same host
    return '/api';
  }
  // For Android emulator
  return 'http://10.0.2.2:3000/api';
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

  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers,
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || 'API Error');
  }

  return data;
};