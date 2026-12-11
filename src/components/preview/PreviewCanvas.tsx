"use client";

import { ToastContainer } from "@/components/toast";
import { useToast } from "@/hooks";

export function PreviewCanvas() {
  const { previewVisible } = useToast();

  return (
    <div
      className="relative min-h-80 flex-1 overflow-hidden rounded-xl border-2 border-dashed border-slate-300 bg-slate-50"
      aria-label="Live preview area"
    >
      {!previewVisible ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-1 text-center">
          <p className="text-sm font-medium text-slate-500">Live preview</p>
          <p className="text-xs text-slate-400">
            Click &quot;Fire Toast&quot; to see your toast here.
          </p>
        </div>
      ) : null}
      <ToastContainer />
    </div>
  );
}
