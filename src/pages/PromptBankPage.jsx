import { useState } from "react";
import { Link } from "react-router-dom";
import { Clock, SearchX } from "lucide-react";
import { PageShell, PageHeader } from "../components/layout";
import {
  Card,
  CardContent,
  Badge,
  DifficultyBadge,
  Button,
  Select,
  EmptyState,
} from "../components/ui";
import { mockPrompts } from "../data/mock/prompts";

const CATEGORY_OPTIONS = [
  { value: "all", label: "All Categories" },
  { value: "Mobile", label: "Mobile" },
  { value: "Web", label: "Web" },
  { value: "Dashboard", label: "Dashboard" },
  { value: "Accessibility", label: "Accessibility" },
  { value: "B2B", label: "B2B" },
  { value: "B2C", label: "B2C" },
];

const DIFFICULTY_OPTIONS = [
  { value: "all", label: "All Difficulties" },
  { value: "Beginner", label: "Beginner" },
  { value: "Intermediate", label: "Intermediate" },
  { value: "Advanced", label: "Advanced" },
];

/**
 * PromptBankPage — browse and filter design challenges before starting a
 * timed practice session.
 */
export default function PromptBankPage() {
  const [category, setCategory] = useState("all");
  const [difficulty, setDifficulty] = useState("all");

  const hasActiveFilters = category !== "all" || difficulty !== "all";

  const filteredPrompts = mockPrompts.filter((prompt) => {
    const matchesCategory = category === "all" || prompt.category === category;
    const matchesDifficulty = difficulty === "all" || prompt.difficulty === difficulty;
    return matchesCategory && matchesDifficulty;
  });

  function clearFilters() {
    setCategory("all");
    setDifficulty("all");
  }

  return (
    <PageShell>
      <PageHeader
        title="Prompt Bank"
        subtitle="Browse design challenges to practice with."
      />

      <div className="flex flex-col gap-3">
        <div className="flex flex-wrap items-end gap-4">
          <Select
            label="Category"
            value={category}
            onChange={(event) => setCategory(event.target.value)}
            options={CATEGORY_OPTIONS}
            className="w-full sm:w-52"
          />
          <Select
            label="Difficulty"
            value={difficulty}
            onChange={(event) => setDifficulty(event.target.value)}
            options={DIFFICULTY_OPTIONS}
            className="w-full sm:w-52"
          />
          {hasActiveFilters && (
            <Button variant="ghost" size="md" onClick={clearFilters}>
              Clear Filters
            </Button>
          )}
        </div>
        <p role="status" aria-live="polite" className="text-small text-neutral-500">
          Showing {filteredPrompts.length} of {mockPrompts.length} prompts
        </p>
      </div>

      {filteredPrompts.length === 0 ? (
        <EmptyState
          titleAs="h2"
          icon={<SearchX className="size-5" aria-hidden="true" />}
          title="No prompts match these filters"
          description="Try clearing one to see more challenges."
          action={
            <Button variant="secondary" onClick={clearFilters}>
              Clear Filters
            </Button>
          }
        />
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredPrompts.map((prompt) => (
            <PromptCard key={prompt.id} prompt={prompt} />
          ))}
        </div>
      )}
    </PageShell>
  );
}

function PromptCard({ prompt }) {
  return (
    <Card className="flex flex-col">
      <CardContent className="flex flex-1 flex-col gap-4">
        <div className="flex flex-wrap items-center gap-2">
          <Badge>{prompt.category}</Badge>
          <DifficultyBadge level={prompt.difficulty} />
        </div>
        <div className="flex flex-1 flex-col gap-1.5">
          <h2 className="text-h3 text-neutral-900">{prompt.title}</h2>
          <p className="text-body text-neutral-500">{prompt.description}</p>
        </div>
        <div className="flex items-center justify-between gap-3 pt-1">
          <span className="flex items-center gap-1.5 text-small text-neutral-500">
            <Clock className="size-4" aria-hidden="true" />
            {prompt.durationMinutes} min
          </span>
          <Button as={Link} to={`/practice?prompt=${prompt.id}`} size="sm">
            Start<span className="sr-only"> practicing “{prompt.title}”</span>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
