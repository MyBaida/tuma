import { create } from 'zustand';

type AppMode = 'request' | 'help';

type UiState = {
  mode: AppMode;
  isOnline: boolean;
  setMode: (mode: AppMode) => void;
  setOnline: (isOnline: boolean) => void;
};

export const useUiStore = create<UiState>((set) => ({
  mode: 'request',
  isOnline: true,
  setMode: (mode) => set({ mode }),
  setOnline: (isOnline) => set({ isOnline }),
}));
