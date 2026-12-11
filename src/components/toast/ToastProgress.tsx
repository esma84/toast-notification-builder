import { TOAST_THEMES } from "@/constants";
import type { ToastType } from "@/types";

interface ToastProgressProps {
  type: ToastType;
  duration: number;
}

export function ToastProgress({ type, duration }: ToastProgressProps) {
  const theme = TOAST_THEMES[type];

  return (
    <div
      className="absolute inset-x-0 bottom-0 h-1"
      style={{ backgroundColor: theme.border }}
    >
      <div
        className="toast-progress-bar h-full"
        style={{ backgroundColor: theme.accent, animationDuration: `${duration}ms` }}
      />
    </div>
  );
}
