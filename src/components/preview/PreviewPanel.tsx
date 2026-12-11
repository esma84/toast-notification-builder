"use client";

import { Button, Card } from "@/components/ui";
import { useCopyToClipboard, useToast } from "@/hooks";
import { generateToastCode } from "@/utils";
import { PreviewCanvas } from "./PreviewCanvas";

const COPY_LABELS = {
  idle: "Copy Code",
  copied: "Copied!",
  error: "Copy failed",
} as const;

const COPY_VARIANTS = {
  idle: "dark",
  copied: "success",
  error: "danger",
} as const;

export function PreviewPanel() {
  const { config, fireToast, resetConfig } = useToast();
  const { status, copy } = useCopyToClipboard();

  return (
    <Card
      title="Preview"
      className="flex-1"
      description="See your toast in action."
      action={
        <div className="flex flex-wrap items-center gap-2">
          <Button className="h-9" onClick={fireToast}>
            Fire Toast
          </Button>
          <Button className="h-9" variant="subtle" onClick={resetConfig}>
            Reset
          </Button>
          <Button
            className="h-9 min-w-32"
            variant={COPY_VARIANTS[status]}
            onClick={() => void copy(generateToastCode(config))}
            title={
              status === "error"
                ? "Could not access the clipboard. Check browser permissions and try again."
                : undefined
            }
          >
            <svg
              viewBox="0 0 24 24"
              className="size-4"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              {status === "copied" ? (
                <path d="M5 12.5l4.5 4.5L19 7.5" />
              ) : (
                <>
                  <rect x="9" y="9" width="11" height="11" rx="2" />
                  <path d="M5 15V6a2 2 0 012-2h9" />
                </>
              )}
            </svg>
            {COPY_LABELS[status]}
          </Button>
          <span role="status" aria-live="polite" className="sr-only">
            {status === "copied" ? "Code copied to clipboard." : null}
            {status === "error" ? "Failed to copy code to the clipboard." : null}
          </span>
        </div>
      }
    >
      <PreviewCanvas />
    </Card>
  );
}
