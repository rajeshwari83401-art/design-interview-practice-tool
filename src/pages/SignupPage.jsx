import { Link } from "react-router-dom";
import { UserPlus } from "lucide-react";
import { Card, CardContent, EmptyState } from "../components/ui";

/**
 * SignupPage — placeholder auth screen, mirrors LoginPage's minimal
 * centered layout (no app TopNav for signed-out visitors).
 */
export default function SignupPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 px-6 py-12">
      <Link to="/dashboard" className="text-h3 font-bold text-neutral-900">
        WhiteboardPrep
      </Link>
      <Card className="w-full max-w-md">
        <CardContent>
          <EmptyState
            titleAs="h1"
            icon={<UserPlus className="size-5" aria-hidden="true" />}
            title="Sign up isn't built yet"
            description="This screen will let you create an account to save your practice history. Check back soon."
          />
          <p className="mt-4 text-center text-small text-neutral-500">
            Already have an account?{" "}
            <Link to="/login" className="font-semibold text-primary-600 hover:underline">
              Log in
            </Link>
          </p>
        </CardContent>
      </Card>
    </main>
  );
}
