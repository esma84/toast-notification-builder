"use client";

import { useCallback, useRef, useState, type CSSProperties } from "react";
import { POSITION_CLASSES, TOAST_THEMES, DEFAULT_BORDER_RADIUS } from "@/constants";
import { ToastIcon } from "@/components/toast/ToastIcon";
import { ToastProgress } from "@/components/toast/ToastProgress";
import { useToastTimer } from "@/hooks/useToastTimer";
import type { ToastAnimation, ToastPosition, ToastType } from "@/types";
import { cn, getAnimationClass } from "@/utils";

export interface ToastProps {
  title: string;
  description?: string;
  /** Selects the icon and the default colors. */
  variant?: ToastType;
  position?: ToastPosition;
  /** Time in milliseconds before the toast dismisses itself. */
  duration?: number;
  animation?: ToastAnimation;
  showProgress?: boolean;
  showIcon?: boolean;
  /** Shows a close button. */
  dismissible?: boolean;
  /** Overrides the variant's default colors, radius, etc. */
  style?: CSSProperties;
  /** Called once when the toast is dismissed, by the timer or the close button. */
  onDismiss?: () => void;
  /** Positions the toast inside its nearest relative parent instead of the viewport. */
  contained?: boolean;
}

/** A self-dismissing toast notification, positioned in the viewport by default. */
export function Toast({
  title,
  description,
  variant = "success",
  position = "top-right",
  duration = 4000,
  animation = "slide",
  showProgress = true,
  showIcon = true,
  dismissible = true,
  style,
  onDismiss,
  contained = false,
}: ToastProps) {
  const theme = TOAST_THEMES[variant];
  const [visible, setVisible] = useState(true);
  // The duration is frozen at mount so the timer and the progress bar stay in sync.
  const [frozenDuration] = useState(duration);
  const dismissed = useRef(false);

  const dismiss = useCallback(() => {
    if (dismissed.current) return;
    dismissed.current = true;
    setVisible(false);
    onDismiss?.();
  }, [onDismiss]);

  useToastTimer(frozenDuration, dismiss);

  if (!visible) return null;

  return (
    <div
      className={cn(
        "pointer-events-none flex p-4",
        contained ? "absolute inset-0" : "fixed inset-0 z-50",
        POSITION_CLASSES[position],
      )}
    >
      <div
        role="status"
        aria-live="polite"
        style={{
          backgroundColor: theme.background,
          color: theme.text,
          borderColor: theme.border,
          borderRadius: DEFAULT_BORDER_RADIUS,
          ...style,
        }}
        className={cn(
          "pointer-events-auto relative w-full max-w-sm overflow-hidden border shadow-lg",
          getAnimationClass(animation, position),
        )}
      >
        <div className={cn("flex items-start gap-3 p-4", showProgress && "pb-5")}>
          {showIcon ? <ToastIcon type={variant} /> : null}
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold">{title || "Untitled"}</p>
            {description ? (
              <p className="mt-0.5 break-words text-sm opacity-80">{description}</p>
            ) : null}
          </div>
          {dismissible ? (
            <button
              type="button"
              onClick={dismiss}
              aria-label="Close toast"
              className="-m-1 rounded-md p-1 opacity-60 transition hover:bg-black/10 hover:opacity-100"
            >
              <svg
                viewBox="0 0 24 24"
                className="size-4"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
              >
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          ) : null}
        </div>
        {showProgress ? <ToastProgress type={variant} duration={frozenDuration} /> : null}
      </div>
    </div>
  );
}
