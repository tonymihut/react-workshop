import type { ReactNode } from "react";

type PanelProps = {
  title?: ReactNode;
  description?: ReactNode;
  actions?: ReactNode;
  children: ReactNode;
  footer?: ReactNode;
  className?: string;
};

export function Panel({
  title,
  description,
  actions,
  children,
  footer,
  className = "",
}: PanelProps) {
  return (
    <section className={`rounded-2xl border border-slate-200 bg-white shadow-sm ${className}`}>
      {(title || actions || description) && (
        <header className="border-b border-slate-200 px-5 py-4">
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              {title && (
                <div className="truncate text-xl font-semibold text-slate-800">
                  {title}
                </div>
              )}
              {description && (
                <div className="mt-1 text-sm text-slate-500">{description}</div>
              )}
            </div>
            {actions && <div className="shrink-0">{actions}</div>}
          </div>
        </header>
      )}

      <div className="px-5 py-4">{children}</div>

      {footer && (
        <footer className="border-t border-slate-200 px-5 py-3 text-xs text-slate-500">
          {footer}
        </footer>
      )}
    </section>
  );
}