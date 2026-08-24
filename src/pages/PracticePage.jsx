import { Timer } from "lucide-react";
import { Button } from "../components/ui";
import { PlaceholderPage } from "./PlaceholderPage";

export default function PracticePage() {
  return (
    <PlaceholderPage
      title="Practice"
      subtitle="Pick a challenge and start your timed session."
      action={<Button>Start Practice</Button>}
      emptyIcon={<Timer className="size-5" aria-hidden="true" />}
      emptyTitle="The practice canvas isn't built yet"
      emptyDescription="This is where you'll sketch a solution to a design challenge under a countdown timer."
    />
  );
}
