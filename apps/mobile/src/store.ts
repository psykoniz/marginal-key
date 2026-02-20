import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface AuthState {
  token: string | null;
  user: any | null;
  setAuth: (token: string, user: any) => void;
  logout: () => void;
  updateBalance: (amount: number) => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  token: null,
  user: null,
  setAuth: async (token, user) => {
    await AsyncStorage.setItem('token', token);
    await AsyncStorage.setItem('user', JSON.stringify(user));
    set({ token, user });
  },
  logout: async () => {
    await AsyncStorage.removeItem('token');
    await AsyncStorage.removeItem('user');
    set({ token: null, user: null });
  },
  updateBalance: (amount) => set((state) => ({
    user: state.user ? { ...state.user, flammesBalance: state.user.flammesBalance + amount } : null
  }))
}));

// Initialize from storage
AsyncStorage.getItem('token').then(token => {
  if (token) {
    AsyncStorage.getItem('user').then(user => {
      if (user) {
        useAuthStore.setState({ token, user: JSON.parse(user) });
      }
    });
  }
});
