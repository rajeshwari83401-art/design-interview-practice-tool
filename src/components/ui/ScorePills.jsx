import { cn } from "../../lib/utils";
import { RATING_SCALE_LABELS } from "../../data/rubric";

/**
 * ScorePills — read-only 1-5 score display, shared by the Self-Review,
 * AI Feedback, and Attempt Detail screens so a score reads identically
 * everywhere it appears.
 *
 * Props:
 * - label: string — e.g. "Self" or "AI"
 * - value: number (1-5)
 * - tone: "neutral" | "primary" (default "neutral") — neutral fills
 *   black, primary fills indigo, so paired Self/AI rows stay visually
 *   distinct without relying on the label text alone
 *
 * Usage:
 *   <ScorePills label="Self" value={4} tone="neutral" />
 *   <ScorePills label="AI" value={3} tone="primary" />
 */
export function ScorePills({ label, value, tone = "neutral" }) {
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
                : "border-neutral-200 text-neutral-500",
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
