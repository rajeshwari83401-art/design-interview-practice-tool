import { BookOpen } from "lucide-react";
import { PlaceholderPage } from "./PlaceholderPage";

export default function PromptBankPage() {
  return (
    <PlaceholderPage
      title="Prompt Bank"
      subtitle="Browse design challenges to practice with."
      emptyIcon={<BookOpen className="size-5" aria-hidden="true" />}
      emptyTitle="No prompts to show yet"
      emptyDescription="This is where you'll browse and filter design challenges by category and difficulty."
    />
  );
}
