import { LayoutDashboard, Plus } from "lucide-react";
import { Button } from "../components/ui";
import { PlaceholderPage } from "./PlaceholderPage";

export default function DashboardPage() {
  return (
    <PlaceholderPage
      title="Dashboard"
      subtitle="Your practice activity and progress at a glance."
      action={
        <Button>
          <Plus className="size-4" aria-hidden="true" />
          New Attempt
        </Button>
      }
      emptyIcon={<LayoutDashboard className="size-5" aria-hidden="true" />}
      emptyTitle="Your dashboard is coming together"
      emptyDescription="Once this screen is built, you'll see your recent attempts, average score, and streaks here."
    />
  );
}
