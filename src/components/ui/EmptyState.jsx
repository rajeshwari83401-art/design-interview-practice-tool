import { cn } from "../../lib/utils";

/**
 * EmptyState — shown when a list/section has no content yet. Always pairs
 * a plain-language explanation of what's missing with a clear next action,
 * per the copy guidelines (never just "No data").
 *
 * Props:
 * - icon: ReactNode (optional) — decorative, marked aria-hidden internally
 * - title: string — required, e.g. "No attempts yet"
 * - description: string — required, e.g. "Start your first timed practice to see it here."
 * - action: ReactNode (optional) — typically a <Button>
 * - titleAs: heading tag for the title (default "h3") — pass "h1" when this
 *   EmptyState is the only heading on the page (e.g. a standalone auth
 *   screen with no PageHeader), so the page still has exactly one <h1>
 *
 * Usage:
 *   <EmptyState
 *     title="No attempts yet"
 *     description="Start your first timed practice to see it here."
 *     action={<Button>Start Practice</Button>}
 *   />
 */
export function EmptyState({ icon, title, description, action, titleAs: Title = "h3", className }) {
  return (
    <div
      className={cn(
        "flex flex-col items-center gap-3 rounded-xl border border-dashed border-neutral-200 px-6 py-12 text-center",
        className,
      )}
    >
      {icon && (
        <span
          className="flex size-12 items-center justify-center rounded-full bg-primary-50 text-primary-600"
          aria-hidden="true"
        >
          {icon}
        </span>
      )}
      <div className="flex flex-col gap-1">
        <Title className="text-h3 text-neutral-900">{title}</Title>
        <p className="max-w-sm text-body text-neutral-500">{description}</p>
      </div>
      {action && <div className="mt-2">{action}</div>}
    </div>
  );
}
