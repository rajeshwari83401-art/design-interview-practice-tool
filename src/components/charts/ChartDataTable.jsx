/**
 * ChartDataTable — a visually-hidden (but fully in the accessibility
 * tree) data table pairing with a chart. Charts convey their data
 * visually and via a single summary `ariaLabel`; this gives screen
 * reader users the same numbers a sighted user can read off the chart,
 * row by row, instead of one terse sentence.
 *
 * Always render this immediately alongside the chart it describes.
 *
 * Props:
 * - caption: string — required, names what the table contains
 * - columns: string[] — required, column headers
 * - rows: (string | number)[][] — required, one array of cells per row
 *
 * Usage:
 *   <TrendLineChart ariaLabel="..." data={...} />
 *   <ChartDataTable
 *     caption="Self-score and AI-score by attempt"
 *     columns={["Date", "Self-Score", "AI-Score"]}
 *     rows={attempts.map((a) => [a.date, a.selfScore, a.aiScore])}
 *   />
 */
export function ChartDataTable({ caption, columns, rows }) {
  return (
    <table className="sr-only">
      <caption>{caption}</caption>
      <thead>
        <tr>
          {columns.map((column) => (
            <th key={column} scope="col">
              {column}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row, rowIndex) => (
          <tr key={rowIndex}>
            {row.map((cell, cellIndex) => (
              <td key={cellIndex}>{cell}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
