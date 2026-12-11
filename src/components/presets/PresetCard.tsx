import { TOAST_THEMES, TOAST_TYPE_LABELS } from "@/constants";
import type { Preset } from "@/types";
import { cn } from "@/utils";

interface PresetCardProps {
  preset: Preset;
  selected: boolean;
  onSelect: (id: string) => void;
}

export function PresetCard({ preset, selected, onSelect }: PresetCardProps) {
  const { type } = preset.config;

  return (
    <button
      type="button"
      role="radio"
      aria-checked={selected}
      title={`${preset.name} · ${TOAST_TYPE_LABELS[type]} · ${preset.builtIn ? "Built-in" : "Custom"}`}
      onClick={() => onSelect(preset.id)}
      className={cn(
        "flex min-w-0 items-center gap-2 rounded-lg border px-3 py-2 text-left transition-colors",
        selected
          ? "border-indigo-500 bg-indigo-50"
          : "border-slate-200 bg-white hover:bg-slate-50",
      )}
    >
      <span
        className="size-2.5 shrink-0 rounded-full"
        style={{ backgroundColor: TOAST_THEMES[type].accent }}
      />
      <span className="truncate text-sm font-medium text-slate-900">{preset.name}</span>
    </button>
  );
}
