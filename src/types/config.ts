import type { ToastAnimation, ToastPosition, ToastType } from "./toast";

export interface ToastConfig {
  type: ToastType;
  title: string;
  message: string;
  position: ToastPosition;
  animation: ToastAnimation;
  /** Duration in milliseconds. */
  duration: number;
  /** Toast background color as a hex string (e.g. "#ffffff"). */
  backgroundColor: string;
  /** Toast text color as a hex string (e.g. "#0f172a"). */
  textColor: string;
  /** Corner radius in pixels. */
  borderRadius: number;
  showIcon: boolean;
  showCloseButton: boolean;
  showProgressBar: boolean;
}
