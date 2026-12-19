import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, FileQuestion, Sparkles } from "lucide-react";
import { PageShell, PageHeader } from "../components/layout";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  Badge,
  DifficultyBadge,
  Button,
  EmptyState,
  LoadingIndicator,
  CriterionComparisonCard,
  ScoreTotal,
} from "../components/ui";
import { CATEGORY_LABELS } from "../data/mock";
import { getPromptById } from "../lib/prompts";
import { getAttemptById, getSelfScoreForAttempt, getAiFeedbackForAttempt } from "../lib/attempts";
import { RUBRIC_CRITERIA, MAX_SCORE, scoreTotal } from "../data/rubric";
import { formatShortDate } from "../lib/utils";

const PLACEHOLDER_CANVAS_SVG = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 300">
  <rect width="480" height="300" fill="#ffffff"/>
  <rect x="1" y="1" width="478" height="298" fill="none" stroke="#E1E1EA" stroke-width="2"/>
  <rect x="24" y="24" width="432" height="36" rx="6" fill="none" stroke="#A3A3B5" stroke-width="2"/>
  <circle cx="44" cy="42" r="6" fill="none" stroke="#A3A3B5" stroke-width="2"/>
  <rect x="64" y="36" width="120" height="12" rx="2" fill="none" stroke="#A3A3B5" stroke-width="2"/>
  <rect x="24" y="76" width="100" height="200" rx="6" fill="none" stroke="#A3A3B5" stroke-width="2"/>
  <rect x="40" y="96" width="68" height="10" rx="2" fill="#E1E1EA"/>
  <rect x="40" y="116" width="68" height="10" rx="2" fill="#E1E1EA"/>
  <rect x="40" y="136" width="68" height="10" rx="2" fill="#E1E1EA"/>
  <rect x="140" y="76" width="316" height="90" rx="6" fill="none" stroke="#5B4FE8" stroke-width="2.5"/>
  <rect x="160" y="96" width="140" height="14" rx="2" fill="#5B4FE8" fill-opacity="0.15"/>
  <rect x="160" y="120" width="220" height="10" rx="2" fill="#E1E1EA"/>
  <rect x="160" y="138" width="180" height="10" rx="2" fill="#E1E1EA"/>
  <rect x="140" y="182" width="150" height="94" rx="6" fill="none" stroke="#A3A3B5" stroke-width="2"/>
  <rect x="306" y="182" width="150" height="94" rx="6" fill="none" stroke="#A3A3B5" stroke-width="2"/>
  <path d="M320 300 q40 -60 60 -10" fill="none" stroke="#5B4FE8" stroke-width="2" stroke-linecap="round"/>
  <path d="M410 210 l14 -10 l-4 16 z" fill="#5B4FE8"/>
