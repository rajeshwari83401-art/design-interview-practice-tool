import { Link, useParams } from "react-router-dom";
import { ArrowLeft, FileQuestion } from "lucide-react";
import { PageShell, PageHeader } from "../components/layout";
import { Card, CardContent, Badge, Button, EmptyState } from "../components/ui";
import { mockAttempts } from "../data/mock/attempts";

/**
 * AttemptDetailPage — a read-only look at one past attempt, linked from
 * the Dashboard and Progress history tables. Historical attempts only
 * carry an overall self-score/AI-score in the mock data (not a
 * per-criterion breakdown), so this stays a summary view for now.
 */
export default function AttemptDetailPage() {
  const { attemptId } = useParams();
  const attempt = mockAttempts.find((item) => item.id === attemptId);

  if (!attempt) {
    return (
      <PageShell>
        <PageHeader title="Attempt Not Found" subtitle="We couldn't find that attempt." />
        <EmptyState
          icon={<FileQuestion className="size-5" aria-hidden="true" />}
          title="Attempt not found"
          description="This attempt may have been removed, or the link you followed is out of date."
          action={
            <Button as={Link} to="/progress">
              Back to Progress
            </Button>
          }
        />
      </PageShell>
    );
  }

  return (
    <PageShell>
      <Link
        to="/progress"
        className="inline-flex w-fit items-center gap-1.5 text-small font-semibold text-neutral-500 hover:text-neutral-900"
      >
        <ArrowLeft className="size-4" aria-hidden="true" />
        Back to Progress
      </Link>

      <PageHeader title={attempt.promptTitle} subtitle={`Attempt from ${attempt.date}`} />

      <Card>
        <CardContent className="flex flex-col gap-6">
          <div className="flex flex-wrap items-center gap-2">
            <Badge>{attempt.category}</Badge>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div>
              <p className="text-small font-medium text-neutral-500">Self-Score</p>
              <p className="text-h1 text-neutral-900">{attempt.selfScore}%</p>
            </div>
            <div>
              <p className="text-small font-medium text-neutral-500">AI Score</p>
              <p className="text-h1 text-neutral-900">{attempt.aiScore}%</p>
            </div>
          </div>

          <p className="text-body text-neutral-500">
            A per-criterion rubric breakdown isn't available for past attempts yet — that level
            of detail is saved for attempts scored after AI feedback is fully wired up.
          </p>
        </CardContent>
      </Card>
    </PageShell>
  );
}
