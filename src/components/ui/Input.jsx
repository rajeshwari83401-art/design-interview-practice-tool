import { forwardRef, useId } from "react";
import { cn } from "../../lib/utils";

/**
 * Input — labeled text field with built-in help/error text.
 *
 * Props:
 * - label: string — required. Rendered as a real <label>, never a placeholder-only field.
 * - helpText: string (optional) — guidance shown below the field
 * - error: string (optional) — validation message; when set, the field is marked invalid
 * - hideLabel: boolean — visually hides the label while keeping it in the accessibility tree
 * - all other props (value, onChange, type, placeholder, ...) pass through to <input>
 *
 * Usage:
 *   <Input
 *     label="Email"
 *     type="email"
 *     value={email}
 *     onChange={(e) => setEmail(e.target.value)}
 *     error={errors.email}
 *   />
 */
export const Input = forwardRef(function Input(
  { label, helpText, error, hideLabel = false, id, className, ...props },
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
      <input
        ref={ref}
        id={inputId}
        aria-invalid={Boolean(error) || undefined}
        aria-describedby={describedBy}
        className={cn(
          "h-10 rounded-md border border-neutral-200 bg-white px-3.5 text-body text-neutral-900 shadow-xs",
          "placeholder:text-neutral-500",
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