</svg>
`.trim();

const PLACEHOLDER_CANVAS_SRC = `data:image/svg+xml,${encodeURIComponent(PLACEHOLDER_CANVAS_SVG)}`;

/**
 * AttemptDetailPage — a read-only combined view of one past attempt:
 * the original prompt, the canvas snapshot, notes, and both self-review
 * and AI-feedback scores, using the same score-display components as
 * the Self-Review and AI Feedback screens for consistency. Reachable
 * from the Dashboard's and Progress's history tables.
 */
export default function AttemptDetailPage() {
  const { attemptId } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const [canvasLoadFailed, setCanvasLoadFailed] = useState(false);

  const [isLoading, setIsLoading] = useState(true);
  const [attempt, setAttempt] = useState(null);
  const [prompt, setPrompt] = useState(null);
  const [selfScore, setSelfScore] = useState(null);
  const [aiFeedback, setAiFeedback] = useState(null);

  useEffect(() => {
    let cancelled = false;
    setIsLoading(true);

    getAttemptById(attemptId)
      .then(async (attemptData) => {
        if (cancelled) return;
        setAttempt(attemptData);
        if (!attemptData) {
          setIsLoading(false);
          return;
        }
        const [promptData, selfScoreData, aiFeedbackData] = await Promise.all([
          getPromptById(attemptData.promptId),
          getSelfScoreForAttempt(attemptData.id),
          getAiFeedbackForAttempt(attemptData.id),
        ]);
        if (cancelled) return;
        setPrompt(promptData);
        setSelfScore(selfScoreData);
        setAiFeedback(aiFeedbackData);
        setIsLoading(false);
      })
      .catch((error) => {
        if (cancelled) return;
        console.error("Failed to load attempt detail:", error);
        setAttempt(null);
        setIsLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [attemptId]);

  function handleBack() {
    // location.key is "default" when there's no in-app history to return
    // to (e.g. a direct link or a page refresh) — fall back to Progress
    // instead of navigating away from the app entirely.
    if (location.key !== "default") {
      navigate(-1);
    } else {
      navigate("/progress");
    }
  }

  if (isLoading) {
    return (
      <PageShell>
        <PageHeader title="Attempt" subtitle="Loading this attempt…" />
        <div className="flex justify-center py-12">
          <LoadingIndicator text="Loading attempt…" />
        </div>
      </PageShell>
    );
  }

  if (!attempt) {
    return (
      <PageShell>
        <PageHeader title="Attempt Not Found" subtitle="We couldn't find that attempt." />
        <EmptyState
          titleAs="h2"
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

  const selfTotal = selfScore ? scoreTotal(selfScore.scores) : 0;
  const aiTotal = aiFeedback ? scoreTotal(aiFeedback.scores) : 0;

  return (
    <PageShell>
      <button
        type="button"
        onClick={handleBack}
        className="inline-flex w-fit items-center gap-1.5 rounded-sm text-small font-semibold text-neutral-500 hover:text-neutral-900"
      >
        <ArrowLeft className="size-4" aria-hidden="true" />
        Back
      </button>

      <PageHeader
        title={prompt?.title ?? "Untitled attempt"}
        subtitle={`Attempt from ${formatShortDate(attempt.timestamp)}`}
      />

      <Card>
        <CardHeader>
          <CardTitle>Original Prompt</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-3">
          {prompt ? (
            <>
              <div className="flex flex-wrap items-center gap-2">
                <Badge>{CATEGORY_LABELS[prompt.category]}</Badge>
                <DifficultyBadge level={prompt.difficulty} />
              </div>
              <p className="text-body text-neutral-700">{prompt.description}</p>
            </>
          ) : (
            <p className="text-body text-neutral-700">
              This attempt's original prompt is no longer in the Prompt Bank, so its full brief
              isn't available.
            </p>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Canvas Snapshot</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-2 canvas-container">
          <img
            src={canvasLoadFailed ? PLACEHOLDER_CANVAS_SRC : attempt.canvasSnapshotUrl}
            onError={() => setCanvasLoadFailed(true)}
            alt={`Whiteboard sketch of the design solution for "${prompt?.title ?? "this attempt"}"`}
            className="w-full rounded-lg border border-neutral-200"
          />
          {canvasLoadFailed && (
            <p className="text-caption text-neutral-500">
              The original canvas snapshot couldn't be loaded — showing a placeholder instead.
            </p>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Notes</CardTitle>
        </CardHeader>
        <CardContent className="notes-container">
          <p className="text-body whitespace-pre-wrap text-neutral-700">
            {attempt.notesText || "No notes were added for this attempt."}
          </p>
        </CardContent>
      </Card>

      {aiFeedback && (
        <Card variant="gradient">
          <CardContent className="flex flex-col gap-5">
            <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-caption font-semibold text-white">
              <Sparkles className="size-3.5" aria-hidden="true" />
              AI Summary
            </span>
            <p className="max-w-2xl text-body-lg text-white">{aiFeedback.overallSummary}</p>
            <div className="flex flex-wrap gap-8 border-t border-white/15 pt-5">
              <ScoreTotal label="Self-Review" value={selfTotal} max={MAX_SCORE} />
              <ScoreTotal label="AI Score" value={aiTotal} max={MAX_SCORE} />
            </div>
          </CardContent>
        </Card>
      )}

      {selfScore && aiFeedback && (
        <div className="flex flex-col gap-4">
          {RUBRIC_CRITERIA.map((criterion) => (
            <CriterionComparisonCard
              key={criterion.id}
              criterion={criterion}
              selfScore={selfScore.scores[criterion.id]}
              aiScore={aiFeedback.scores[criterion.id]}
              justification={aiFeedback.justifications[criterion.id]}
            />
          ))}
        </div>
      )}
    </PageShell>
  );
}
