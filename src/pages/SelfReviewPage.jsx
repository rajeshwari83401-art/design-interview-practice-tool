import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { CheckCircle2, ClipboardList } from "lucide-react";
import { PageShell, PageHeader } from "../components/layout";
import { Card, CardContent, Button, EmptyState } from "../components/ui";
import { mockPrompts } from "../data/mock/prompts";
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
  const prompt = mockPrompts.find((item) => item.id === searchParams.get("prompt"));

  const [ratings, setRatings] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const ratedCount = Object.keys(ratings).length;
  const allRated = ratedCount === RUBRIC_CRITERIA.length;
  const total = RUBRIC_CRITERIA.reduce((sum, criterion) => sum + (ratings[criterion.id] || 0), 0);

  function handleRate(criterionId, value) {
    setRatings((prev) => ({ ...prev, [criterionId]: value }));
  }

  function handleSubmitReview() {
    if (!allRated) return;
    setSubmitted(true);
  }

  if (!prompt) {
    return (
      <PageShell>
        <PageHeader title="Self-Review" subtitle="Rate your own attempt against the rubric." />
        <EmptyState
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

  if (submitted) {
    return (
      <PageShell>
        <Card className="mx-auto max-w-lg">
          <CardContent className="flex flex-col items-center gap-3 py-10 text-center">
            <span
              className="flex size-12 items-center justify-center rounded-full bg-success-100 text-success-700"
              aria-hidden="true"
            >
              <CheckCircle2 className="size-6" />
            </span>
            <h1 className="text-h2 text-neutral-900">Self-review submitted!</h1>
            <p className="max-w-sm text-body text-neutral-500">
              You scored yourself {total} out of {MAX_SCORE} on “{prompt.title}”. AI feedback
              isn't connected yet — check back soon.
            </p>
            <div className="mt-3 flex flex-wrap items-center justify-center gap-3">
              <Button as={Link} to="/dashboard">
                Back to Dashboard
              </Button>
              <Button as={Link} to="/progress" variant="secondary">
                View Progress
              </Button>
            </div>
          </CardContent>
        </Card>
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
          <Button size="lg" disabled={!allRated} onClick={handleSubmitReview}>
            Submit Self-Review
          </Button>
          {!allRated && (
            <p className="text-small text-neutral-500">
              Rate all 5 criteria to submit — {RUBRIC_CRITERIA.length - ratedCount} left.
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
