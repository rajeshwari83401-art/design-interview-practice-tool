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

function validate({ email, password }) {
  const errors = {};

  if (!email.trim()) {
    errors.email = "Enter your email address.";
  } else if (!isValidEmail(email)) {
    errors.email = "Enter a valid email address, like you@example.com.";
  }

  if (!password) {
    errors.password = "Enter your password.";
  }

  return errors;
}

/**
 * LoginPage — sign in. Fully client-side validated (no backend yet); a
 * successful submit is simulated and lands the user on the Dashboard,
 * same as every other mocked async action in this app.
 */
export default function LoginPage() {
  const navigate = useNavigate();
  const [values, setValues] = useState({ email: "", password: "" });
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
          <CardTitle as="h1">Welcome back</CardTitle>
          <CardSubtitle>Log in to pick up your practice where you left off.</CardSubtitle>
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
            <div className="flex flex-col gap-1.5">
              <Input
                label="Password"
                type="password"
                autoComplete="current-password"
                value={values.password}
                onChange={handleChange("password")}
                onBlur={handleBlur("password")}
                error={visibleError("password")}
              />
              <Link
                to="/forgot-password"
                className="self-end text-caption font-semibold text-primary-600 hover:underline"
              >
                Forgot password?
              </Link>
            </div>
            <Button type="submit" size="lg" loading={isSubmitting} className="mt-2">
              Log In
            </Button>
            <p className="text-center text-small text-neutral-500">
              Don't have an account?{" "}
              <Link to="/signup" className="font-semibold text-primary-600 hover:underline">
                Sign up
              </Link>
            </p>
          </CardContent>
        </form>
      </Card>
    </AuthShell>
  );
}
