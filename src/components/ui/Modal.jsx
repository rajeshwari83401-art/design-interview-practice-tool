import { useEffect, useId, useRef } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import { cn } from "../../lib/utils";

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * Modal — accessible dialog with focus trapping, Escape-to-close, and
 * focus restoration. Use for confirmations and focused tasks (e.g.
 * "Leave practice session? Your sketch will be lost.").
 *
 * Props:
 * - open: boolean
 * - onClose: () => void
 * - title: string — required, becomes the dialog's accessible name
 * - description: string (optional) — becomes the dialog's accessible description
 * - children: ReactNode
 * - footer: ReactNode (optional) — typically action buttons
 *
 * Usage:
 *   <Modal open={confirmOpen} onClose={() => setConfirmOpen(false)} title="Submit this attempt?"
 *     footer={<>
 *       <Button variant="secondary" onClick={() => setConfirmOpen(false)}>Keep Working</Button>
 *       <Button onClick={handleSubmit}>Submit</Button>
 *     </>}>
 *     You still have 3 minutes left. You can keep sketching or submit now.
 *   </Modal>
 */
export function Modal({ open, onClose, title, description, children, footer }) {
  const dialogRef = useRef(null);
  const titleId = useId();
  const descId = useId();
  const previouslyFocused = useRef(null);

  useEffect(() => {
    if (!open) return;
    previouslyFocused.current = document.activeElement;

    const dialogNode = dialogRef.current;
    const focusable = dialogNode?.querySelectorAll(FOCUSABLE_SELECTOR);
    (focusable?.[0] ?? dialogNode)?.focus();

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== "Tab") return;

      const nodes = Array.from(dialogNode?.querySelectorAll(FOCUSABLE_SELECTOR) ?? []);
      if (nodes.length === 0) return;
      const first = nodes[0];
      const last = nodes[nodes.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      previouslyFocused.current?.focus?.();
    };
  }, [open, onClose]);

  if (!open) return null;

  return createPortal(
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-neutral-900/50"
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={description ? descId : undefined}
        tabIndex={-1}
        className={cn(
          "relative z-10 w-full max-w-md rounded-xl bg-white p-6 shadow-lg",
          "focus:outline-none",
        )}
      >
        <div className="mb-4 flex items-start justify-between gap-4">
          <h2 id={titleId} className="text-h3 text-neutral-900">
            {title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="flex size-8 shrink-0 items-center justify-center rounded-full text-neutral-500 hover:bg-neutral-100 hover:text-neutral-900"
          >
            <X className="size-4" aria-hidden="true" />
          </button>
        </div>
        {description && (
          <p id={descId} className="mb-4 text-body text-neutral-600">
            {description}
          </p>
        )}
        <div className="text-body text-neutral-700">{children}</div>
        {footer && (
          <div className="mt-6 flex items-center justify-end gap-3">{footer}</div>
        )}
      </div>
    </div>,
    document.body,
  );
}
