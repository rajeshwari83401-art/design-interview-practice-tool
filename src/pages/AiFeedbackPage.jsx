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
  CriterionComparisonCard,
  ScoreTotal,
} from "../components/ui";
import { getPromptById } from "../lib/prompts";
import { requestAiFeedback } from "../lib/aiFeedback";
import { RUBRIC_CRITERIA, MAX_SCORE, scoreTotal } from "../data/rubric";

/**
 * AiFeedbackPage — shown after a self-review is submitted, once both the
 * user's self-scores and (mock, for now) AI scores are available. Reads
 * the self-review ratings from router state, since there's no backend
 * yet to persist and fetch them by attempt id.
 */
export default function AiFeedbackPage() {
  const [searchParams] = useSearchParams();
  const location = useLocation();
  const promptId = searchParams.get("prompt");
  const { ratings: selfRatings, attemptId, notesText, canvasImageBase64 } = location.state ?? {};

  const [prompt, setPrompt] = useState(null);
  const [promptLoading, setPromptLoading] = useState(true);
  const [status, setStatus] = useState("loading"); // "loading" | "error" | "ready"
  const [feedback, setFeedback] = useState(null);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let cancelled = false;
    setPromptLoading(true);
    getPromptById(promptId)
      .then((data) => {
        if (cancelled) return;
        setPrompt(data);
        setPromptLoading(false);
      })
      .catch(() => {
        if (cancelled) return;
        setPrompt(null);
        setPromptLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [promptId]);

  useEffect(() => {
    if (!prompt || !selfRatings || !attemptId || !canvasImageBase64) return;
    let cancelled = false;

    requestAiFeedback({
      attemptId,
      promptTitle: prompt.title,
      promptDescription: prompt.description,
      notesText: notesText ?? "",
      canvasImageBase64,
    })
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
  }, [prompt, selfRatings, attemptId, canvasImageBase64, notesText, attempt]);

  if (promptLoading) {
    return (
      <PageShell>
        <PageHeader
          title="AI Feedback"
          subtitle="See how AI scoring compares to your self-review."
        />
        <FeedbackSkeleton />
      </PageShell>
    );
  }

  if (!prompt || !selfRatings || !attemptId || !canvasImageBase64) {
    return (
      <PageShell>
        <PageHeader
          title="AI Feedback"
          subtitle="See how AI scoring compares to your self-review."
        />
        <EmptyState
          titleAs="h2"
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

  const selfTotal = scoreTotal(selfRatings);
  const aiTotal = feedback ? scoreTotal(feedback.scores) : 0;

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
          titleAs="h2"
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
              <p className="max-w-2xl text-body-lg text-white">{feedback.overallSummary}</p>
              <div className="flex flex-wrap gap-8 border-t border-white/15 pt-5">
                <ScoreTotal label="Your Self-Review" value={selfTotal} max={MAX_SCORE} />
                <ScoreTotal label="AI Score" value={aiTotal} max={MAX_SCORE} />
              </div>
            </CardContent>
          </Card>

          <div className="flex flex-col gap-4">
            {RUBRIC_CRITERIA.map((criterion) => (
              <CriterionComparisonCard
                key={criterion.id}
                criterion={criterion}
                selfScore={selfRatings[criterion.id]}
                aiScore={feedback.scores[criterion.id]}
                justification={feedback.justifications[criterion.id]}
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
