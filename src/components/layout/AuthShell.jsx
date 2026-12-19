import { Link } from "react-router-dom";

/**
 * AuthShell — minimal, centered layout shared by every signed-out screen
 * (Login, Signup, Forgot Password). Deliberately skips the app TopNav —
 * a signed-out visitor shouldn't see navigation for sections that
 * require an account — and centers a single card on the page instead.
 *
 * Usage:
 *   <AuthShell>
 *     <Card>...</Card>
 *   </AuthShell>
 */
export function AuthShell({ children }) {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 px-6 py-12">
      <Link to="/dashboard" className="text-h3 font-bold text-neutral-900">
        WhiteboardPrep
      </Link>
      <div className="w-full max-w-md">{children}</div>
    </main>
  );
}
