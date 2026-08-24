import { useState } from "react";
import { Link } from "react-router-dom";
import {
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
} from "../components/ui";
import { TrendLineChart, BarChart, ChartDataTable } from "../components/charts";
import { mockAttempts } from "../data/mock/attempts";
import { cn } from "../lib/utils";

const SORT_COLUMNS = [
  { key: "promptTitle", label: "Prompt" },
  { key: "category", label: "Category" },
  { key: "order", label: "Date" },
  { key: "selfScore", label: "Self-Score" },
  { key: "aiScore", label: "AI-Score" },
];

export default function ProgressPage() {
  const [sortKey, setSortKey] = useState("order");
  const [sortDir, setSortDir] = useState("desc");

  if (mockAttempts.length === 0) {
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

  const totalAttempts = mockAttempts.length;
  const avgSelf = Math.round(
    mockAttempts.reduce((sum, a) => sum + a.selfScore, 0) / totalAttempts,
  );
  const avgAi = Math.round(mockAttempts.reduce((sum, a) => sum + a.aiScore, 0) / totalAttempts);

  const categoryTotals = {};
  for (const attempt of mockAttempts) {
    const bucket = categoryTotals[attempt.category] ?? { sum: 0, count: 0 };
    bucket.sum += attempt.score;
    bucket.count += 1;
    categoryTotals[attempt.category] = bucket;
  }
  const categoryAverages = Object.entries(categoryTotals).map(([category, { sum, count }]) => ({
    label: category,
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
      setSortDir(key === "order" ? "desc" : "asc");
    }
  }

  const sortedAttempts = [...mockAttempts].sort((a, b) => {
    const aValue = a[sortKey];
    const bValue = b[sortKey];
    const diff =
      typeof aValue === "string" ? aValue.localeCompare(bValue) : aValue - bValue;
    return sortDir === "asc" ? diff : -diff;
  });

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
            ariaLabel={`Self-score and AI-score by attempt across ${totalAttempts} attempts, self-score trending from ${mockAttempts[0].selfScore}% to ${mockAttempts[totalAttempts - 1].selfScore}%, AI score trending from ${mockAttempts[0].aiScore}% to ${mockAttempts[totalAttempts - 1].aiScore}%`}
            data={mockAttempts.map((a) => ({ label: a.date, self: a.selfScore, ai: a.aiScore }))}
            series={[
              { key: "self", label: "Self-Score", color: "var(--color-neutral-700)" },
              { key: "ai", label: "AI Score", color: "var(--color-primary-600)" },
            ]}
            valueSuffix="%"
          />
          <ChartDataTable
            caption="Self-score and AI-score by attempt"
            columns={["Date", "Self-Score", "AI-Score"]}
            rows={mockAttempts.map((a) => [a.date, `${a.selfScore}%`, `${a.aiScore}%`])}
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
              {sortedAttempts.map((attempt) => (
                <tr key={attempt.id} className="border-b border-neutral-50 last:border-0">
                  <td className="py-3 pr-4 text-small font-medium text-neutral-900">
                    {attempt.promptTitle}
                  </td>
                  <td className="py-3 pr-4">
                    <Badge>{attempt.category}</Badge>
                  </td>
                  <td className="py-3 pr-4 text-small whitespace-nowrap text-neutral-500">
                    {attempt.date}
                  </td>
                  <td className="py-3 pr-4 text-small text-neutral-700">{attempt.selfScore}%</td>
                  <td className="py-3 pr-4 text-small text-neutral-700">{attempt.aiScore}%</td>
                  <td className="py-3 text-right whitespace-nowrap">
                    <Link
                      to={`/progress/${attempt.id}`}
                      className="text-small font-semibold text-primary-600 hover:underline"
                    >
                      View<span className="sr-only"> details for {attempt.promptTitle}</span>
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
