import { TrendingUp } from "lucide-react";
import { PlaceholderPage } from "./PlaceholderPage";

export default function ProgressPage() {
  return (
    <PlaceholderPage
      title="Progress"
      subtitle="Track your rubric scores and growth over time."
      emptyIcon={<TrendingUp className="size-5" aria-hidden="true" />}
      emptyTitle="No progress to show yet"
      emptyDescription="Complete a timed practice attempt to start building your score history and trends here."
    />
  );
}
