import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AlertTriangle, Award, CalendarCheck, Flame, ListChecks, Sparkles, Timer } from "lucide-react";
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
  Skeleton,
} from "../components/ui";
import { CATEGORY_LABELS } from "../data/mock";
import { getPromptById } from "../lib/prompts";
import { getAttemptsForUser, getSelfScoreForAttempt, getAiFeedbackForAttempt } from "../lib/attempts";
import { scorePercent } from "../data/rubric";
import { formatShortDate } from "../lib/utils";
import { useAuth } from "../contexts/AuthContext";

const RECENT_ATTEMPTS_LIMIT = 5;

function monthKey(isoString) {
  const date = new Date(isoString);
  return `${date.getUTCFullYear()}-${date.getUTCMonth()}`;
}

function dayKey(isoString) {
  return new Date(isoString).toISOString().slice(0, 10);
}

// Reads straight off the attempt object rather than through
// getSelfScoreForAttempt(attempt.id): this runs over every attempt in
// the month/streak calculations below, and every attempt returned by
// getAttemptsForUser already carries its own `selfScores` field, so
// there's no need to re-fetch each attempt document individually here.
function selfScorePercent(attempt) {
  return attempt.selfScores ? scorePercent(attempt.selfScores) : 0;
}

function average(values) {
  return values.length ? Math.round(values.reduce((sum, v) => sum + v, 0) / values.length) : 0;
}

/** Distinct prompts attempted within `monthAttempts` that weren't already
 * attempted at some point in `priorAttempts` — "new prompts completed"
 * rather than a raw attempt count, so re-attempting the same prompt
 * doesn't inflate this stat. */
function distinctNewPromptCount(monthAttempts, priorAttempts) {
  const priorPromptIds = new Set(priorAttempts.map((a) => a.promptId));
  const seen = new Set();
  for (const attempt of monthAttempts) {
    if (!priorPromptIds.has(attempt.promptId)) seen.add(attempt.promptId);
  }
  return seen.size;
}

/** Consecutive calendar days with at least one attempt, counting back
 * from the most recent attempt on or before `asOfDate`. */
function currentStreakAsOf(attempts, asOfDate) {
  const days = new Set(
    attempts.filter((a) => new Date(a.timestamp) <= asOfDate).map((a) => dayKey(a.timestamp)),
  );
  if (days.size === 0) return 0;
  const mostRecentDay = [...days].sort().at(-1);
  let streak = 0;
  const cursor = new Date(`${mostRecentDay}T00:00:00Z`);
  while (days.has(cursor.toISOString().slice(0, 10))) {
    streak += 1;
    cursor.setUTCDate(cursor.getUTCDate() - 1);
  }
  return streak;
}

/**
 * Computes the four Dashboard stat cards from the user's real attempts
 * directly — nothing here is pre-baked. "This month / last month"
 * comparisons anchor to the real current date.
 */
