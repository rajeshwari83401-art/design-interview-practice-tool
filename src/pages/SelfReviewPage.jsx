import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { ClipboardList } from "lucide-react";
import { PageShell, PageHeader } from "../components/layout";
import { Card, CardContent, Button, EmptyState, LoadingIndicator } from "../components/ui";
import { getPromptById } from "../lib/prompts";
import { saveSelfScores } from "../lib/attempts";
import { RUBRIC_CRITERIA, RATING_SCALE_LABELS } from "../data/rubric";

const MAX_SCORE = RUBRIC_CRITERIA.length * 5;

/**
 * SelfReviewPage — shown right after a timed attempt is submitted. The
 * user rates their own attempt against the five fixed rubric criteria
 * before moving on (self-review now, AI feedback later once the backend
 * is wired up).
 */
export default function SelfReviewPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const location = useLocation();
  const promptId = searchParams.get("prompt");
  const { attemptId, notesText, canvasImageBase64 } = location.state ?? {};

  const [prompt, setPrompt] = useState(null);
  const [promptLoading, setPromptLoading] = useState(true);
  const [ratings, setRatings] = useState({});
  const [isSaving, setIsSaving] = useState(false);
  const [saveError, setSaveError] = useState("");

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

  const ratedCount = Object.keys(ratings).length;
  const allRated = ratedCount === RUBRIC_CRITERIA.length;
  const total = RUBRIC_CRITERIA.reduce((sum, criterion) => sum + (ratings[criterion.id] || 0), 0);

  function handleRate(criterionId, value) {
    setRatings((prev) => ({ ...prev, [criterionId]: value }));
  }

  async function handleSubmitReview() {
    if (!allRated || isSaving) return;
    setIsSaving(true);
    setSaveError("");
    try {
      await saveSelfScores(attemptId, ratings);
      // The AI Feedback page's own effect is what actually calls the
      // generateAiFeedback Cloud Function — navigating there with this
      // state is what triggers it, and its existing loading state covers
      // the wait.
      navigate(`/practice/feedback?prompt=${prompt.id}`, {
        state: { ratings, attemptId, notesText, canvasImageBase64 },
      });
    } catch {
      setSaveError("Couldn't save your self-review. Check your connection and try again.");
      setIsSaving(false);
    }
  }

  if (promptLoading) {
    return (
      <PageShell>
        <PageHeader title="Self-Review" subtitle="Rate your own attempt against the rubric." />
        <div className="flex justify-center py-12">
          <LoadingIndicator text="Loading…" />
        </div>
      </PageShell>
    );
  }

  if (!prompt || !attemptId) {
    return (
      <PageShell>
        <PageHeader title="Self-Review" subtitle="Rate your own attempt against the rubric." />
        <EmptyState
          titleAs="h2"
          icon={<ClipboardList className="size-5" aria-hidden="true" />}
          title="No attempt to review"
          description="Submit a timed practice attempt first, then come back here to self-review it."
          action={
            <Button as={Link} to="/prompts">
              Browse Prompt Bank
            </Button>
          }
        />
      </PageShell>
    );
  }

  return (
    <PageShell>
      <PageHeader
        title="Self-Review"
        subtitle={`“${prompt.title}” — rate your own attempt on each criterion below.`}
      />

      <div className="sticky top-16 z-20 flex items-center justify-between gap-4 rounded-xl border border-neutral-100 bg-white/95 px-5 py-3 shadow-sm backdrop-blur">
        <span className="text-small font-medium text-neutral-500">
          {ratedCount} of {RUBRIC_CRITERIA.length} criteria rated
        </span>
        <p role="status" aria-live="polite" className="text-h3 text-neutral-900">
          {total}
          <span className="text-small font-medium text-neutral-500"> / {MAX_SCORE}</span>
        </p>
      </div>

      <div className="flex flex-col gap-4">
        {RUBRIC_CRITERIA.map((criterion) => (
          <CriterionCard
            key={criterion.id}
            criterion={criterion}
            value={ratings[criterion.id]}
            onChange={(value) => handleRate(criterion.id, value)}
          />
        ))}
      </div>

      <Card>
        <CardContent className="flex flex-col items-start gap-2">
          <Button
            size="lg"
            disabled={!allRated || isSaving}
            loading={isSaving}
            onClick={handleSubmitReview}
          >
            Submit Self-Review
          </Button>
          {!allRated && (
            <p className="text-small text-neutral-500">
              Rate all 5 criteria to submit — {RUBRIC_CRITERIA.length - ratedCount} left.
            </p>
          )}
          {saveError && (
            <p role="alert" className="text-caption font-medium text-danger-600">
              {saveError}
            </p>
          )}
        </CardContent>
      </Card>
    </PageShell>
  );
}

function CriterionCard({ criterion, value, onChange }) {
  const questionId = `${criterion.id}-question`;

  return (
    <Card>
      <CardContent>
        <fieldset aria-describedby={questionId}>
          <legend className="text-h3 text-neutral-900">{criterion.name}</legend>
          <p id={questionId} className="mt-1 mb-4 text-body text-neutral-500">
            {criterion.question}
          </p>
          <div className="flex flex-wrap items-center gap-2">
            {[1, 2, 3, 4, 5].map((option) => {
              const id = `${criterion.id}-${option}`;
              return (
                <div key={option}>
                  <input
                    type="radio"
                    id={id}
                    name={criterion.id}
                    value={option}
                    checked={value === option}
                    onChange={() => onChange(option)}
                    className="peer sr-only"
                  />
                  <label
                    htmlFor={id}
                    className="flex size-11 cursor-pointer items-center justify-center rounded-full border border-neutral-200 text-body font-semibold text-neutral-700 transition-colors peer-checked:border-neutral-900 peer-checked:bg-neutral-900! peer-checked:text-white peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-primary-600 hover:bg-neutral-50"
                  >
                    {option}
                    <span className="sr-only"> – {RATING_SCALE_LABELS[option]}</span>
                  </label>
                </div>
              );
            })}
          </div>
          <p className="mt-3 text-small font-medium text-neutral-700">
            {value ? `${value} · ${RATING_SCALE_LABELS[value]}` : "Not yet rated"}
          </p>
        </fieldset>
      </CardContent>
    </Card>
  );
}
