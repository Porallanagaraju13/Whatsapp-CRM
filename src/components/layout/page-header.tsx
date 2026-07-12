import type { ComponentType, ReactNode } from "react";

import { cn } from "@/lib/utils";

type HeaderIcon = ComponentType<{ className?: string; "aria-hidden"?: boolean }>;

interface PageHeaderProps {
  title: ReactNode;
  description?: ReactNode;
  eyebrow?: ReactNode;
  icon?: HeaderIcon;
  badge?: ReactNode;
  actions?: ReactNode;
  className?: string;
}

/**
 * Shared title treatment for standard product pages. Keeping the title,
 * supporting copy, and actions in one component prevents every route from
 * inventing its own spacing and mobile wrapping behavior.
 */
export function PageHeader({
  title,
  description,
  eyebrow,
  icon: Icon,
  badge,
  actions,
  className,
}: PageHeaderProps) {
  return (
    <header className={cn("page-header", className)}>
      <div className="flex min-w-0 items-start gap-3.5">
        {Icon ? (
          <span className="mt-0.5 flex size-11 shrink-0 items-center justify-center rounded-2xl border border-primary/20 bg-primary/10 text-primary shadow-sm shadow-primary/5">
            <Icon className="size-5" aria-hidden />
          </span>
        ) : null}
        <div className="min-w-0">
          {eyebrow ? <div className="page-eyebrow">{eyebrow}</div> : null}
          <div className="flex flex-wrap items-center gap-2.5">
            <h1 className="page-title">{title}</h1>
            {badge}
          </div>
          {description ? (
            <p className="page-description">{description}</p>
          ) : null}
        </div>
      </div>
      {actions ? (
        <div className="flex shrink-0 flex-wrap items-center gap-2 max-sm:w-full">
          {actions}
        </div>
      ) : null}
    </header>
  );
}
