import { useEffect, useState } from "react";
import { Link, useLocation, useSearchParams } from "react-router-dom";
import { AlertTriangle, ClipboardList, RefreshCw, Sparkles } from "lucide-react";
import { PageShell, PageHeader } from "../components/layout";
import {
  Card,
  CardContent,
  Button,
  EmptyState,
  Skeleton,
  LoadingIndicator,
} from "../components/ui";
import { mockPrompts } from "../data/mock/prompts";
import { RUBRIC_CRITERIA, RATING_SCALE_LABELS } from "../data/rubric";
import { requestAiFeedback } from "../data/mock/aiFeedback";
import { cn } from "../lib/utils";

const MAX_SCORE = RUBRIC_CRITERIA.length * 5;

/**
 * AiFeedbackPage — shown after a self-review is submitted, once both the
 * user's self-scores and (mock, for now) AI scores are available. Reads
 * the self-review ratings from router state, since there's no backend
 * yet to persist and fetch them by attempt id.
 */
export default function AiFeedbackPage() {
  const [searchParams] = useSearchParams();
  const location = useLocation();
  const prompt = mockPrompts.find((item) => item.id === searchParams.get("prompt"));
  const selfRatings = location.state?.ratings;

  const [status, setStatus] = useState("loading"); // "loading" | "error" | "ready"
  const [feedback, setFeedback] = useState(null);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (!prompt || !selfRatings) return;
    let cancelled = false;

    requestAiFeedback()
      .then((data) => {
        if (cancelled) return;
        setFeedback(data);
        setStatus("ready");
      })
      .catch(() => {
        if (cancelled) return;
        setStatus("error");
      });

    return () => {
      cancelled = true;
    };
  }, [prompt, selfRatings, attempt]);

  if (!prompt || !selfRatings) {
    return (
      <PageShell>
        <PageHeader
          title="AI Feedback"
          subtitle="See how AI scoring compares to your self-review."
        />
        <EmptyState
          icon={<ClipboardList className="size-5" aria-hidden="true" />}
          title="No self-review found"
          description="Complete a self-review for a timed attempt first, then AI feedback will show up here."
          action={
            <Button as={Link} to="/prompts">
              Browse Prompt Bank
            </Button>
          }
        />
      </PageShell>
    );
  }

  const selfTotal = RUBRIC_CRITERIA.reduce(
    (sum, criterion) => sum + (selfRatings[criterion.id] || 0),
    0,
  );
  const aiTotal = feedback
    ? RUBRIC_CRITERIA.reduce((sum, criterion) => sum + (feedback.criteria[criterion.id]?.score || 0), 0)
    : 0;

  return (
    <PageShell>
      <PageHeader
        title="AI Feedback"
        subtitle={`“${prompt.title}” — how your self-review compares to AI scoring.`}
      />

      <p className="sr-only" role="status" aria-live="polite">
        {status === "loading" && "Scoring your attempt against the rubric…"}
        {status === "error" && "AI feedback failed to generate."}
        {status === "ready" && "AI feedback is ready."}
      </p>

      {status === "loading" && <FeedbackSkeleton />}

      {status === "error" && (
        <EmptyState
          icon={<AlertTriangle className="size-5" aria-hidden="true" />}
          title="We couldn't generate AI feedback"
          description="Something went wrong scoring your attempt against the rubric. Your self-review is safe — try again."
          action={
            <Button
              onClick={() => {
                setStatus("loading");
                setAttempt((n) => n + 1);
              }}
            >
              <RefreshCw className="size-4" aria-hidden="true" />
              Retry
            </Button>
          }
        />
      )}

      {status === "ready" && feedback && (
        <>
          <Card variant="gradient">
            <CardContent className="flex flex-col gap-5">
              <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-caption font-semibold text-white">
                <Sparkles className="size-3.5" aria-hidden="true" />
                AI Summary
              </span>
              <p className="max-w-2xl text-body-lg text-white">{feedback.summary}</p>
              <div className="flex flex-wrap gap-8 border-t border-white/15 pt-5">
                <ScoreTotal label="Your Self-Review" value={selfTotal} />
                <ScoreTotal label="AI Score" value={aiTotal} />
              </div>
            </CardContent>
          </Card>

          <div className="flex flex-col gap-4">
            {RUBRIC_CRITERIA.map((criterion) => (
              <CriterionComparisonCard
                key={criterion.id}
                criterion={criterion}
                selfScore={selfRatings[criterion.id]}
                aiScore={feedback.criteria[criterion.id]?.score}
                justification={feedback.criteria[criterion.id]?.justification}
              />
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Button as={Link} to="/dashboard">
              Back to Dashboard
            </Button>
            <Button as={Link} to="/progress" variant="secondary">
              View Progress
            </Button>
          </div>
        </>
      )}
    </PageShell>
  );
}

function ScoreTotal({ label, value }) {
  return (
    <div>
      <p className="text-small text-white/70">{label}</p>
      <p className="text-h2 text-white">
        {value}
        <span className="text-body-lg text-white/70"> / {MAX_SCORE}</span>
      </p>
    </div>
  );
}

function CriterionComparisonCard({ criterion, selfScore, aiScore, justification }) {
  return (
    <Card>
      <CardContent className="flex flex-col gap-4">
        <div>
          <h3 className="text-h3 text-neutral-900">{criterion.name}</h3>
          <p className="mt-1 text-body text-neutral-500">{criterion.question}</p>
        </div>
        <div className="flex flex-col gap-5 sm:flex-row sm:gap-10">
          <ScorePills label="Self" value={selfScore} tone="neutral" />
          <ScorePills label="AI" value={aiScore} tone="primary" />
        </div>
        <div className="flex items-start gap-2 rounded-lg bg-primary-50 p-3">
          <Sparkles className="mt-0.5 size-4 shrink-0 text-primary-600" aria-hidden="true" />
          <p className="text-small text-primary-900">{justification}</p>
        </div>
      </CardContent>
    </Card>
  );
}

/** Read-only 1-5 score display — same shape/size as the Self-Review
 * screen's rating pills, so the comparison reads clearly at a glance. */
function ScorePills({ label, value, tone }) {
  return (
    <div className="flex flex-col gap-1.5">
      <span className="text-small font-semibold text-neutral-500">{label}</span>
      <div className="flex items-center gap-1.5" aria-hidden="true">
        {[1, 2, 3, 4, 5].map((option) => (
          <span
            key={option}
            className={cn(
              "flex size-9 items-center justify-center rounded-full border text-small font-semibold",
              option === value
                ? tone === "primary"
                  ? "border-primary-600 bg-primary-600 text-white"
                  : "border-neutral-900 bg-neutral-900 text-white"
                : "border-neutral-200 text-neutral-400",
            )}
          >
            {option}
          </span>
        ))}
      </div>
      <span className="text-small font-medium text-neutral-700">
        {value} · {RATING_SCALE_LABELS[value]}
      </span>
    </div>
  );
}

function FeedbackSkeleton() {
  return (
    <div className="flex flex-col gap-4" aria-hidden="true">
      <Card>
        <CardContent className="flex flex-col gap-4">
          <Skeleton className="h-5 w-32 rounded-full" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-2/3" />
          <LoadingIndicator text="Scoring your attempt against the rubric…" className="pt-2" />
        </CardContent>
      </Card>
      {RUBRIC_CRITERIA.map((criterion) => (
        <Card key={criterion.id}>
          <CardContent className="flex flex-col gap-3">
            <Skeleton className="h-5 w-40" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-10 w-full max-w-sm" />
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
