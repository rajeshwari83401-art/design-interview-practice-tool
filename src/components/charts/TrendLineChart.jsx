import {
  LineChart as RechartsLineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

/**
 * TrendLineChart — score/metric over time (e.g. progress dashboard).
 * Thin wrapper around recharts' LineChart, pre-styled to match the design
 * tokens (primary indigo line, soft gridlines, neutral axis text).
 *
 * Props:
 * - data: { label: string, value: number }[] — required
 * - height: number (default 220)
 * - valueSuffix: string (optional) — appended to tooltip/axis values, e.g. "%"
 * - ariaLabel: string — required, describes the chart for screen readers
 *   (recharts' SVG output has no useful text alternative on its own)
 *
 * Usage:
 *   <TrendLineChart
 *     ariaLabel="Average rubric score by attempt, last 8 attempts"
 *     data={attempts.map((a) => ({ label: a.date, value: a.score }))}
 *     valueSuffix="%"
 *   />
 */
export function TrendLineChart({ data, height = 220, valueSuffix = "", ariaLabel }) {
  return (
    <div role="img" aria-label={ariaLabel}>
      <ResponsiveContainer width="100%" height={height} aria-hidden="true">
        <RechartsLineChart data={data} margin={{ top: 8, right: 12, left: 0, bottom: 0 }}>
          <CartesianGrid vertical={false} stroke="var(--color-neutral-200)" />
          <XAxis
            dataKey="label"
            tick={{ fontSize: 12, fill: "var(--color-neutral-500)" }}
            axisLine={{ stroke: "var(--color-neutral-200)" }}
            tickLine={false}
          />
          <YAxis
            tick={{ fontSize: 12, fill: "var(--color-neutral-500)" }}
            axisLine={false}
            tickLine={false}
            width={32}
          />
          <Tooltip
            formatter={(value) => [`${value}${valueSuffix}`, "Score"]}
            contentStyle={{
              borderRadius: 12,
              border: "1px solid var(--color-neutral-200)",
              boxShadow: "var(--shadow-md)",
              fontSize: 13,
            }}
          />
          <Line
            type="monotone"
            dataKey="value"
            stroke="var(--color-primary-600)"
            strokeWidth={2.5}
            dot={{ r: 4, fill: "var(--color-primary-600)", strokeWidth: 0 }}
            activeDot={{ r: 6 }}
          />
        </RechartsLineChart>
      </ResponsiveContainer>
    </div>
  );
}
