import { clsx } from "clsx";

/**
 * Merge conditional class names. Thin wrapper around clsx so every
 * component composes classes the same way.
 */
export function cn(...inputs) {
  return clsx(...inputs);
}

/** Simple, permissive email format check for client-side form validation. */
export function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

/** Formats an ISO timestamp as a short display date, e.g. "Jun 25". */
export function formatShortDate(isoString) {
  return new Date(isoString).toLocaleDateString("en-US", { month: "short", day: "numeric" });
}
