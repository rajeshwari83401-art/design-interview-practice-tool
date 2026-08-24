import { Link } from "react-router-dom";
import { LogIn } from "lucide-react";
import { Card, CardContent, EmptyState } from "../components/ui";

/**
 * LoginPage — placeholder auth screen. Uses its own minimal, centered
 * layout instead of the app TopNav, since a signed-out visitor shouldn't
 * see navigation for sections that require an account.
 */
export default function LoginPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 px-6 py-12">
      <Link to="/dashboard" className="text-h3 font-bold text-neutral-900">
        WhiteboardPrep
      </Link>
      <Card className="w-full max-w-md">
        <CardContent>
          <EmptyState
            titleAs="h1"
            icon={<LogIn className="size-5" aria-hidden="true" />}
            title="Log in isn't built yet"
            description="This screen will let you sign in to track your practice history. Check back soon."
          />
          <p className="mt-4 text-center text-small text-neutral-500">
            Don't have an account?{" "}
            <Link to="/signup" className="font-semibold text-primary-600 hover:underline">
              Sign up
            </Link>
          </p>
        </CardContent>
      </Card>
    </main>
  );
}
