import { Link } from "react-router-dom";
import { KeyRound } from "lucide-react";
import { AuthShell } from "../components/layout";
import { Card, CardContent, EmptyState, Button } from "../components/ui";

/**
 * ForgotPasswordPage — placeholder destination for the Login screen's
 * "Forgot password?" link. Password reset isn't wired up yet; this
 * exists so the link has somewhere real to go instead of a dead end.
 */
export default function ForgotPasswordPage() {
  return (
    <AuthShell>
      <Card>
        <CardContent>
          <EmptyState
            titleAs="h1"
            icon={<KeyRound className="size-5" aria-hidden="true" />}
            title="Password reset isn't built yet"
            description="This screen will let you reset your password by email. Check back soon."
            action={
              <Button as={Link} to="/login">
                Back to Log In
              </Button>
            }
          />
        </CardContent>
      </Card>
    </AuthShell>
  );
}
