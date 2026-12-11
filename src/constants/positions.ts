import type { ToastPosition } from "@/types";

export const TOAST_POSITIONS: ToastPosition[] = [
  "top-left",
  "top-center",
  "top-right",
  "bottom-left",
  "bottom-center",
  "bottom-right",
];

export const POSITION_LABELS: Record<ToastPosition, string> = {
  "top-left": "Top Left",
  "top-center": "Top Center",
  "top-right": "Top Right",
  "bottom-left": "Bottom Left",
  "bottom-center": "Bottom Center",
  "bottom-right": "Bottom Right",
};

/** Two-letter labels for compact UI (e.g. segmented buttons). */
export const POSITION_SHORT_LABELS: Record<ToastPosition, string> = {
  "top-left": "TL",
  "top-center": "TC",
  "top-right": "TR",
  "bottom-left": "BL",
  "bottom-center": "BC",
  "bottom-right": "BR",
};

/** Flex alignment classes for the preview container. */
export const POSITION_CLASSES: Record<ToastPosition, string> = {
  "top-left": "items-start justify-start",
  "top-center": "items-start justify-center",
  "top-right": "items-start justify-end",
  "bottom-left": "items-end justify-start",
  "bottom-center": "items-end justify-center",
  "bottom-right": "items-end justify-end",
};
