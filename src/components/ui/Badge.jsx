import { TrendingUp, TrendingDown, Minus, SignalLow, SignalMedium, SignalHigh } from "lucide-react";
import { cn } from "../../lib/utils";

/**
 * Badge — small pill for status/category labels.
 *
 * Props:
 * - tone: "neutral" | "primary" | "success" | "danger" | "warning" (default "neutral")
 *
 * Never use color alone to convey meaning — pair every status badge with
 * text (and, for trend badges, an icon). See TrendBadge below for the
 * standard +/- change indicator used across stat cards and dashboards.
 *
 * Usage:
 *   <Badge tone="primary">Beginner</Badge>
 *   <Badge tone="success">Completed</Badge>
 */
const TONE_CLASSES = {
  neutral: "bg-neutral-100 text-neutral-700",
  primary: "bg-primary-50 text-primary-700",
  success: "bg-success-100 text-success-700",
  danger: "bg-danger-100 text-danger-700",
  warning: "bg-warning-100 text-warning-600",
};

export function Badge({ tone = "neutral", className, children, ...props }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-caption font-semibold",
        TONE_CLASSES[tone],
        className,
      )}
      {...props}
    >
      {children}
    </span>
  );
}

/**
 * TrendBadge — the standard +/- change indicator (e.g. score deltas on a
 * progress dashboard). Always pairs color with an icon AND a signed
 * number so the direction reads without relying on color perception.
 *
 * Props:
 * - value: number — e.g. 4 or -2. The sign is derived from this value.
 * - suffix: string — appended after the number, e.g. "%" or " pts" (default "")
 * - subtle: boolean — use a translucent white style instead of green/red
 *   (for use on a colored/gradient surface, where a semantic red would
 *   read poorly). Direction is still conveyed by the icon and sign, never
 *   by color alone, in either style.
 *
 * Usage:
 *   <TrendBadge value={4} suffix="%" />
 *   <TrendBadge value={-2} subtle />
 */
export function TrendBadge({ value, suffix = "", subtle = false, className, ...props }) {
  const direction = value > 0 ? "up" : value < 0 ? "down" : "flat";
  const Icon = direction === "up" ? TrendingUp : direction === "down" ? TrendingDown : Minus;
  const tone = subtle
    ? "bg-white/15 text-white"
    : direction === "up"
      ? "bg-success-100 text-success-700"
      : direction === "down"
        ? "bg-danger-100 text-danger-700"
        : "bg-neutral-100 text-neutral-600";
  const sign = value > 0 ? "+" : "";

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-caption font-semibold",
        tone,
        className,
      )}
      {...props}
    >
      <Icon className="size-3.5" aria-hidden="true" />
      {sign}
      {value}
      {suffix}
    </span>
  );
}

const DIFFICULTY_CONFIG = {
  easy: { label: "Easy", tone: "bg-success-100 text-success-700", Icon: SignalLow },
  medium: { label: "Medium", tone: "bg-warning-100 text-warning-600", Icon: SignalMedium },
  hard: { label: "Hard", tone: "bg-danger-100 text-danger-700", Icon: SignalHigh },
};

/**
 * DifficultyBadge — the standard difficulty indicator for a prompt
 * (easy / medium / hard). Pairs color with both a signal-strength icon
 * and the level's name, so difficulty never depends on color perception
 * alone.
 *
 * Props:
 * - level: "easy" | "medium" | "hard"
 *
 * Usage:
 *   <DifficultyBadge level="medium" />
 */
export function DifficultyBadge({ level, className, ...props }) {
  const { label, tone, Icon } = DIFFICULTY_CONFIG[level] ?? DIFFICULTY_CONFIG.easy;

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-caption font-semibold",
        tone,
        className,
      )}
      {...props}
    >
      <Icon className="size-3.5" aria-hidden="true" />
      {label}
    </span>
  );
}
