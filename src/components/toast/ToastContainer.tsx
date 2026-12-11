"use client";

import { Toast } from "@/components/ui/toast";
import { useToast } from "@/hooks";
import { toToastProps } from "@/utils";

/** Renders the preview toast inside the closest relatively-positioned parent. */
export function ToastContainer() {
  const { config, previewVisible, previewKey, dismissToast } = useToast();

  if (!previewVisible) return null;

  return (
    <Toast key={previewKey} {...toToastProps(config)} contained onDismiss={dismissToast} />
  );
}
