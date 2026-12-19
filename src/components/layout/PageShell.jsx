import { cn } from "../../lib/utils";

/**
 * PageShell — consistent page wrapper: centers content, applies the
 * standard max-width and padding. Every page's <main> content should be
 * wrapped in this so spacing never drifts screen to screen.
 *
 * Usage:
 *   <PageShell>
 *     <PageHeader title="Progress Dashboard" />
 *     ...page content...
 *   </PageShell>
 */
export function PageShell({ children, className }) {
  return (
    <main className={cn("mx-auto flex max-w-6xl flex-col gap-8 px-6 py-10", className)}>
      {children}
    </main>
  );
}
