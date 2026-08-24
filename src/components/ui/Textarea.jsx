import { forwardRef, useId } from "react";
import { cn } from "../../lib/utils";

/**
 * Textarea — labeled multi-line text field, same pattern as Input.
 *
 * Props: label (required), helpText, error, hideLabel — see Input for details.
 *
 * Usage:
 *   <Textarea
 *     label="What would you do differently next time?"
 *     value={reflection}
 *     onChange={(e) => setReflection(e.target.value)}
 *   />
 */
export const Textarea = forwardRef(function Textarea(
  { label, helpText, error, hideLabel = false, id, className, rows = 4, ...props },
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
      <textarea
        ref={ref}
        id={inputId}
        rows={rows}
        aria-invalid={Boolean(error) || undefined}
        aria-describedby={describedBy}
        className={cn(
          "rounded-md border border-neutral-200 bg-white px-3.5 py-2.5 text-body text-neutral-900 shadow-xs",
          "placeholder:text-neutral-400 resize-y",
          "focus-visible:border-primary-600",
          error && "border-danger-500",
          className,
        )}
        {...props}
      />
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
