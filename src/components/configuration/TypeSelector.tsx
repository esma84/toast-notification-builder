import { TOAST_THEMES, TOAST_TYPES, TOAST_TYPE_LABELS } from "@/constants";
import type { ToastType } from "@/types";
import { cn } from "@/utils";

interface TypeSelectorProps {
  value: ToastType;
  onChange: (type: ToastType) => void;
}

export function TypeSelector({ value, onChange }: TypeSelectorProps) {
  return (
    <div role="group" aria-label="Toast type" className="grid grid-cols-2 gap-2 sm:grid-cols-4">
      {TOAST_TYPES.map((type) => {
        const active = value === type;
        const theme = TOAST_THEMES[type];
        return (
          <button
            key={type}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(type)}
            style={
              active
                ? { borderColor: theme.accent, backgroundColor: theme.background, color: theme.text }
                : undefined
            }
            className={cn(
              "flex items-center justify-center gap-2 rounded-lg border px-3 py-2 text-sm font-medium transition-colors",
              !active && "border-slate-300 bg-white text-slate-600 hover:bg-slate-50",
            )}
          >
            <span
              className="size-2 rounded-full"
              style={{ backgroundColor: theme.accent }}
            />
            {TOAST_TYPE_LABELS[type]}
          </button>
        );
      })}
    </div>
  );
}
