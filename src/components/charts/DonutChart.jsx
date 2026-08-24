import { PieChart, Pie, Cell } from "recharts";

/**
 * DonutChart — gauge-style single-value indicator (e.g. overall rubric
 * score as a percentage of max). Renders a ring with the value centered.
 *
 * Props:
 * - value: number — current value
 * - max: number (default 100)
 * - size: number (default 160) — width/height in px
 * - label: string — required, accessible name (e.g. "Overall score, 78 out of 100")
 * - valueText: string (optional) — text centered in the ring, defaults to "{value}/{max}"
 *
 * Usage:
 *   <DonutChart value={78} max={100} label="Overall score, 78 out of 100" valueText="78%" />
 */
export function DonutChart({ value, max = 100, size = 160, label, valueText }) {
  const clamped = Math.min(max, Math.max(0, value));
  const data = [
    { key: "value", amount: clamped },
    { key: "remainder", amount: max - clamped },
  ];
  const displayText = valueText ?? `${clamped}/${max}`;

  return (
    <div
      role="img"
      aria-label={label}
      className="relative inline-flex items-center justify-center"
      style={{ width: size, height: size }}
    >
      <PieChart width={size} height={size} aria-hidden="true">
        <Pie
          data={data}
          dataKey="amount"
          nameKey="key"
          cx="50%"
          cy="50%"
          innerRadius={size / 2 - 18}
          outerRadius={size / 2}
          startAngle={90}
          endAngle={-270}
          stroke="none"
          isAnimationActive={false}
        >
          <Cell fill="var(--color-primary-600)" />
          <Cell fill="var(--color-neutral-100)" />
        </Pie>
      </PieChart>
      <span
        aria-hidden="true"
        className="absolute text-h3 text-neutral-900"
      >
        {displayText}
      </span>
    </div>
  );
}
