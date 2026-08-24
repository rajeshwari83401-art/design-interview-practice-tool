import { PageShell, PageHeader } from "../components/layout";
import { EmptyState } from "../components/ui";

/**
 * PlaceholderPage — shared shape for a not-yet-built screen: the standard
 * PageHeader (bold heading + gray subtext + optional right-aligned
 * action) over an EmptyState explaining what's still missing. Real pages
 * replace these one at a time; this keeps every stand-in screen
 * consistent in the meantime.
 */
export function PlaceholderPage({
  title,
  subtitle,
  action,
  emptyIcon,
  emptyTitle,
  emptyDescription,
}) {
  return (
    <PageShell>
      <PageHeader title={title} subtitle={subtitle} action={action} />
      <EmptyState icon={emptyIcon} title={emptyTitle} description={emptyDescription} />
    </PageShell>
  );
}
