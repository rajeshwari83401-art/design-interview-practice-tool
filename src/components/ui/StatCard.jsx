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
 * - icon: ReactNode (optional) — decorative icon, marked aria-hidden internally
 * - variant: "default" | "gradient" — use "gradient" for at most one hero stat per screen
 *
 * Usage:
 *   <StatCard label="Average Score" value="78%" delta={4} deltaSuffix="%" />
 */
export function StatCard({
  label,
  value,
  delta,
  deltaSuffix = "",
  icon,
  variant = "default",
  className,
  ...props
}) {
  const isGradient = variant === "gradient";

  return (
    <Card variant={isGradient ? "gradient" : "default"} className={className} {...props}>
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
        <div className="flex items-end justify-between gap-3">
          <span
            className={cn(
              "text-h1",
              isGradient ? "text-white" : "text-neutral-900",
            )}
          >
            {value}
          </span>
          {delta !== undefined && !isGradient && (
            <TrendBadge value={delta} suffix={deltaSuffix} />
          )}
          {delta !== undefined && isGradient && (
            <span className="text-body font-semibold text-white/90">
              {delta > 0 ? "+" : ""}
              {delta}
              {deltaSuffix}
            </span>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
