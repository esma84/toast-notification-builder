import { TOAST_ICON_PATHS, TOAST_THEMES } from "@/constants";
import type { ToastType } from "@/types";

export function ToastIcon({ type }: { type: ToastType }) {
  const theme = TOAST_THEMES[type];

  return (
    <span
      className="flex size-8 shrink-0 items-center justify-center rounded-full"
      style={{ backgroundColor: theme.iconBackground, color: theme.icon }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 24 24"
        className="size-[18px]"
        fill="none"
        stroke="currentColor"
        strokeWidth={2.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {TOAST_ICON_PATHS[type].map((d) => (
          <path key={d} d={d} />
        ))}
      </svg>
    </span>
  );
}
