import type { ToastConfig, ToastType } from "@/types";
import { TOAST_THEMES } from "./toastTypes";

export const MIN_DURATION = 1000;
export const MAX_DURATION = 10000;
export const DURATION_STEP = 500;

export const MIN_BORDER_RADIUS = 0;
export const MAX_BORDER_RADIUS = 32;
export const DEFAULT_BORDER_RADIUS = 12;

/**
 * Builds a full config for a toast type. Background and text colors come from
 * the type's theme unless overridden.
 */
export function createToastConfig(
  type: ToastType,
  overrides: Partial<ToastConfig> = {},
): ToastConfig {
  const theme = TOAST_THEMES[type];

  return {
    type,
    title: "Success",
    message: "Your changes have been saved.",
    position: "top-right",
    animation: "slide",
    duration: 4000,
    backgroundColor: theme.background,
    textColor: theme.text,
    borderRadius: DEFAULT_BORDER_RADIUS,
    showIcon: true,
    showCloseButton: true,
    showProgressBar: true,
    ...overrides,
  };
}

/**
 * Single source of truth for the builder's initial state. Used for the first
 * render and by the Reset action.
 */
export const DEFAULT_TOAST_CONFIG: ToastConfig = createToastConfig("success", {
  backgroundColor: "#F3F4F6",
  textColor: "#000000",
});
