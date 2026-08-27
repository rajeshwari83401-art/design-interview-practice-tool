import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import { TopNav } from "./components/layout";
import { LoadingIndicator } from "./components/ui";
import { NAV_ITEMS, AUTH_ROUTES } from "./lib/constants";
import { mockNotifications } from "./data/mock/notifications";
import { useAuth } from "./contexts/AuthContext";
import ComponentPreview from "./pages/ComponentPreview";
import DashboardPage from "./pages/DashboardPage";
import PromptBankPage from "./pages/PromptBankPage";
import PracticePage from "./pages/PracticePage";
import SelfReviewPage from "./pages/SelfReviewPage";
import AiFeedbackPage from "./pages/AiFeedbackPage";
import ProgressPage from "./pages/ProgressPage";
import AttemptDetailPage from "./pages/AttemptDetailPage";
import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";
import ForgotPasswordPage from "./pages/ForgotPasswordPage";

/** Redirects an unauthenticated visitor to Login. Auth status is already
 * resolved by the time this renders — App holds every route behind the
 * isLoading gate below, so there's no flash of protected content. */
function ProtectedRoute({ children }) {
  const { user } = useAuth();
  const location = useLocation();

  if (!user) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }
  return children;
}

export default function App() {
  const location = useLocation();
  const { user, isLoading } = useAuth();
  const showTopNav = !AUTH_ROUTES.includes(location.pathname) && Boolean(user);

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <LoadingIndicator text="Loading…" />
      </div>
    );
  }

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-neutral-900 focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to main content
      </a>
      {showTopNav && <TopNav items={NAV_ITEMS} user={user} notifications={mockNotifications} />}
      <div id="main-content" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <DashboardPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/prompts"
            element={
              <ProtectedRoute>
                <PromptBankPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/practice"
            element={
              <ProtectedRoute>
                <PracticePage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/practice/review"
            element={
              <ProtectedRoute>
                <SelfReviewPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/practice/feedback"
            element={
              <ProtectedRoute>
                <AiFeedbackPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/progress"
            element={
              <ProtectedRoute>
                <ProgressPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/progress/:attemptId"
            element={
              <ProtectedRoute>
                <AttemptDetailPage />
              </ProtectedRoute>
            }
          />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
          <Route path="/preview" element={<ComponentPreview />} />
        </Routes>
      </div>
    </>
  );
}
