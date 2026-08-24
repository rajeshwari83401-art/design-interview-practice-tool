import { Sparkles } from "lucide-react";
import { Card, CardContent } from "./Card";
import { ScorePills } from "./ScorePills";

/**
 * CriterionComparisonCard — one rubric criterion's self-score vs
 * AI-score side by side, with the AI's short justification. Shared by
 * the AI Feedback screen and the Attempt Detail screen so a past
 * attempt's breakdown looks identical to a freshly-generated one.
 *
 * Props:
 * - criterion: { name: string, question: string }
 * - selfScore: number (1-5)
 * - aiScore: number (1-5)
 * - justification: string
 *
 * Usage:
 *   <CriterionComparisonCard criterion={criterion} selfScore={4} aiScore={3} justification="..." />
 */
export function CriterionComparisonCard({ criterion, selfScore, aiScore, justification }) {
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

/**
 * ScoreTotal — a big "N / max" readout, used in the gradient AI summary
 * card (e.g. "Your Self-Review: 18 / 25").
 *
 * Usage:
 *   <ScoreTotal label="Your Self-Review" value={18} max={25} />
 */
export function ScoreTotal({ label, value, max }) {
  return (
    <div>
      <p className="text-small text-white/70">{label}</p>
      <p className="text-h2 text-white">
        {value}
        <span className="text-body-lg text-white/70"> / {max}</span>
      </p>
    </div>
  );
}