function computeDashboardStats(attempts) {
  const now = new Date();
  const thisMonthKey = monthKey(now.toISOString());
  const lastMonth = new Date(now);
  lastMonth.setUTCMonth(lastMonth.getUTCMonth() - 1);
  const lastMonthKey = monthKey(lastMonth.toISOString());

  const thisMonthAttempts = attempts.filter((a) => monthKey(a.timestamp) === thisMonthKey);
  const lastMonthAttempts = attempts.filter((a) => monthKey(a.timestamp) === lastMonthKey);
  const attemptsBeforeThisMonth = attempts.filter((a) => monthKey(a.timestamp) !== thisMonthKey);
  const attemptsBeforeLastMonth = attempts.filter(
    (a) => monthKey(a.timestamp) !== thisMonthKey && monthKey(a.timestamp) !== lastMonthKey,
  );

  const avgThisMonth = average(thisMonthAttempts.map(selfScorePercent));
  const avgLastMonth = average(lastMonthAttempts.map(selfScorePercent));

  const oneWeekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
  const currentStreak = currentStreakAsOf(attempts, now);
  const streakOneWeekAgo = currentStreakAsOf(attempts, oneWeekAgo);

  const promptsThisMonth = distinctNewPromptCount(thisMonthAttempts, attemptsBeforeThisMonth);
  const promptsLastMonth = distinctNewPromptCount(lastMonthAttempts, attemptsBeforeLastMonth);

  return {
    attemptsThisMonth: {
      label: "Attempts This Month",
      value: thisMonthAttempts.length,
      delta: thisMonthAttempts.length - lastMonthAttempts.length,
      comparisonLabel: "vs last month",
    },
    averageScore: {
      label: "Average Score",
      value: `${avgThisMonth}%`,
      delta: avgThisMonth - avgLastMonth,
      deltaSuffix: "%",
      comparisonLabel: "vs last month",
    },
    currentStreak: {
      label: "Current Streak",
      value: `${currentStreak} day${currentStreak === 1 ? "" : "s"}`,
      delta: currentStreak - streakOneWeekAgo,
      comparisonLabel: "vs last week",
    },
    promptsCompleted: {
      label: "New Prompts This Month",
      value: promptsThisMonth,
      delta: promptsThisMonth - promptsLastMonth,
      comparisonLabel: "vs last month",
    },
  };
}

/** Joins a slice of attempts with their prompt title/category and score
 * percentages for display — the same join AttemptDetailPage and
 * ProgressPage do, just over a handful of "recent" rows instead of the
 * full history. */
async function buildRecentRows(attempts) {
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
        date: formatShortDate(attempt.timestamp),
        selfScorePercent: selfScore ? scorePercent(selfScore.scores) : 0,
        aiScorePercent: aiFeedback ? scorePercent(aiFeedback.scores) : 0,
      };
    }),
  );
}

/**
 * DashboardPage — the landing screen after login. Fetches the user's
 * real attempts on mount, then renders the populated layout or, for a
 * brand-new user with no attempts, a single empty state instead of a
 * grid of meaningless zeros.
 */
export default function DashboardPage() {
  const { user } = useAuth();
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [attempts, setAttempts] = useState([]);
  const [recentRows, setRecentRows] = useState([]);
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    let cancelled = false;
    setIsLoading(true);
    setHasError(false);

    getAttemptsForUser(user.id)
      .then(async (data) => {
        if (cancelled) return;
        setAttempts(data);
        const recent = [...data].reverse().slice(0, RECENT_ATTEMPTS_LIMIT);
        const rows = await buildRecentRows(recent);
        if (cancelled) return;
        setRecentRows(rows);
        setIsLoading(false);
      })
      .catch((error) => {
        if (cancelled) return;
        // Logged, not swallowed — a failed query (e.g. a missing
        // Firestore composite index) needs to look different from a
        // genuinely empty result, both to the user and to whoever's
        // debugging it in the console.
        console.error("Failed to load attempts for dashboard:", error);
        setAttempts([]);
        setRecentRows([]);
        setHasError(true);
        setIsLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [user.id, retryCount]);

  const isEmpty = attempts.length === 0;
  const stats = isEmpty ? null : computeDashboardStats(attempts);
  const firstName = user.name.split(" ")[0];

  return (
    <PageShell>
      <PageHeader
        title={`Welcome back, ${firstName}`}
        subtitle="Here's how your practice is going."
      />

      <p className="sr-only" role="status" aria-live="polite">
        {isLoading ? "Loading your dashboard…" : hasError ? "Dashboard failed to load." : "Dashboard loaded."}
      </p>

      {isLoading ? (
        <DashboardSkeleton />
      ) : hasError ? (
        <EmptyState
          titleAs="h2"
          icon={<AlertTriangle className="size-5" aria-hidden="true" />}
          title="Couldn't load your dashboard"
          description="Something went wrong fetching your attempts. Check the browser console for details, or try again."
          action={
            <Button variant="secondary" onClick={() => setRetryCount((count) => count + 1)}>
              Retry
            </Button>
          }
        />
      ) : isEmpty ? (
        <EmptyState
          titleAs="h2"
          icon={<Timer className="size-5" aria-hidden="true" />}
          title="No attempts yet"
          description="Start your first timed practice to see your stats and history here."
          action={
            <Button as={Link} to="/prompts">
              Start Practice
            </Button>
          }
        />
      ) : (
        <>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <StatCard
              to="/progress"
              variant="gradient"
              icon={<CalendarCheck className="size-4" aria-hidden="true" />}
              {...stats.attemptsThisMonth}
            />
            <StatCard
              to="/progress"
              icon={<Award className="size-4" aria-hidden="true" />}
              {...stats.averageScore}
            />
            <StatCard
              to="/progress"
              icon={<Flame className="size-4" aria-hidden="true" />}
              {...stats.currentStreak}
            />
            <StatCard
              to="/progress"
              icon={<ListChecks className="size-4" aria-hidden="true" />}
              {...stats.promptsCompleted}
            />
          </div>

          <RecentAttemptsCard rows={recentRows} />

          <StartPracticeCta />
        </>
      )}
    </PageShell>
  );
}

function DashboardSkeleton() {
  return (
    <div className="flex flex-col gap-8" aria-hidden="true">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <Card key={index}>
            <CardContent className="flex flex-col gap-4">
              <div className="flex items-start justify-between">
                <Skeleton className="h-4 w-24" />
                <Skeleton className="size-9 rounded-full" />
              </div>
              <Skeleton className="h-9 w-16" />
              <Skeleton className="h-5 w-28 rounded-full" />
            </CardContent>
          </Card>
        ))}
      </div>
      <Card>
        <CardContent className="flex flex-col gap-3">
          <Skeleton className="mb-1 h-5 w-40" />
          {Array.from({ length: 5 }).map((_, index) => (
            <Skeleton key={index} className="h-12 w-full" />
          ))}
        </CardContent>
      </Card>
    </div>
  );
}

