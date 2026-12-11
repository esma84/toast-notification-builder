import { useId } from "react";
import { DURATION_STEP, MAX_DURATION, MIN_DURATION } from "@/constants";

interface DurationControlProps {
  value: number;
  onChange: (duration: number) => void;
}

export function DurationControl({ value, onChange }: DurationControlProps) {
  const id = useId();

  return (
    <div>
      <div className="mb-1.5 flex items-center justify-between">
        <label htmlFor={id} className="text-sm font-medium text-slate-700">
          Duration
        </label>
        <span className="rounded-md bg-slate-100 px-2 py-0.5 text-xs font-medium tabular-nums text-slate-700">
          {(value / 1000).toFixed(1)}s
        </span>
      </div>
      <input
        id={id}
        type="range"
        min={MIN_DURATION}
        max={MAX_DURATION}
        step={DURATION_STEP}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full cursor-pointer accent-indigo-600"
      />
      <div className="mt-1 flex justify-between text-xs text-slate-400">
        <span>{MIN_DURATION / 1000}s</span>
        <span>{MAX_DURATION / 1000}s</span>
      </div>
    </div>
  );
}
