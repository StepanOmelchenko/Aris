import { create } from 'zustand';
import { User } from './types';

interface SessionStore {
  user: User | null;
  isAuth: boolean;
  isLoading: boolean;
  finishLoading: () => void;
  setUserInfo: (user: User | null) => void;
}

export const useSessionStore = create<SessionStore>((set) => ({
  user: null,
  isAuth: false,
  isLoading: true,

  setUserInfo: (user) =>
    set({
      user,
      isAuth: !!user,
      isLoading: false,
    }),

  finishLoading: () => set({ isLoading: false }),
}));
