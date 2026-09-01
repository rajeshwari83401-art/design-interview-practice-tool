import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  AlertTriangle,
  ArrowDown,
  ArrowUp,
  ArrowUpDown,
  Award,
  ClipboardList,
  Sparkles,
  TrendingUp,
  Trophy,
} from "lucide-react";
import { PageShell, PageHeader } from "../components/layout";
import {
  StatCard,
  Card,
  CardHeader,
  CardTitle,
  CardSubtitle,
  CardContent,
  Badge,
  Button,
  EmptyState,
  LoadingIndicator,
} from "../components/ui";
import { TrendLineChart, BarChart, ChartDataTable } from "../components/charts";
import { CATEGORY_LABELS } from "../data/mock";
import { getPromptById } from "../lib/prompts";
import { getAttemptsForUser, getSelfScoreForAttempt, getAiFeedbackForAttempt } from "../lib/attempts";
import { scorePercent } from "../data/rubric";
import { formatShortDate, cn } from "../lib/utils";
import { useAuth } from "../contexts/AuthContext";

const SORT_COLUMNS = [
  { key: "promptTitle", label: "Prompt" },
  { key: "category", label: "Category" },
  { key: "timestamp", label: "Date" },
  { key: "selfScorePercent", label: "Self-Score" },
  { key: "aiScorePercent", label: "AI-Score" },
];

/** Attempt rows joined with their prompt and score records — each
 * attempt document only carries ids, so its title/category and score
 * percentages are looked up through the real Firestore-backed helpers. */
async function buildRows(attempts) {
  return Promise.all(
    attempts.map(async (attempt) => {
      const [prompt, selfScore, aiFeedback] = await Promise.all([
        getPromptById(attempt.promptId),
        getSelfScoreForAttempt(attempt.id),
        getAiFeedbackForAttempt(attempt.id),
      ]);
      return {
        id: attempt.id,
        promptTitle: prompt?.title ?? "Untitled prompt",
        category: prompt?.category ?? "web",
        timestamp: attempt.timestamp,
        date: formatShortDate(attempt.timestamp),
        selfScorePercent: selfScore ? scorePercent(selfScore.scores) : 0,
        aiScorePercent: aiFeedback ? scorePercent(aiFeedback.scores) : 0,
      };
    }),
  );
}

