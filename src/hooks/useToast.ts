import { useToastStore } from "@/store";

/** Access to the toast configuration and preview controls. */
export function useToast() {
  const config = useToastStore((s) => s.config);
  const previewVisible = useToastStore((s) => s.previewVisible);
  const previewKey = useToastStore((s) => s.previewKey);
  const updateConfig = useToastStore((s) => s.updateConfig);
  const setType = useToastStore((s) => s.setType);
  const resetConfig = useToastStore((s) => s.resetConfig);
  const fireToast = useToastStore((s) => s.fireToast);
  const dismissToast = useToastStore((s) => s.dismissToast);

  return {
    config,
    previewVisible,
    previewKey,
    updateConfig,
    setType,
    resetConfig,
    fireToast,
    dismissToast,
  };
}
