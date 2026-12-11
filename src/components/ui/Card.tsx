import type { ReactNode } from "react";
import { cn } from "@/utils";

interface CardProps {
  title: string;
  description?: string;
  action?: ReactNode;
  className?: string;
  /** Tighter padding and spacing for small cards. */
  compact?: boolean;
  children: ReactNode;
}

export function Card({
  title,
  description,
  action,
  className,
  compact = false,
  children,
}: CardProps) {
  return (
    <section
      className={cn(
        "flex flex-col rounded-2xl border border-slate-200 bg-white shadow-sm",
        compact ? "p-4" : "p-6",
        className,
      )}
    >
      <header className={cn("flex flex-wrap items-start justify-between gap-4", compact ? "mb-3" : "mb-5")}>
        <div>
          <h2 className={cn("font-semibold text-slate-900", compact ? "text-base" : "text-lg")}>
            {title}
          </h2>
          {description ? (
            <p className="mt-0.5 text-sm text-slate-500">{description}</p>
          ) : null}
        </div>
        {action}
      </header>
      <div className="flex flex-1 flex-col">{children}</div>
    </section>
  );
}
