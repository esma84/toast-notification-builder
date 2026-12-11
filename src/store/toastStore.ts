import { create } from "zustand";
import { DEFAULT_TOAST_CONFIG, TOAST_THEMES } from "@/constants";
import type { ToastConfig, ToastType } from "@/types";

interface ToastStoreState {
  config: ToastConfig;
  /** Whether the preview toast is currently on screen. */
  previewVisible: boolean;
  /** Incremented on every fire so the preview toast remounts and replays. */
  previewKey: number;
  updateConfig: (partial: Partial<ToastConfig>) => void;
  /** Changes the type and applies that type's background and text colors. */
  setType: (type: ToastType) => void;
  setConfig: (config: ToastConfig) => void;
  resetConfig: () => void;
  fireToast: () => void;
  dismissToast: () => void;
}

export const useToastStore = create<ToastStoreState>((set) => ({
  config: DEFAULT_TOAST_CONFIG,
  previewVisible: false,
  previewKey: 0,
  updateConfig: (partial) =>
    set((state) => ({ config: { ...state.config, ...partial } })),
  setType: (type) =>
    set((state) => ({
      config: {
        ...state.config,
        type,
        backgroundColor: TOAST_THEMES[type].background,
        textColor: TOAST_THEMES[type].text,
      },
    })),
  setConfig: (config) => set({ config }),
  // Restores the initial config. A toast that is on screen is replayed so the
  // preview reflects the defaults immediately. Presets live in their own store.
  resetConfig: () =>
    set((state) => ({
      config: DEFAULT_TOAST_CONFIG,
      previewKey: state.previewVisible ? state.previewKey + 1 : state.previewKey,
    })),
  fireToast: () =>
    set((state) => ({ previewVisible: true, previewKey: state.previewKey + 1 })),
  dismissToast: () => set({ previewVisible: false }),
}));
