import {
  LineChart as RechartsLineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

/**
 * TrendLineChart — one or more metrics over time (e.g. progress dashboard).
 * Thin wrapper around recharts' LineChart, pre-styled to match the design
 * tokens (soft gridlines, neutral axis text).
 *
 * Props:
 * - data: { label: string, ... }[] — required; each series reads its own key
 * - series: { key: string, label: string, color: string }[] (optional) —
 *   render one line per entry instead of the default single "value" line.
 *   Adds a legend, since with more than one line, color alone should never
 *   be what distinguishes them — each is also named in the legend/tooltip.
 * - height: number (default 220)
 * - valueSuffix: string (optional) — appended to tooltip/axis values, e.g. "%"
 * - ariaLabel: string — required, describes the chart for screen readers
 *   (recharts' SVG output has no useful text alternative on its own); pair
 *   the chart with a visible ChartDataTable for full accessible parity.
 *
 * Usage:
 *   <TrendLineChart
 *     ariaLabel="Average rubric score by attempt, last 8 attempts"
 *     data={attempts.map((a) => ({ label: a.date, value: a.score }))}
 *     valueSuffix="%"
 *   />
 *   <TrendLineChart
 *     ariaLabel="Self-score vs AI-score by attempt"
 *     data={attempts.map((a) => ({ label: a.date, self: a.selfScore, ai: a.aiScore }))}
 *     series={[
 *       { key: "self", label: "Self-Score", color: "var(--color-neutral-700)" },
 *       { key: "ai", label: "AI Score", color: "var(--color-primary-600)" },
 *     ]}
 *   />
 */
export function TrendLineChart({ data, series, height = 220, valueSuffix = "", ariaLabel }) {
  const lines = series ?? [{ key: "value", label: "Score", color: "var(--color-primary-600)" }];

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
            formatter={(value, name) => [`${value}${valueSuffix}`, name]}
            contentStyle={{
              borderRadius: 12,
              border: "1px solid var(--color-neutral-200)",
              boxShadow: "var(--shadow-md)",
              fontSize: 13,
            }}
          />
          {series && <Legend wrapperStyle={{ fontSize: 12 }} iconType="circle" />}
          {lines.map((line) => (
            <Line
              key={line.key}
              type="monotone"
              dataKey={line.key}
              name={line.label}
              stroke={line.color}
              strokeWidth={2.5}
              dot={{ r: 4, fill: line.color, strokeWidth: 0 }}
              activeDot={{ r: 6 }}
            />
          ))}
        </RechartsLineChart>
      </ResponsiveContainer>
    </div>
  );
}
