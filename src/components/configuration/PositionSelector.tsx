import { POSITION_LABELS, POSITION_SHORT_LABELS, TOAST_POSITIONS } from "@/constants";
import type { ToastPosition } from "@/types";
import { cn } from "@/utils";

interface PositionSelectorProps {
  value: ToastPosition;
  onChange: (position: ToastPosition) => void;
}

export function PositionSelector({ value, onChange }: PositionSelectorProps) {
  return (
    <div role="group" aria-label="Toast position" className="grid grid-cols-6 gap-2">
      {TOAST_POSITIONS.map((position) => {
        const active = value === position;
        return (
          <button
            key={position}
            type="button"
            aria-pressed={active}
            aria-label={POSITION_LABELS[position]}
            title={POSITION_LABELS[position]}
            onClick={() => onChange(position)}
            className={cn(
              "rounded-lg border px-2 py-2 text-sm font-medium transition-colors",
              active
                ? "border-indigo-500 bg-indigo-50 text-indigo-700"
                : "border-slate-300 bg-white text-slate-600 hover:bg-slate-50",
            )}
          >
            {POSITION_SHORT_LABELS[position]}
          </button>
        );
      })}
    </div>
  );
}
