import { Link } from "react-router-dom";
import { Card, CardContent } from "./Card";
import { TrendBadge } from "./Badge";
import { cn } from "../../lib/utils";

/**
 * StatCard — a single metric tile for dashboards (e.g. "Average Score").
 *
 * Props:
 * - label: string — the metric name, e.g. "Average Score"
 * - value: string | number — the headline value, e.g. "78%"
 * - delta: number (optional) — change vs. previous period, rendered as a TrendBadge
 * - deltaSuffix: string (optional) — unit appended to delta, e.g. "%" or " pts"
 * - comparisonLabel: string (optional) — plain-text context after the badge,
 *   e.g. "vs last month", so the comparison reads as "+2 vs last month"
 * - icon: ReactNode (optional) — decorative icon, marked aria-hidden internally
 * - variant: "default" | "gradient" — use "gradient" for at most one hero stat per screen
 * - to: string (optional) — when set, the whole card becomes a single
 *   keyboard-focusable link to that route (e.g. through to the detail
 *   page this stat summarizes), with its own clear focus ring. Omit for
 *   a purely decorative, non-interactive tile.
 *
 * Usage:
 *   <StatCard label="Average Score" value="78%" delta={4} deltaSuffix="%" comparisonLabel="vs last month" to="/progress" />
 */
export function StatCard({
  label,
  value,
  delta,
  deltaSuffix = "",
  comparisonLabel,
  icon,
  variant = "default",
  to,
  className,
  ...props
}) {
  const isGradient = variant === "gradient";

  return (
    <Card
      as={to ? Link : "div"}
      to={to}
      variant={isGradient ? "gradient" : "default"}
      aria-label={to ? `${label}: ${value}. View progress details.` : undefined}
      className={cn(
        to && "transition-shadow hover:shadow-md",
        className,
      )}
      {...props}
    >
      <CardContent className="flex flex-col gap-3">
        <div className="flex items-start justify-between gap-3">
          <span
            className={cn(
              "text-small font-medium",
              isGradient ? "text-white/80" : "text-neutral-500",
            )}
          >
            {label}
          </span>
          {icon && (
            <span
              className={cn(
                "flex size-9 shrink-0 items-center justify-center rounded-full",
                isGradient ? "bg-white/15 text-white" : "bg-primary-50 text-primary-600",
              )}
              aria-hidden="true"
            >
              {icon}
            </span>
          )}
        </div>
        <span className={cn("text-h1", isGradient ? "text-white" : "text-neutral-900")}>
          {value}
        </span>
        {delta !== undefined && (
          <div className="flex flex-wrap items-center gap-1.5">
            <TrendBadge value={delta} suffix={deltaSuffix} subtle={isGradient} />
            {comparisonLabel && (
              <span
                className={cn(
                  "text-caption",
                  isGradient ? "text-white/70" : "text-neutral-500",
                )}
              >
                {comparisonLabel}
              </span>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
