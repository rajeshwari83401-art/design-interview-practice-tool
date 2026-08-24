import { useId, useRef } from "react";
import { cn } from "../../lib/utils";

/**
 * Tabs — pill-shaped segmented control following the WAI-ARIA tabs pattern.
 * The active tab gets a solid, filled dark background; inactive tabs are
 * plain text on the pill track.
 *
 * Props:
 * - items: { value: string, label: string }[]
 * - value: string — the active tab's value (controlled)
 * - onChange: (value: string) => void
 * - label: string — accessible name for the tablist (e.g. "Dashboard sections")
 *
 * Keyboard: Left/Right (and Home/End) move focus and selection between
 * tabs; Tab moves focus out of the tablist entirely (roving tabindex).
 *
 * Usage:
 *   <Tabs
 *     label="Practice history range"
 *     items={[{ value: "week", label: "This Week" }, { value: "all", label: "All Time" }]}
 *     value={range}
 *     onChange={setRange}
 *   />
 */
export function Tabs({ items, value, onChange, label, className }) {
  const groupId = useId();
  const tabRefs = useRef([]);

  function handleKeyDown(event, index) {
    let nextIndex = null;
    if (event.key === "ArrowRight") nextIndex = (index + 1) % items.length;
    else if (event.key === "ArrowLeft") nextIndex = (index - 1 + items.length) % items.length;
    else if (event.key === "Home") nextIndex = 0;
    else if (event.key === "End") nextIndex = items.length - 1;

    if (nextIndex !== null) {
      event.preventDefault();
      onChange(items[nextIndex].value);
      tabRefs.current[nextIndex]?.focus();
    }
  }

  return (
    <div
      role="tablist"
      aria-label={label}
      className={cn(
        "inline-flex items-center gap-1 rounded-full bg-neutral-100 p-1",
        className,
      )}
    >
      {items.map((item, index) => {
        const selected = item.value === value;
        return (
          <button
            key={item.value}
            ref={(el) => (tabRefs.current[index] = el)}
            id={`${groupId}-tab-${item.value}`}
            role="tab"
            type="button"
            aria-selected={selected}
            aria-controls={`${groupId}-panel-${item.value}`}
            tabIndex={selected ? 0 : -1}
            onClick={() => onChange(item.value)}
            onKeyDown={(event) => handleKeyDown(event, index)}
            className={cn(
              "rounded-full px-4 py-1.5 text-small font-semibold transition-colors whitespace-nowrap",
              selected
                ? "bg-neutral-900 text-white shadow-sm"
                : "text-neutral-600 hover:text-neutral-900",
            )}
          >
            {item.label}
          </button>
        );
      })}
    </div>
  );
}

/**
 * TabPanel — pairs with Tabs. Wrap each panel's content and it will only
 * render (and be reachable) when its tab is active.
 */
export function TabPanel({ value, active, groupId, children, className }) {
  if (value !== active) return null;
  return (
    <div
      role="tabpanel"
      id={`${groupId}-panel-${value}`}
      aria-labelledby={`${groupId}-tab-${value}`}
      tabIndex={0}
      className={className}
    >
      {children}
    </div>
  );
}
