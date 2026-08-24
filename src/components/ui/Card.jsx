import { cn } from "../../lib/utils";

/**
 * Card — the base surface for grouped content. White by default with a
 * large radius and a soft shadow.
 *
 * Use `variant="gradient"` for the ONE hero card per screen — a bold
 * primary/accent gradient surface with light text. Keep every other card
 * on a screen white; the gradient card is a deliberate accent, not a
 * pattern to repeat.
 *
 * Pass `as={Link} to="/somewhere"` (or `as="a" href="..."`) to render the
 * whole card as a single focusable, keyboard-operable link instead of a
 * plain `<div>` — e.g. for a clickable StatCard.
 *
 * Composition:
 *   <Card>
 *     <CardHeader>
 *       <CardTitle>Recent Attempts</CardTitle>
 *       <CardSubtitle>Your last 5 timed sessions</CardSubtitle>
 *     </CardHeader>
 *     <CardContent>...</CardContent>
 *     <CardFooter>...</CardFooter>
 *   </Card>
 */
export function Card({ as: Component = "div", variant = "default", className, children, ...props }) {
  return (
    <Component
      className={cn(
        "rounded-xl",
        variant === "gradient"
          ? "bg-gradient-to-br from-primary-600 via-primary-600 to-accent-600 text-white shadow-lg"
          : "bg-white text-neutral-900 border border-neutral-100 shadow-sm",
        className,
      )}
      {...props}
    >
      {children}
    </Component>
  );
}

export function CardHeader({ className, children, ...props }) {
  return (
    <div className={cn("flex flex-col gap-1 p-6 pb-0", className)} {...props}>
      {children}
    </div>
  );
}

/** Defaults to h2 — every page's PageHeader renders the h1, and CardTitle
 * is almost always the next heading level down with nothing at h2 in
 * between, so h2 is the level that keeps the outline sequential. Pass
 * `as="h3"` only when a CardTitle is genuinely nested under another
 * heading already on the page. */
export function CardTitle({ className, as: Component = "h2", children, ...props }) {
  return (
    <Component className={cn("text-h3 text-current", className)} {...props}>
      {children}
    </Component>
  );
}

export function CardSubtitle({ className, children, ...props }) {
  return (
    <p
      className={cn("text-small text-neutral-500 [.text-white_&]:text-white", className)}
      {...props}
    >
      {children}
    </p>
  );
}

export function CardContent({ className, children, ...props }) {
  return (
    <div className={cn("p-6", className)} {...props}>
      {children}
    </div>
  );
}

export function CardFooter({ className, children, ...props }) {
  return (
    <div
      className={cn("flex items-center gap-3 p-6 pt-0", className)}
      {...props}
    >
      {children}
    </div>
  );
}
