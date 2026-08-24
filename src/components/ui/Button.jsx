import { forwardRef } from "react";
import { Loader2 } from "lucide-react";
import { cn } from "../../lib/utils";

/**
 * Button — primary interactive control, always fully rounded (pill shape).
 *
 * Props:
 * - variant: "primary" | "secondary" | "ghost" | "danger"   (default "primary")
 * - size: "sm" | "md" | "lg"                                 (default "md")
 * - loading: boolean — shows a spinner and sets aria-busy, disables the button
 * - as: "button" | "a" — render as a link styled like a button (default "button")
 * - all other props (onClick, type, href, disabled, ...) pass through
 *
 * Accessibility:
 * - Label the button with visible text. For an icon-only button, pass
 *   `aria-label` explicitly — this is required, not optional.
 * - Uses the shared focus-visible ring token; do not override outline.
 *
 * Usage:
 *   <Button onClick={handleStart}>Start Practice</Button>
 *   <Button variant="secondary" size="sm">Cancel</Button>
 *   <Button aria-label="Close" variant="ghost"><XIcon /></Button>
 */
const VARIANT_CLASSES = {
  primary:
    "bg-primary-600 text-white hover:bg-primary-700 active:bg-primary-800 shadow-sm",
  secondary:
    "bg-white text-neutral-900 border border-neutral-200 hover:bg-neutral-50 active:bg-neutral-100 shadow-xs",
  ghost:
    "bg-transparent text-neutral-700 hover:bg-neutral-100 active:bg-neutral-200",
  danger:
    "bg-danger-500 text-white hover:bg-danger-600 active:bg-danger-700 shadow-sm",
};

const SIZE_CLASSES = {
  sm: "h-8 px-3.5 text-small gap-1.5",
  md: "h-10 px-5 text-body gap-2",
  lg: "h-12 px-6 text-body-lg gap-2",
};

export const Button = forwardRef(function Button(
  {
    variant = "primary",
    size = "md",
    loading = false,
    disabled = false,
    as = "button",
    className,
    children,
    ...props
  },
  ref,
) {
  const Component = as;
  const isDisabled = disabled || loading;

  return (
    <Component
      ref={ref}
      className={cn(
        "inline-flex items-center justify-center rounded-full font-medium whitespace-nowrap transition-colors",
        "disabled:opacity-50 disabled:pointer-events-none",
        VARIANT_CLASSES[variant],
        SIZE_CLASSES[size],
        className,
      )}
      disabled={as === "button" ? isDisabled : undefined}
      aria-disabled={as !== "button" ? isDisabled : undefined}
      aria-busy={loading || undefined}
      {...props}
    >
      {loading && (
        <Loader2
          className="size-4 animate-spin motion-reduce:animate-none"
          aria-hidden="true"
        />
      )}
      {children}
    </Component>
  );
});