export default function ProgressPage() {
  const { user } = useAuth();
  const [sortKey, setSortKey] = useState("timestamp");
  const [sortDir, setSortDir] = useState("desc");
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [rows, setRows] = useState([]);
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    let cancelled = false;
    setIsLoading(true);
    setHasError(false);

    getAttemptsForUser(user.id)
      .then(async (attempts) => {
        if (cancelled) return;
        const builtRows = await buildRows(attempts);
        if (cancelled) return;
        setRows(builtRows);
        setIsLoading(false);
      })
      .catch((error) => {
        if (cancelled) return;
        // Logged, not swallowed — a failed query (e.g. a missing
        // Firestore composite index) needs to look different from a
        // genuinely empty result, both to the user and to whoever's
        // debugging it in the console.
        console.error("Failed to load attempts for progress page:", error);
        setRows([]);
        setHasError(true);
        setIsLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [user.id, retryCount]);

  if (isLoading) {
    return (
      <PageShell>
        <PageHeader
          title="Progress"
          subtitle="Track how your self-review and AI scores trend over time."
        />
        <div className="flex justify-center py-12">
          <LoadingIndicator text="Loading your progress…" />
        </div>
      </PageShell>
    );
  }

  if (hasError) {
    return (
      <PageShell>
        <PageHeader
          title="Progress"
          subtitle="Track how your self-review and AI scores trend over time."
        />
        <EmptyState
          titleAs="h2"
          icon={<AlertTriangle className="size-5" aria-hidden="true" />}
          title="Couldn't load your progress"
          description="Something went wrong fetching your attempts. Check the browser console for details, or try again."
          action={
            <Button variant="secondary" onClick={() => setRetryCount((count) => count + 1)}>
              Retry
            </Button>
          }
        />
      </PageShell>
    );
  }

  if (rows.length === 0) {
    return (
      <PageShell>
        <PageHeader
          title="Progress"
          subtitle="Track how your self-review and AI scores trend over time."
        />
        <EmptyState
          titleAs="h2"
          icon={<TrendingUp className="size-5" aria-hidden="true" />}
          title="No progress to show yet"
          description="Complete a timed practice attempt to start building your score history and trends here."
          action={
            <Button as={Link} to="/prompts">
              Start Practice
            </Button>
          }
        />
      </PageShell>
    );
  }

  const totalAttempts = rows.length;
  const avgSelf = Math.round(rows.reduce((sum, r) => sum + r.selfScorePercent, 0) / totalAttempts);
  const avgAi = Math.round(rows.reduce((sum, r) => sum + r.aiScorePercent, 0) / totalAttempts);

  const categoryTotals = {};
  for (const row of rows) {
    const bucket = categoryTotals[row.category] ?? { sum: 0, count: 0 };
    bucket.sum += row.selfScorePercent;
    bucket.count += 1;
    categoryTotals[row.category] = bucket;
  }
  const categoryAverages = Object.entries(categoryTotals).map(([category, { sum, count }]) => ({
    category,
    label: CATEGORY_LABELS[category] ?? category,
    value: Math.round(sum / count),
  }));
  const bestCategory = categoryAverages.reduce(
    (best, entry) => (entry.value > best.value ? entry : best),
    categoryAverages[0],
  );

  function handleSort(key) {
    if (sortKey === key) {
      setSortDir((direction) => (direction === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(key);
      setSortDir(key === "timestamp" ? "desc" : "asc");
    }
  }

  const sortedRows = [...rows].sort((a, b) => {
    const aValue = a[sortKey];
    const bValue = b[sortKey];
    const diff = typeof aValue === "string" ? aValue.localeCompare(bValue) : aValue - bValue;
    return sortDir === "asc" ? diff : -diff;
  });

  const chronologicalRows = [...rows].sort((a, b) => a.timestamp.localeCompare(b.timestamp));

  return (
    <PageShell>
      <PageHeader
        title="Progress"
        subtitle="Track how your self-review and AI scores trend over time."
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          variant="gradient"
          label="Total Attempts"
          value={totalAttempts}
          icon={<ClipboardList className="size-4" aria-hidden="true" />}
        />
        <StatCard
          label="Average Self-Score"
          value={`${avgSelf}%`}
          icon={<Award className="size-4" aria-hidden="true" />}
        />
        <StatCard
          label="Average AI-Score"
          value={`${avgAi}%`}
          icon={<Sparkles className="size-4" aria-hidden="true" />}
        />
        <StatCard
          label="Best Category"
          value={bestCategory.label}
          icon={<Trophy className="size-4" aria-hidden="true" />}
        />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Self-Score vs AI-Score</CardTitle>
          <CardSubtitle>How your own ratings compare to AI scoring over time</CardSubtitle>
        </CardHeader>
        <CardContent>
          <TrendLineChart
            ariaLabel={`Self-score and AI-score by attempt across ${totalAttempts} attempts, self-score trending from ${chronologicalRows[0].selfScorePercent}% to ${chronologicalRows[totalAttempts - 1].selfScorePercent}%, AI score trending from ${chronologicalRows[0].aiScorePercent}% to ${chronologicalRows[totalAttempts - 1].aiScorePercent}%`}
            data={chronologicalRows.map((r) => ({ label: r.date, self: r.selfScorePercent, ai: r.aiScorePercent }))}
            series={[
              { key: "self", label: "Self-Score", color: "var(--color-neutral-700)" },
              { key: "ai", label: "AI Score", color: "var(--color-primary-600)" },
            ]}
            valueSuffix="%"
          />
          <ChartDataTable
            caption="Self-score and AI-score by attempt"
            columns={["Date", "Self-Score", "AI-Score"]}
            rows={chronologicalRows.map((r) => [r.date, `${r.selfScorePercent}%`, `${r.aiScorePercent}%`])}
          />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Average Score by Category</CardTitle>
          <CardSubtitle>Where you're strongest, and where to focus next</CardSubtitle>
        </CardHeader>
        <CardContent>
          <BarChart
            ariaLabel={`Average score by category across ${categoryAverages.length} categories, best category ${bestCategory.label} at ${bestCategory.value}%`}
            data={categoryAverages}
            valueSuffix="%"
          />
          <ChartDataTable
            caption="Average score by category"
            columns={["Category", "Average Score"]}
            rows={categoryAverages.map((c) => [c.label, `${c.value}%`])}
          />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Attempt History</CardTitle>
          <CardSubtitle>Every timed practice attempt, sortable by any column</CardSubtitle>
        </CardHeader>
        <CardContent className="overflow-x-auto">
          <table className="w-full min-w-[720px] border-collapse text-left">
            <thead>
              <tr className="border-b border-neutral-100">
                {SORT_COLUMNS.map((column) => (
                  <SortableHeader
                    key={column.key}
                    column={column}
                    sortKey={sortKey}
                    sortDir={sortDir}
                    onSort={handleSort}
                  />
                ))}
                <th scope="col" className="py-2.5 text-caption font-semibold text-neutral-500">
                  <span className="sr-only">Actions</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {sortedRows.map((row) => (
                <tr key={row.id} className="border-b border-neutral-50 last:border-0">
                  <td className="py-3 pr-4 text-small font-medium text-neutral-900">
                    {row.promptTitle}
                  </td>
                  <td className="py-3 pr-4">
                    <Badge>{CATEGORY_LABELS[row.category] ?? row.category}</Badge>
                  </td>
                  <td className="py-3 pr-4 text-small whitespace-nowrap text-neutral-500">
                    {row.date}
                  </td>
                  <td className="py-3 pr-4 text-small text-neutral-700">{row.selfScorePercent}%</td>
                  <td className="py-3 pr-4 text-small text-neutral-700">{row.aiScorePercent}%</td>
                  <td className="py-3 text-right whitespace-nowrap">
                    <Link
                      to={`/progress/${row.id}`}
                      className="text-small font-semibold text-primary-600 hover:underline"
                    >
                      View<span className="sr-only"> details for {row.promptTitle}</span>
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </PageShell>
  );
}

function SortableHeader({ column, sortKey, sortDir, onSort }) {
  const isActive = sortKey === column.key;
  const ariaSort = isActive ? (sortDir === "asc" ? "ascending" : "descending") : "none";
  const Icon = isActive ? (sortDir === "asc" ? ArrowUp : ArrowDown) : ArrowUpDown;

  return (
    <th
      scope="col"
      aria-sort={ariaSort}
      className="py-2.5 pr-4 text-caption font-semibold text-neutral-500"
    >
      <button
        type="button"
        onClick={() => onSort(column.key)}
        className="inline-flex items-center gap-1 rounded-sm hover:text-neutral-900"
      >
        {column.label}
        <Icon
          className={cn("size-3.5", isActive ? "text-neutral-700" : "text-neutral-500")}
          aria-hidden="true"
        />
      </button>
    </th>
  );
}
