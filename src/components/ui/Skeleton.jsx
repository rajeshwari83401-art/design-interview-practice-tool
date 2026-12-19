import { Loader2 } from "lucide-react";
import { cn } from "../../lib/utils";

/**
 * Skeleton — placeholder block for content that is still loading.
 * Purely decorative (aria-hidden); pair it with a LoadingIndicator or an
 * aria-live message elsewhere on the page so screen reader users get an
 * equivalent status update.
 *
 * Usage:
 *   <Skeleton className="h-4 w-32" />
 *   <Skeleton className="h-24 w-full rounded-xl" />
 */
export function Skeleton({ className, ...props }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "animate-pulse motion-reduce:animate-none rounded-md bg-neutral-200",
        className,
      )}
      {...props}
    />
  );
}

/**
 * LoadingIndicator — spinner + status text for async operations (e.g. AI
 * feedback generating). Announces the status text to screen readers via
 * aria-live so users are told when loading starts and finishes without
 * needing to poll the page.
 *
 * Props:
 * - text: string (default "Loading…")
 * - size: "sm" | "md" (default "md")
 *
 * Usage:
 *   <LoadingIndicator text="Generating your feedback…" />
 */
export function LoadingIndicator({ text = "Loading…", size = "md", className }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={cn("flex items-center gap-2 text-neutral-600", className)}
    >
      <Loader2
        className={cn(
          "animate-spin motion-reduce:animate-none text-primary-600",
          size === "sm" ? "size-4" : "size-5",
        )}
        aria-hidden="true"
      />
      <span className={size === "sm" ? "text-small" : "text-body"}>{text}</span>
    </div>
  );
}
