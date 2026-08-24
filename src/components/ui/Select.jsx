import { forwardRef, useId } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "../../lib/utils";

/**
 * Select — labeled native <select>. Uses the real element (not a custom
 * listbox) so keyboard support, screen readers, and mobile pickers all
 * work for free.
 *
 * Props:
 * - label: string — required
 * - options: { value: string, label: string }[]
 * - helpText, error, hideLabel — same pattern as Input
 *
 * Usage:
 *   <Select
 *     label="Difficulty"
 *     value={difficulty}
 *     onChange={(e) => setDifficulty(e.target.value)}
 *     options={[{ value: "beginner", label: "Beginner" }, ...]}
 *   />
 */
export const Select = forwardRef(function Select(
  { label, options, helpText, error, hideLabel = false, id, className, ...props },
  ref,
) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const helpId = `${inputId}-help`;
  const errorId = `${inputId}-error`;
  const describedBy = [helpText && helpId, error && errorId].filter(Boolean).join(" ") || undefined;

  return (
    <div className="flex flex-col gap-1.5">
      <label
        htmlFor={inputId}
        className={cn(
          "text-small font-semibold text-neutral-700",
          hideLabel && "sr-only",
        )}
      >
        {label}
      </label>
      <div className="relative">
        <select
          ref={ref}
          id={inputId}
          aria-invalid={Boolean(error) || undefined}
          aria-describedby={describedBy}
          className={cn(
            "h-10 w-full appearance-none rounded-md border border-neutral-200 bg-white pl-3.5 pr-9 text-body text-neutral-900 shadow-xs",
            "focus-visible:border-primary-600",
            error && "border-danger-500",
            className,
          )}
          {...props}
        >
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <ChevronDown
          className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-neutral-400"
          aria-hidden="true"
        />
      </div>
      {helpText && !error && (
        <p id={helpId} className="text-caption text-neutral-500">
          {helpText}
        </p>
      )}
      {error && (
        <p id={errorId} className="text-caption font-medium text-danger-600">
          {error}
        </p>
      )}
    </div>
  );
});
