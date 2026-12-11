import { useEffect, useMemo, useState } from "react";
import { createToastConfig } from "@/constants";
import { getAllPresets, usePresetStore, useToastStore } from "@/store";

/** Preset list, selection and save / load / delete actions. */
export function usePresets() {
  const customPresets = usePresetStore((s) => s.customPresets);
  const addPreset = usePresetStore((s) => s.addPreset);
  const removePreset = usePresetStore((s) => s.removePreset);
  const config = useToastStore((s) => s.config);
  const setConfig = useToastStore((s) => s.setConfig);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  // Load saved presets from localStorage after the first client render.
  useEffect(() => {
    void usePresetStore.persist.rehydrate();
  }, []);

  const presets = useMemo(() => getAllPresets(customPresets), [customPresets]);
  const selected = presets.find((p) => p.id === selectedId) ?? null;

  const savePreset = (name: string): boolean => {
    const trimmed = name.trim();
    if (!trimmed) return false;
    setSelectedId(addPreset(trimmed, config));
    return true;
  };

  const loadSelected = () => {
    // Merge with the type's defaults so presets saved before new options existed still load.
    if (selected) {
      setConfig({ ...createToastConfig(selected.config.type), ...selected.config });
    }
  };

  const deleteSelected = () => {
    if (selected && !selected.builtIn) {
      removePreset(selected.id);
      setSelectedId(null);
    }
  };

  return {
    presets,
    selected,
    selectedId: selected?.id ?? null,
    setSelectedId,
    savePreset,
    loadSelected,
    deleteSelected,
  };
}
