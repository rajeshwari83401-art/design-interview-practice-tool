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
} from "../components/ui";
import { isValidEmail } from "../lib/utils";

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
 * SignupPage — create an account. Fully client-side validated (no
 * backend yet); a successful submit is simulated and lands the user on
 * the Dashboard, same as every other mocked async action in this app.
 */
export default function SignupPage() {
  const navigate = useNavigate();
  const [values, setValues] = useState({ email: "", password: "", confirmPassword: "" });
  const [touched, setTouched] = useState({});
  const [submitAttempted, setSubmitAttempted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const errors = validate(values);
  const visibleError = (field) => (touched[field] || submitAttempted ? errors[field] : undefined);

  function handleChange(field) {
    return (event) => setValues((prev) => ({ ...prev, [field]: event.target.value }));
  }

  function handleBlur(field) {
    return () => setTouched((prev) => ({ ...prev, [field]: true }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (isSubmitting) return;
    setSubmitAttempted(true);
    if (Object.keys(errors).length > 0) return;

    setIsSubmitting(true);
    setTimeout(() => {
      navigate("/dashboard");
    }, 900);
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
            <Button type="submit" size="lg" loading={isSubmitting} className="mt-2">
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
