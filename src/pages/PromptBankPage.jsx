import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { SearchX } from "lucide-react";
import { PageShell, PageHeader } from "../components/layout";
import {
  Card,
  CardContent,
  Badge,
  DifficultyBadge,
  Button,
  Select,
  Skeleton,
  EmptyState,
} from "../components/ui";
import { CATEGORIES, CATEGORY_LABELS, DIFFICULTIES, DIFFICULTY_LABELS } from "../data/mock";
import { getAllPrompts } from "../lib/prompts";

const CATEGORY_OPTIONS = [
  { value: "all", label: "All Categories" },
  ...CATEGORIES.map((value) => ({ value, label: CATEGORY_LABELS[value] })),
];

const DIFFICULTY_OPTIONS = [
  { value: "all", label: "All Difficulties" },
  ...DIFFICULTIES.map((value) => ({ value, label: DIFFICULTY_LABELS[value] })),
];

/**
 * PromptBankPage — browse and filter design challenges before starting a
 * timed practice session.
 */
export default function PromptBankPage() {
  const [category, setCategory] = useState("all");
  const [difficulty, setDifficulty] = useState("all");
  const [prompts, setPrompts] = useState([]);
  const [status, setStatus] = useState("loading"); // "loading" | "error" | "ready"
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    let cancelled = false;
    setStatus("loading");

    getAllPrompts()
      .then((data) => {
        if (cancelled) return;
        setPrompts(data);
        setStatus("ready");
      })
      .catch(() => {
        if (cancelled) return;
        setStatus("error");
      });

    return () => {
      cancelled = true;
    };
  }, [retryCount]);

  const hasActiveFilters = category !== "all" || difficulty !== "all";

  // Filtering happens client-side against the full prompt list, fetched
  // once on mount, rather than as separate Firestore where() queries per
  // filter change: the collection is small and bounded (24 prompts) and
  // both filters can be active together, which would otherwise need a
  // composite Firestore index — fetching once keeps filtering instant
  // and avoids a network round-trip every time a Select changes.
  const filteredPrompts = prompts.filter((prompt) => {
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
        {status === "ready" && (
          <p role="status" aria-live="polite" className="text-small text-neutral-500">
            Showing {filteredPrompts.length} of {prompts.length} prompts
          </p>
        )}
      </div>

      {status === "loading" ? (
        <PromptBankSkeleton />
      ) : status === "error" ? (
        <EmptyState
          titleAs="h2"
          icon={<SearchX className="size-5" aria-hidden="true" />}
          title="Couldn't load prompts"
          description="Something went wrong loading the prompt bank. Please try again."
          action={
            <Button variant="secondary" onClick={() => setRetryCount((count) => count + 1)}>
              Retry
            </Button>
          }
        />
      ) : filteredPrompts.length === 0 ? (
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

function PromptBankSkeleton() {
  return (
    <div
      className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
      aria-hidden="true"
    >
      {Array.from({ length: 6 }).map((_, index) => (
        <Card key={index}>
          <CardContent className="flex flex-col gap-4">
            <div className="flex items-center gap-2">
              <Skeleton className="h-5 w-16 rounded-full" />
              <Skeleton className="h-5 w-14 rounded-full" />
            </div>
            <div className="flex flex-col gap-2">
              <Skeleton className="h-5 w-3/4" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-2/3" />
            </div>
            <div className="flex justify-end">
              <Skeleton className="h-8 w-16 rounded-full" />
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

function PromptCard({ prompt }) {
  return (
    <Card className="flex flex-col">
      <CardContent className="flex flex-1 flex-col gap-4">
        <div className="flex flex-wrap items-center gap-2">
          <Badge>{CATEGORY_LABELS[prompt.category]}</Badge>
          <DifficultyBadge level={prompt.difficulty} />
        </div>
        <div className="flex flex-1 flex-col gap-1.5">
          <h2 className="text-h3 text-neutral-900">{prompt.title}</h2>
          <p className="text-body text-neutral-500">{prompt.description}</p>
        </div>
        <div className="flex items-center justify-end gap-3 pt-1">
          <Button as={Link} to={`/practice?prompt=${prompt.id}`} size="sm">
            Start<span className="sr-only"> practicing “{prompt.title}”</span>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
