import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthShell } from "../components/layout";
import {
  Card,
  CardHeader,
  CardTitle,
  CardSubtitle,
  CardContent,
  Input,
  Button,
  GoogleIcon,
} from "../components/ui";
import { isValidEmail } from "../lib/utils";
import { signUp, signInWithGoogle, mapAuthError } from "../lib/auth";

function validate({ email, password, confirmPassword }) {
  const errors = {};

  if (!email.trim()) {
    errors.email = "Enter your email address.";
  } else if (!isValidEmail(email)) {
    errors.email = "Enter a valid email address, like you@example.com.";
  }

  if (!password) {
    errors.password = "Create a password.";
  } else if (password.length < 8) {
    errors.password = "Password must be at least 8 characters.";
  }

  if (!confirmPassword) {
    errors.confirmPassword = "Re-enter your password to confirm it.";
  } else if (password && confirmPassword !== password) {
    errors.confirmPassword = "Passwords don't match.";
  }

  return errors;
}

/**
 * SignupPage — create an account with Firebase Auth (email/password).
 * Client-side validated first, then a real account is created; Firebase
 * Auth error codes are mapped to the same field-level error style as
 * local validation, or a page-level banner for errors that aren't tied
 * to a specific field.
 */
export default function SignupPage() {
  const navigate = useNavigate();
  const [values, setValues] = useState({ email: "", password: "", confirmPassword: "" });
  const [touched, setTouched] = useState({});
  const [submitAttempted, setSubmitAttempted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isGoogleSubmitting, setIsGoogleSubmitting] = useState(false);
  const [authError, setAuthError] = useState(null);
  const [formError, setFormError] = useState("");

  const errors = validate(values);
  const visibleError = (field) =>
    (touched[field] || submitAttempted ? errors[field] : undefined) ??
    (authError?.field === field ? authError.message : undefined);

  function handleChange(field) {
    return (event) => {
      setValues((prev) => ({ ...prev, [field]: event.target.value }));
      setAuthError(null);
      setFormError("");
    };
  }

  function handleBlur(field) {
    return () => setTouched((prev) => ({ ...prev, [field]: true }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (isSubmitting) return;
    setSubmitAttempted(true);
    if (Object.keys(errors).length > 0) return;

    setAuthError(null);
    setFormError("");
    setIsSubmitting(true);
    try {
      await signUp(values.email, values.password);
      navigate("/dashboard");
    } catch (error) {
      const mapped = mapAuthError(error);
      if (mapped.field) {
        setAuthError(mapped);
      } else {
        setFormError(mapped.message);
      }
      setIsSubmitting(false);
    }
  }

  async function handleGoogleSignIn() {
    if (isGoogleSubmitting) return;
    setAuthError(null);
    setFormError("");
    setIsGoogleSubmitting(true);
    try {
      await signInWithGoogle();
      navigate("/dashboard");
    } catch (error) {
      setFormError(mapAuthError(error).message);
      setIsGoogleSubmitting(false);
    }
  }

  return (
    <AuthShell>
      <Card>
        <CardHeader>
          <CardTitle as="h1">Create your account</CardTitle>
          <CardSubtitle>Start practicing design interviews with timed, scored sessions.</CardSubtitle>
        </CardHeader>
        <form onSubmit={handleSubmit} noValidate>
          <CardContent className="flex flex-col gap-4">
            {formError && (
              <p role="alert" className="text-caption font-medium text-danger-600">
                {formError}
              </p>
            )}
            <Button
              type="button"
              variant="secondary"
              size="lg"
              loading={isGoogleSubmitting}
              disabled={isSubmitting}
              onClick={handleGoogleSignIn}
            >
              {!isGoogleSubmitting && <GoogleIcon className="size-5" />}
              Continue with Google
            </Button>
            <div className="flex items-center gap-3" role="presentation">
              <div className="h-px flex-1 bg-neutral-200" />
              <span className="text-caption text-neutral-500">or</span>
              <div className="h-px flex-1 bg-neutral-200" />
            </div>
            <Input
              label="Email"
              type="email"
              autoComplete="email"
              value={values.email}
              onChange={handleChange("email")}
              onBlur={handleBlur("email")}
              error={visibleError("email")}
            />
            <Input
              label="Password"
              type="password"
              autoComplete="new-password"
              helpText="At least 8 characters."
              value={values.password}
              onChange={handleChange("password")}
              onBlur={handleBlur("password")}
              error={visibleError("password")}
            />
            <Input
              label="Confirm Password"
              type="password"
              autoComplete="new-password"
              value={values.confirmPassword}
              onChange={handleChange("confirmPassword")}
              onBlur={handleBlur("confirmPassword")}
              error={visibleError("confirmPassword")}
            />
            <Button
              type="submit"
              size="lg"
              loading={isSubmitting}
              disabled={isGoogleSubmitting}
              className="mt-2"
            >
              Create Account
            </Button>
            <p className="text-center text-small text-neutral-500">
              Already have an account?{" "}
              <Link to="/login" className="font-semibold text-primary-600 hover:underline">
                Log in
              </Link>
            </p>
          </CardContent>
        </form>
      </Card>
    </AuthShell>
  );
}
