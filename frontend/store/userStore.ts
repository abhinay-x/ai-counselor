import { create } from 'zustand';
import api from '@/lib/api';

interface User {
  id: number;
  name: string;
  email: string;
  stage: number;
  onboarding_complete: boolean;
}

interface UserState {
  user: User | null;
  token: string | null;
  login: (token: string) => Promise<void>;
  logout: () => void;
  fetchUser: () => Promise<void>;
  setUser: (user: User) => void;
}

export const useUserStore = create<UserState>((set, get) => ({
  user: null,
  token: typeof window !== 'undefined' ? localStorage.getItem('token') : null,
  
  login: async (token: string) => {
    localStorage.setItem('token', token);
    set({ token });
    await get().fetchUser();
  },

  logout: () => {
    localStorage.removeItem('token');
    set({ user: null, token: null });
  },

  fetchUser: async () => {
    try {
      const res = await api.get('/users/me');
      set({ user: res.data });
    } catch (error) {
      // If 401, logout
      set({ user: null, token: null });
      localStorage.removeItem('token');
    }
  },
  
  setUser: (user: User) => set({ user }),
}));
