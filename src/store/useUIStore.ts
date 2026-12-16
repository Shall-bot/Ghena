import { create } from "zustand";

interface UIState {
  loaderDone: boolean;
  setLoaderDone: (done: boolean) => void;
  howItCoolsOpen: boolean;
  setHowItCoolsOpen: (open: boolean) => void;
}

export const useUIStore = create<UIState>((set) => ({
  loaderDone: false,
  setLoaderDone: (done) => set({ loaderDone: done }),
  howItCoolsOpen: false,
  setHowItCoolsOpen: (open) => set({ howItCoolsOpen: open }),
}));