function RecentAttemptsCard({ rows }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Attempts</CardTitle>
        <CardSubtitle>Your last {rows.length} timed sessions</CardSubtitle>
      </CardHeader>
      <CardContent className="overflow-x-auto">
        <table className="w-full min-w-[640px] border-collapse text-left">
          <thead>
            <tr className="border-b border-neutral-100">
              <th scope="col" className="py-2.5 pr-4 text-caption font-semibold text-neutral-500">
                Prompt
              </th>
              <th scope="col" className="py-2.5 pr-4 text-caption font-semibold text-neutral-500">
                Category
              </th>
              <th scope="col" className="py-2.5 pr-4 text-caption font-semibold text-neutral-500">
                Date
              </th>
              <th scope="col" className="py-2.5 pr-4 text-caption font-semibold text-neutral-500">
                Self-Score
              </th>
              <th scope="col" className="py-2.5 pr-4 text-caption font-semibold text-neutral-500">
                AI Score
              </th>
              <th scope="col" className="py-2.5 text-caption font-semibold text-neutral-500">
                <span className="sr-only">Actions</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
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
  );
}

function StartPracticeCta() {
  return (
    <Card className="border-2 border-primary-100">
      <CardContent className="flex flex-col items-center gap-4 text-center sm:flex-row sm:justify-between sm:text-left">
        <div className="flex flex-col items-center gap-3 sm:flex-row sm:gap-4">
          <span
            aria-hidden="true"
            className="flex size-11 shrink-0 items-center justify-center rounded-full bg-primary-50 text-primary-600"
          >
            <Sparkles className="size-5" />
          </span>
          <div className="flex flex-col gap-1">
            <CardTitle>Ready for your next challenge?</CardTitle>
            <CardSubtitle>
              Pick a prompt from the Prompt Bank and start a timed session.
            </CardSubtitle>
          </div>
        </div>
        <Button as={Link} to="/prompts" size="lg" className="shrink-0">
          Start Practice
        </Button>
      </CardContent>
    </Card>
  );
}
