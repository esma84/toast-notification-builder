import type { Preset } from "@/types";
import { PresetCard } from "./PresetCard";

interface PresetListProps {
  presets: Preset[];
  selectedId: string | null;
  onSelect: (id: string) => void;
}

export function PresetList({ presets, selectedId, onSelect }: PresetListProps) {
  return (
    <div
      role="radiogroup"
      aria-label="Saved presets"
      className="grid grid-cols-2 gap-2 sm:grid-cols-4"
    >
      {presets.map((preset) => (
        <PresetCard
          key={preset.id}
          preset={preset}
          selected={preset.id === selectedId}
          onSelect={onSelect}
        />
      ))}
    </div>
  );
}
