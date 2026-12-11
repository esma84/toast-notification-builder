import { ANIMATION_LABELS, TOAST_ANIMATIONS } from "@/constants";
import type { ToastAnimation } from "@/types";
import { cn } from "@/utils";

interface AnimationSelectorProps {
  value: ToastAnimation;
  onChange: (animation: ToastAnimation) => void;
}

export function AnimationSelector({ value, onChange }: AnimationSelectorProps) {
  return (
    <div
      role="group"
      aria-label="Toast animation"
      className="grid grid-cols-2 gap-2 sm:grid-cols-4"
    >
      {TOAST_ANIMATIONS.map((animation) => {
        const active = value === animation;
        return (
          <button
            key={animation}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(animation)}
            className={cn(
              "rounded-lg border px-3 py-2 text-sm font-medium transition-colors",
              active
                ? "border-indigo-500 bg-indigo-50 text-indigo-700"
                : "border-slate-300 bg-white text-slate-600 hover:bg-slate-50",
            )}
          >
            {ANIMATION_LABELS[animation]}
          </button>
        );
      })}
    </div>
  );
}
