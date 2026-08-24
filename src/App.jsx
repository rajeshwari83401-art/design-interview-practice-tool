import { Routes, Route } from "react-router-dom";
import { TopNav } from "./components/layout";
import { PageShell } from "./components/layout/PageShell";
import { EmptyState } from "./components/ui";
import { NAV_ITEMS } from "./lib/constants";
import ComponentPreview from "./pages/ComponentPreview";

function ComingSoon({ title }) {
  return (
    <PageShell>
      <EmptyState
        title={`${title} is coming soon`}
        description="This screen hasn't been built yet — check back after the next round of work."
      />
    </PageShell>
  );
}

export default function App() {
  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-neutral-900 focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to main content
      </a>
      <TopNav items={NAV_ITEMS} />
      <div id="main-content">
        <Routes>
          <Route path="/" element={<ComponentPreview />} />
          <Route path="/practice" element={<ComingSoon title="Practice" />} />
          <Route path="/history" element={<ComingSoon title="History" />} />
        </Routes>
      </div>
    </>
  );
}
