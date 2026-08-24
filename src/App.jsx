import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import { TopNav } from "./components/layout";
import { NAV_ITEMS, AUTH_ROUTES } from "./lib/constants";
import { mockUser } from "./data/mock/user";
import { mockNotifications } from "./data/mock/notifications";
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

export default function App() {
  const location = useLocation();
  const showTopNav = !AUTH_ROUTES.includes(location.pathname);

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-neutral-900 focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to main content
      </a>
      {showTopNav && (
        <TopNav items={NAV_ITEMS} user={mockUser} notifications={mockNotifications} />
      )}
      <div id="main-content" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/prompts" element={<PromptBankPage />} />
          <Route path="/practice" element={<PracticePage />} />
          <Route path="/practice/review" element={<SelfReviewPage />} />
          <Route path="/practice/feedback" element={<AiFeedbackPage />} />
          <Route path="/progress" element={<ProgressPage />} />
          <Route path="/progress/:attemptId" element={<AttemptDetailPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
          <Route path="/preview" element={<ComponentPreview />} />
        </Routes>
      </div>
    </>
  );
}
