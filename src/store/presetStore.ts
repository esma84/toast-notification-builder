import { create } from "zustand";
import { persist } from "zustand/middleware";
import { BUILT_IN_PRESETS } from "@/constants";
import { generateId } from "@/utils";
import type { Preset, ToastConfig } from "@/types";

interface PresetStoreState {
  /** User-created presets (built-in ones come from constants). */
  customPresets: Preset[];
  /** Saves a preset and returns its id. */
  addPreset: (name: string, config: ToastConfig) => string;
  removePreset: (id: string) => void;
}

export const usePresetStore = create<PresetStoreState>()(
  persist(
    (set) => ({
      customPresets: [],
      addPreset: (name, config) => {
        const id = generateId("preset");
        set((state) => ({
          customPresets: [
            ...state.customPresets,
            { id, name, config: { ...config }, createdAt: Date.now() },
          ],
        }));
        return id;
      },
      removePreset: (id) =>
        set((state) => ({
          customPresets: state.customPresets.filter((p) => p.id !== id),
        })),
    }),
    {
      name: "toast-builder-presets",
      // Hydrated manually on the client to avoid SSR hydration mismatches.
      skipHydration: true,
    },
  ),
);

export const getAllPresets = (customPresets: Preset[]): Preset[] => [
  ...BUILT_IN_PRESETS,
  ...customPresets,
];
