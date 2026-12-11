import type { ToastAnimation } from "@/types";

export const TOAST_ANIMATIONS: ToastAnimation[] = ["slide", "fade", "scale", "bounce"];

export const ANIMATION_LABELS: Record<ToastAnimation, string> = {
  slide: "Slide",
  fade: "Fade",
  scale: "Scale",
  bounce: "Bounce",
};
