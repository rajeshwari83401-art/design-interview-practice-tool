import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Award, CalendarCheck, Flame, ListChecks, Sparkles, Timer } from "lucide-react";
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
import { mockUser } from "../data/mock/user";
import { mockAttempts } from "../data/mock/attempts";
import { mockDashboardStats } from "../data/mock/dashboardStats";

const RECENT_ATTEMPTS_LIMIT = 5;

/**
 * DashboardPage — the landing screen after login. Simulates a brief data
 * fetch on mount so the loading skeleton is visible every time the route
 * loads, then renders the populated layout or, for a brand-new user with
 * no attempts, a single empty state instead of a grid of meaningless zeros.
 */
export default function DashboardPage() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 700);
    return () => clearTimeout(timer);
  }, []);

  const attempts = mockAttempts;
  const isEmpty = attempts.length === 0;
  const recentAttempts = [...attempts].reverse().slice(0, RECENT_ATTEMPTS_LIMIT);
  const firstName = mockUser.name.split(" ")[0];

  return (
    <PageShell>
      <PageHeader
        title={`Welcome back, ${firstName}`}
        subtitle="Here's how your practice is going."
      />

      <p className="sr-only" role="status" aria-live="polite">
        {isLoading ? "Loading your dashboard…" : "Dashboard loaded."}
      </p>

      {isLoading ? (
        <DashboardSkeleton />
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
              {...mockDashboardStats.attemptsThisMonth}
            />
            <StatCard
              to="/progress"
              icon={<Award className="size-4" aria-hidden="true" />}
              {...mockDashboardStats.averageScore}
            />
            <StatCard
              to="/progress"
              icon={<Flame className="size-4" aria-hidden="true" />}
              {...mockDashboardStats.currentStreak}
            />
            <StatCard
              to="/progress"
              icon={<ListChecks className="size-4" aria-hidden="true" />}
              {...mockDashboardStats.promptsCompleted}
            />
          </div>

          <RecentAttemptsCard attempts={recentAttempts} />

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

function RecentAttemptsCard({ attempts }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Attempts</CardTitle>
        <CardSubtitle>Your last {attempts.length} timed sessions</CardSubtitle>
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
            {attempts.map((attempt) => (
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
