import {
  BarChart as RechartsBarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";

/**
 * BarChart — categorical comparison (e.g. rubric criteria scores).
 * Thin wrapper around recharts' BarChart, pre-styled to match the design
 * tokens with rounded bar caps in primary indigo.
 *
 * Props:
 * - data: { label: string, value: number }[] — required
 * - height: number (default 240)
 * - valueSuffix: string (optional)
 * - ariaLabel: string — required, describes the chart for screen readers
 *
 * Usage:
 *   <BarChart
 *     ariaLabel="Rubric scores by criterion for this attempt"
 *     data={[{ label: "Problem Framing", value: 8 }, { label: "Visual Design", value: 6 }]}
 *   />
 */
export function BarChart({ data, height = 240, valueSuffix = "", ariaLabel }) {
  return (
    <div role="img" aria-label={ariaLabel}>
      <ResponsiveContainer width="100%" height={height} aria-hidden="true">
        <RechartsBarChart data={data} margin={{ top: 8, right: 12, left: 0, bottom: 0 }}>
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
            cursor={{ fill: "var(--color-neutral-100)" }}
            formatter={(value) => [`${value}${valueSuffix}`, "Score"]}
            contentStyle={{
              borderRadius: 12,
              border: "1px solid var(--color-neutral-200)",
              boxShadow: "var(--shadow-md)",
              fontSize: 13,
            }}
          />
          <Bar dataKey="value" radius={[8, 8, 8, 8]} maxBarSize={40}>
            {data.map((entry) => (
              <Cell key={entry.label} fill="var(--color-primary-600)" />
            ))}
          </Bar>
        </RechartsBarChart>
      </ResponsiveContainer>
    </div>
  );
}
