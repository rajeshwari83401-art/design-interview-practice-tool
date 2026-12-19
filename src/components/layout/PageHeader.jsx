import { cn } from "../../lib/utils";

/**
 * PageHeader — the standard heading + subtext pattern used at the top of
 * every screen, with an optional action slot (e.g. a primary button) so
 * the pattern stays identical across the app.
 *
 * Props:
 * - title: string — required
 * - subtitle: string (optional)
 * - action: ReactNode (optional) — e.g. <Button>New Attempt</Button>
 *
 * Usage:
 *   <PageHeader title="Progress Dashboard" subtitle="Your practice history at a glance" />
 */
export function PageHeader({ title, subtitle, action, className }) {
  return (
    <div className={cn("flex flex-wrap items-start justify-between gap-4", className)}>
      <div className="flex flex-col gap-1">
        <h1 className="text-h1 text-neutral-900">{title}</h1>
        {subtitle && <p className="text-body-lg text-neutral-500">{subtitle}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
