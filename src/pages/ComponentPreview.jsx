import { useState } from "react";
import { Award, Flame, Timer, Sparkles } from "lucide-react";
import { PageShell, PageHeader } from "../components/layout";
import {
  Button,
  Card,
  CardHeader,
  CardTitle,
  CardSubtitle,
  CardContent,
  Badge,
  TrendBadge,
  StatCard,
  Tabs,
  TabPanel,
  Input,
  Select,
  Textarea,
  ProgressBar,
  LoadingIndicator,
  EmptyState,
} from "../components/ui";
import { TrendLineChart, BarChart } from "../components/charts";
import { mockUser, getAttemptsForUser, getSelfScoreForAttempt } from "../data/mock";
import { scorePercent } from "../data/rubric";
import { formatShortDate } from "../lib/utils";
import { mockRubricScores } from "../data/mock/scores";

const previewAttempts = getAttemptsForUser(mockUser.id);
const previewSelfScores = previewAttempts.map((attempt) => scorePercent(getSelfScoreForAttempt(attempt.id).scores));
const previewAverageScore = Math.round(
  previewSelfScores.reduce((sum, value) => sum + value, 0) / previewSelfScores.length,
);

/**
 * ComponentPreview — a temporary showcase page proving the design system
 * and shared component library render correctly and match the target
 * aesthetic. This is NOT a real product screen; real pages (Dashboard,
 * Practice, History, etc.) replace this next.
 */
export default function ComponentPreview() {
  const [tab, setTab] = useState("overview");
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState("");

  function handleEmailChange(event) {
    const nextValue = event.target.value;
    setEmail(nextValue);
    if (nextValue && !nextValue.includes("@")) {
      setEmailError("Enter a valid email address, like you@example.com.");
    } else {
      setEmailError("");
    }
  }

  return (
    <PageShell>
      <PageHeader
        title="Component Library Preview"
        subtitle="A working sample of the shared UI kit — every screen in WhiteboardPrep will be built from these pieces."
      />

      {/* Hero card — one gradient card per screen */}
      <Card variant="gradient" className="text-white">
        <CardContent className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-col gap-2">
            <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-caption font-semibold">
              <Sparkles className="size-3.5" aria-hidden="true" />
              Welcome back, {mockUser.name.split(" ")[0]}
            </span>
            <h2 className="text-h1 text-white">Ready for today's timed practice?</h2>
            <p className="max-w-md text-body-lg text-white">
              Pick a design challenge, sketch your solution under a countdown, then get scored by
              a rubric and AI feedback.
            </p>
          </div>
          <Button variant="secondary" size="lg" className="shrink-0">
            Start Practice
          </Button>
        </CardContent>
      </Card>

      {/* Stat cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard
          label="Average Score"
          value={`${previewAverageScore}%`}
          delta={4}
          deltaSuffix="%"
          icon={<Award className="size-4" aria-hidden="true" />}
        />
        <StatCard
          label="Attempts Completed"
          value={previewAttempts.length}
          delta={2}
          icon={<Flame className="size-4" aria-hidden="true" />}
        />
        <StatCard
          label="Best Streak"
          value="5 days"
          delta={-1}
          deltaSuffix=" days"
          icon={<Timer className="size-4" aria-hidden="true" />}
        />
      </div>

      {/* Tabs + trend chart */}
      <Card>
        <CardHeader>
          <CardTitle>Progress Over Time</CardTitle>
          <CardSubtitle>Rubric score by attempt</CardSubtitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <Tabs
            label="Progress chart view"
            items={[
              { value: "overview", label: "Score Trend" },
              { value: "rubric", label: "Latest Rubric" },
            ]}
            value={tab}
            onChange={setTab}
          />
          <TabPanel value="overview" active={tab} groupId="progress">
            <TrendLineChart
              ariaLabel={`Rubric score by attempt across the last ${previewAttempts.length} attempts, trending from ${previewSelfScores[0]} to ${previewSelfScores[previewSelfScores.length - 1]}`}
              data={previewAttempts.map((a, i) => ({ label: formatShortDate(a.timestamp), value: previewSelfScores[i] }))}
              valueSuffix="%"
            />
          </TabPanel>
          <TabPanel value="rubric" active={tab} groupId="progress">
            <BarChart
              ariaLabel="Rubric scores by criterion for the most recent attempt"
              data={mockRubricScores}
            />
          </TabPanel>
        </CardContent>
      </Card>

      {/* Buttons, badges, progress */}
      <Card>
        <CardHeader>
          <CardTitle>Buttons, Badges &amp; Status</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-6">
          <div className="flex flex-wrap items-center gap-3">
            <Button>Start Practice</Button>
            <Button variant="secondary">Save Draft</Button>
            <Button variant="ghost">Cancel</Button>
            <Button variant="danger">Delete Attempt</Button>
            <Button loading>Generating Feedback</Button>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Badge tone="primary">Intermediate</Badge>
            <Badge tone="neutral">Mobile</Badge>
            <TrendBadge value={6} suffix="%" />
            <TrendBadge value={-3} suffix="%" />
            <LoadingIndicator text="Generating your feedback…" size="sm" />
          </div>
          <ProgressBar label="Time remaining" value={18} max={20} tone="danger" />
        </CardContent>
      </Card>

      {/* Form fields */}
      <Card>
        <CardHeader>
          <CardTitle>Form Fields</CardTitle>
          <CardSubtitle>Labeled inputs with inline validation</CardSubtitle>
        </CardHeader>
        <CardContent className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <Input
            label="Email"
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={handleEmailChange}
            error={emailError}
          />
          <Select
            label="Difficulty"
            defaultValue="beginner"
            options={[
              { value: "beginner", label: "Beginner" },
              { value: "intermediate", label: "Intermediate" },
              { value: "advanced", label: "Advanced" },
            ]}
          />
          <Textarea
            label="What would you do differently next time?"
            placeholder="Reflect on your process, not just the outcome…"
            className="sm:col-span-2"
          />
        </CardContent>
      </Card>

      {/* Empty state */}
      <EmptyState
        titleAs="h2"
        title="No attempts yet"
        description="Start your first timed practice to see it here."
        action={<Button>Start Practice</Button>}
      />
    </PageShell>
  );
}
