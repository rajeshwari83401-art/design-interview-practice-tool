import { cn } from "../../lib/utils";

/**
 * ProgressBar — determinate progress indicator (e.g. countdown elapsed,
 * rubric completion). Exposes value/min/max to assistive tech via
 * role="progressbar".
 *
 * Props:
 * - value: number — current value
 * - max: number (default 100)
 * - label: string — required, accessible name (e.g. "Time remaining")
 * - showValueText: boolean — also render the percentage visually (default true)
 * - tone: "primary" | "success" | "danger" (default "primary")
 *
 * Usage:
 *   <ProgressBar label="Time remaining" value={elapsedSeconds} max={totalSeconds} />
 */
const TONE_CLASSES = {
  primary: "bg-primary-600",
  success: "bg-success-500",
  danger: "bg-danger-500",
};

export function ProgressBar({
  value,
  max = 100,
  label,
  showValueText = true,
  tone = "primary",
  className,
}) {
  const percent = Math.min(100, Math.max(0, (value / max) * 100));

  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <div className="flex items-center justify-between gap-3">
        <span className="text-small font-medium text-neutral-600">{label}</span>
        {showValueText && (
          <span className="text-small font-semibold text-neutral-900">
            {Math.round(percent)}%
          </span>
        )}
      </div>
      <div
        role="progressbar"
        aria-label={label}
        aria-valuenow={Math.round(value)}
        aria-valuemin={0}
        aria-valuemax={max}
        className="h-2 w-full overflow-hidden rounded-full bg-neutral-100"
      >
        <div
          className={cn("h-full rounded-full transition-[width]", TONE_CLASSES[tone])}
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}
