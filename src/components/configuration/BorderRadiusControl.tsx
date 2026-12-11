import { useId } from "react";
import { MAX_BORDER_RADIUS, MIN_BORDER_RADIUS } from "@/constants";

interface BorderRadiusControlProps {
  value: number;
  onChange: (radius: number) => void;
}

export function BorderRadiusControl({ value, onChange }: BorderRadiusControlProps) {
  const id = useId();

  return (
    <div>
      <div className="mb-1.5 flex items-center justify-between">
        <label htmlFor={id} className="text-sm font-medium text-slate-700">
          Border radius
        </label>
        <span className="rounded-md bg-slate-100 px-2 py-0.5 text-xs font-medium tabular-nums text-slate-700">
          {value}px
        </span>
      </div>
      <input
        id={id}
        type="range"
        min={MIN_BORDER_RADIUS}
        max={MAX_BORDER_RADIUS}
        step={1}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full cursor-pointer accent-indigo-600"
      />
      <div className="mt-1 flex justify-between text-xs text-slate-400">
        <span>{MIN_BORDER_RADIUS}px</span>
        <span>{MAX_BORDER_RADIUS}px</span>
      </div>
    </div>
  );
}
