import type { ToastAnimation, ToastPosition } from "@/types";

/** Maps an animation + position to a CSS class defined in globals.css. */
export function getAnimationClass(
  animation: ToastAnimation,
  position: ToastPosition,
): string {
  switch (animation) {
    case "slide":
      if (position.endsWith("left")) return "toast-anim-slide-left";
      if (position.endsWith("right")) return "toast-anim-slide-right";
      return position.startsWith("top")
        ? "toast-anim-slide-top"
        : "toast-anim-slide-bottom";
    case "fade":
      return "toast-anim-fade";
    case "scale":
      return "toast-anim-scale";
    case "bounce":
      return "toast-anim-bounce";
  }
}
