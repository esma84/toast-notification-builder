import type { ToastType } from "@/types";

export const TOAST_TYPES: ToastType[] = ["success", "error", "warning", "info"];

export const TOAST_TYPE_LABELS: Record<ToastType, string> = {
  success: "Success",
  error: "Error",
  warning: "Warning",
  info: "Info",
};

export interface ToastTheme {
  /** Toast background (light tint). */
  background: string;
  /** Title and description color (dark shade). */
  text: string;
  /** Toast border. */
  border: string;
  /** Accent color: progress bar, type dots, active type button border. */
  accent: string;
  /** Background of the icon bubble. */
  iconBackground: string;
  /** Icon stroke color. */
  icon: string;
}

/**
 * SVG path data (24x24 viewBox, stroked) for each type's icon.
 * Shared by the toast icon component and the code generator.
 */
export const TOAST_ICON_PATHS: Record<ToastType, string[]> = {
  success: ["M5 12.5l4.5 4.5L19 7.5"],
  error: ["M7 7l10 10M17 7L7 17"],
  warning: ["M12 3.5L2.5 20h19L12 3.5z", "M12 10v4.5M12 17.2v.01"],
  info: ["M12 11v6M12 7.5v.01"],
};

/**
 * Single source of truth for type-specific colors.
 * Every component that needs a type color reads it from here.
 */
export const TOAST_THEMES: Record<ToastType, ToastTheme> = {
  success: {
    background: "#ecfdf5",
    text: "#065f46",
    border: "#a7f3d0",
    accent: "#10b981",
    iconBackground: "#d1fae5",
    icon: "#059669",
  },
  error: {
    background: "#fef2f2",
    text: "#991b1b",
    border: "#fecaca",
    accent: "#ef4444",
    iconBackground: "#fee2e2",
    icon: "#dc2626",
  },
  warning: {
    background: "#fffbeb",
    text: "#92400e",
    border: "#fde68a",
    accent: "#f59e0b",
    iconBackground: "#fef3c7",
    icon: "#d97706",
  },
  info: {
    background: "#eff6ff",
    text: "#1e40af",
    border: "#bfdbfe",
    accent: "#3b82f6",
    iconBackground: "#dbeafe",
    icon: "#2563eb",
  },
};
