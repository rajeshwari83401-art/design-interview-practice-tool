import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate, useSearchParams } from "react-router-dom";
import {
  AlarmClock,
  ArrowLeft,
  CheckCircle2,
  ChevronDown,
  Clock,
  FileQuestion,
} from "lucide-react";
import { PageShell, PageHeader } from "../components/layout";
import {
  Badge,
  DifficultyBadge,
  Button,
  Card,
  CardContent,
  Textarea,
  Modal,
  EmptyState,
  LoadingIndicator,
} from "../components/ui";
import { mockPrompts } from "../data/mock/prompts";

const Excalidraw = lazy(async () => {
  const [, mod] = await Promise.all([
    import("@excalidraw/excalidraw/index.css"),
    import("@excalidraw/excalidraw"),
  ]);
  return { default: mod.Excalidraw };
});

const DURATION_OPTIONS = [20, 30, 45];

function nearestDuration(minutes) {
  return DURATION_OPTIONS.reduce((closest, option) =>
    Math.abs(option - minutes) < Math.abs(closest - minutes) ? option : closest,
  );
}

function formatClock(totalSeconds) {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}:${String(seconds).padStart(2, "0")}`;
}

function formatAnnouncement(remainingSeconds) {
  if (remainingSeconds <= 0) return "Time's up.";
  if (remainingSeconds < 60) {
    return `${remainingSeconds} second${remainingSeconds === 1 ? "" : "s"} remaining.`;
  }
  const minutes = Math.round(remainingSeconds / 60);
  return `${minutes} minute${minutes === 1 ? "" : "s"} remaining.`;
}

/** Seconds at which the timer announces a status update — every 5 minutes,
 * then a few closer checkpoints inside the final minute. Deliberately
 * sparse so the aria-live region doesn't talk over the user every second. */
function buildMilestones(totalSeconds) {
  const milestones = new Set();
  for (let minutesLeft = Math.floor(totalSeconds / 60) - 5; minutesLeft >= 5; minutesLeft -= 5) {
    milestones.add(minutesLeft * 60);
  }
  for (const seconds of [60, 30, 15, 5]) {
    if (seconds < totalSeconds) milestones.add(seconds);
  }
  milestones.add(0);
  return milestones;
}

/**
 * Stub for exporting the Excalidraw scene. Wiring this up to actually
 * read excalidrawAPI.getSceneElements()/getAppState() and call
 * exportToBlob/exportToSvg to produce real JSON + PNG payloads is part
 * of the backend integration phase — for now it's a documented no-op so
 * the submit flow has a clear, single place to hook that in later.
 */
function exportCanvasStub(excalidrawApi) {
  if (!excalidrawApi) return { sceneJson: null, pngDataUrl: null };
  // TODO(backend integration): serialize excalidrawApi.getSceneElements()
  // to JSON and call exportToBlob() for a PNG, then upload both with the
  // attempt instead of returning nulls.
  return { sceneJson: null, pngDataUrl: null };
}

export default function PracticePage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const location = useLocation();

  const prompt = mockPrompts.find((item) => item.id === searchParams.get("prompt"));

  const [phase, setPhase] = useState("setup"); // "setup" | "running" | "timeUp" | "submitted"
  const [selectedDuration, setSelectedDuration] = useState(() =>
    prompt ? nearestDuration(prompt.durationMinutes) : DURATION_OPTIONS[0],
  );
  const [remainingSeconds, setRemainingSeconds] = useState(selectedDuration * 60);
  const [timerAnnouncement, setTimerAnnouncement] = useState("");
  const [promptExpanded, setPromptExpanded] = useState(true);
  const [notes, setNotes] = useState("");
  const [earlySubmitOpen, setEarlySubmitOpen] = useState(false);
  const [leaveConfirmOpen, setLeaveConfirmOpen] = useState(false);
  const [pendingNavigation, setPendingNavigation] = useState(null);

  const endTimeRef = useRef(null);
  const milestonesRef = useRef(new Set());
  const announcedRef = useRef(new Set());
  const excalidrawApiRef = useRef(null);

  const isSessionActive = phase === "running" || phase === "timeUp";

  // Countdown tick — recomputed from a fixed end timestamp (not a naive
  // decrement) so a throttled/backgrounded tab still catches up correctly.
  useEffect(() => {
    if (phase !== "running") return;

    function tick() {
      const remaining = Math.max(0, Math.round((endTimeRef.current - Date.now()) / 1000));
      setRemainingSeconds(remaining);
      if (milestonesRef.current.has(remaining) && !announcedRef.current.has(remaining)) {
        announcedRef.current.add(remaining);
        setTimerAnnouncement(formatAnnouncement(remaining));
      }
      if (remaining <= 0) setPhase("timeUp");
    }

    tick();
    const interval = setInterval(tick, 1000);
    return () => clearInterval(interval);
  }, [phase]);

  // Warn before losing progress: browser-level unload (refresh/close/typed
  // URL) and in-app link clicks (nav pills, profile menu, etc.) alike.
  useEffect(() => {
    if (!isSessionActive) return;

    function handleBeforeUnload(event) {
      event.preventDefault();
      event.returnValue = "";
    }

    function handleDocumentClick(event) {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const anchor = event.target.closest("a[href]");
      if (!anchor || anchor.target === "_blank" || anchor.hasAttribute("download")) return;
      const url = new URL(anchor.href, window.location.href);
      if (url.origin !== window.location.origin) return;
      if (url.pathname === location.pathname && url.search === location.search) return;
      event.preventDefault();
      setPendingNavigation(url.pathname + url.search);
      setLeaveConfirmOpen(true);
    }

    window.addEventListener("beforeunload", handleBeforeUnload);
    document.addEventListener("click", handleDocumentClick, true);
    return () => {
      window.removeEventListener("beforeunload", handleBeforeUnload);
      document.removeEventListener("click", handleDocumentClick, true);
    };
  }, [isSessionActive, location.pathname, location.search]);

  if (!prompt) {
    return (
      <PageShell>
        <PageHeader title="Practice" subtitle="Pick a challenge and start your timed session." />
        <EmptyState
          icon={<FileQuestion className="size-5" aria-hidden="true" />}
          title="No prompt selected"
          description="Choose a design challenge from the Prompt Bank to start a timed session."
          action={
            <Button as={Link} to="/prompts">
              Browse Prompt Bank
            </Button>
          }
        />
      </PageShell>
    );
  }

  function handleStart() {
    const totalSeconds = selectedDuration * 60;
    endTimeRef.current = Date.now() + totalSeconds * 1000;
    milestonesRef.current = buildMilestones(totalSeconds);
    announcedRef.current = new Set();
    setRemainingSeconds(totalSeconds);
    setTimerAnnouncement(`Timer started. ${selectedDuration} minutes remaining.`);
    setPromptExpanded(false);
    setPhase("running");
  }

  function handleSubmitClick() {
    if (remainingSeconds > 0) {
      setEarlySubmitOpen(true);
    } else {
      finalizeSubmit();
    }
  }

  function finalizeSubmit() {
    exportCanvasStub(excalidrawApiRef.current);
    setEarlySubmitOpen(false);
    setPhase("submitted");
  }

  function confirmLeave() {
    setLeaveConfirmOpen(false);
    const target = pendingNavigation;
    setPendingNavigation(null);
    if (target) navigate(target);
  }

  if (phase === "submitted") {
    return (
      <PageShell>
        <Card className="mx-auto max-w-lg">
          <CardContent className="flex flex-col items-center gap-3 py-10 text-center">
            <span
              className="flex size-12 items-center justify-center rounded-full bg-success-100 text-success-700"
              aria-hidden="true"
            >
              <CheckCircle2 className="size-6" />
            </span>
            <h1 className="text-h2 text-neutral-900">Attempt submitted!</h1>
            <p className="max-w-sm text-body text-neutral-500">
              Your {selectedDuration}-minute session on “{prompt.title}” has been recorded.
              Self-review and AI feedback aren't connected yet — check back soon.
            </p>
            <div className="mt-3 flex flex-wrap items-center justify-center gap-3">
              <Button as={Link} to="/dashboard">
                Back to Dashboard
              </Button>
              <Button as={Link} to="/prompts" variant="secondary">
                Browse More Prompts
              </Button>
            </div>
          </CardContent>
        </Card>
      </PageShell>
    );
  }

  if (phase === "setup") {
    return (
      <PageShell>
        <Link
          to="/prompts"
          className="inline-flex w-fit items-center gap-1.5 text-small font-semibold text-neutral-500 hover:text-neutral-900"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          Back to Prompt Bank
        </Link>

        <PageHeader
          title={prompt.title}
          subtitle="Read the brief, choose a session length, then start when you're ready."
        />

        <Card>
          <CardContent className="flex flex-col gap-6">
            <div className="flex flex-wrap items-center gap-2">
              <Badge>{prompt.category}</Badge>
              <DifficultyBadge level={prompt.difficulty} />
              <span className="flex items-center gap-1.5 text-small text-neutral-500">
                <Clock className="size-4" aria-hidden="true" />
                Recommended: {prompt.durationMinutes} min
              </span>
            </div>

            <p className="text-body-lg text-neutral-700">{prompt.description}</p>

            <fieldset className="flex flex-col gap-2">
              <legend className="text-small font-semibold text-neutral-700">
                Session Length
              </legend>
              <div className="flex flex-wrap gap-2">
                {DURATION_OPTIONS.map((minutes) => {
                  const id = `duration-${minutes}`;
                  return (
                    <div key={minutes}>
                      <input
                        type="radio"
                        id={id}
                        name="duration"
                        value={minutes}
                        checked={selectedDuration === minutes}
                        onChange={() => setSelectedDuration(minutes)}
                        className="peer sr-only"
                      />
                      <label
                        htmlFor={id}
                        className="inline-flex cursor-pointer items-center rounded-full border border-neutral-200 px-5 py-2 text-body font-semibold text-neutral-700 transition-colors peer-checked:border-neutral-900 peer-checked:bg-neutral-900 peer-checked:text-white peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-primary-600 hover:bg-neutral-50"
                      >
                        {minutes} min
                      </label>
                    </div>
                  );
                })}
              </div>
            </fieldset>

            <div className="flex flex-col items-start gap-2 border-t border-neutral-100 pt-5">
              <Button size="lg" onClick={handleStart}>
                Start {selectedDuration}-Minute Timer
              </Button>
              <p className="text-caption text-neutral-500">
                Starting begins your countdown immediately — it can't be paused once you begin.
              </p>
            </div>
          </CardContent>
        </Card>
      </PageShell>
    );
  }

  return (
    <div className="mx-auto flex max-w-[1400px] flex-col gap-4 px-4 py-6 sm:px-6">
      <p className="sr-only" role="status" aria-live="polite">
        {timerAnnouncement}
      </p>

      <div className="sticky top-16 z-20 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-neutral-100 bg-white/95 px-4 py-3 shadow-sm backdrop-blur">
        <button
          type="button"
          onClick={() => setPromptExpanded((expanded) => !expanded)}
          aria-expanded={promptExpanded}
          aria-controls="prompt-panel"
          className="flex min-w-0 items-center gap-2 rounded-md text-left text-small font-semibold text-neutral-700 hover:text-neutral-900"
        >
          <ChevronDown
            className={`size-4 shrink-0 transition-transform ${promptExpanded ? "" : "-rotate-90"}`}
            aria-hidden="true"
          />
          <span className="truncate">{prompt.title}</span>
          <span className="sr-only">
            {promptExpanded ? " — hide full prompt" : " — show full prompt"}
          </span>
        </button>

        <div className="flex items-center gap-4">
          <span
            className={`flex items-center gap-1.5 text-h3 tabular-nums ${
              phase === "timeUp" ? "text-danger-600" : "text-neutral-900"
            }`}
          >
            {phase === "timeUp" ? (
              <>
                <AlarmClock className="size-5" aria-hidden="true" />
                Time's up
              </>
            ) : (
              formatClock(remainingSeconds)
            )}
          </span>
          <Button onClick={handleSubmitClick}>Submit</Button>
        </div>
      </div>

      {promptExpanded && (
        <Card id="prompt-panel">
          <CardContent className="flex flex-col gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <Badge>{prompt.category}</Badge>
              <DifficultyBadge level={prompt.difficulty} />
            </div>
            <p className="text-body text-neutral-700">{prompt.description}</p>
          </CardContent>
        </Card>
      )}

      <div className="flex flex-col gap-4 lg:flex-row">
        <div className="h-[560px] flex-1 overflow-hidden rounded-xl border border-neutral-200 bg-white">
          <Suspense
            fallback={
              <div className="flex h-full items-center justify-center">
                <LoadingIndicator text="Loading canvas…" />
              </div>
            }
          >
            <Excalidraw
              excalidrawAPI={(api) => {
                excalidrawApiRef.current = api;
              }}
              theme="light"
            />
          </Suspense>
        </div>

        <div className="w-full lg:w-80 lg:shrink-0">
          <Textarea
            label="Notes"
            value={notes}
            onChange={(event) => setNotes(event.target.value)}
            placeholder="Jot down assumptions, tradeoffs, or things you'd explain out loud in a real interview…"
            helpText="Not graded — just for your own reference."
            className="h-[520px] resize-none"
          />
        </div>
      </div>

      <Modal
        open={earlySubmitOpen}
        onClose={() => setEarlySubmitOpen(false)}
        title="Submit this attempt early?"
        description={`You still have ${formatClock(remainingSeconds)} left on the clock. Once you submit, you can't return to this canvas.`}
        footer={
          <>
            <Button variant="secondary" onClick={() => setEarlySubmitOpen(false)}>
              Keep Working
            </Button>
            <Button onClick={finalizeSubmit}>Submit Now</Button>
          </>
        }
      >
        Make sure your sketch and notes reflect what you want reviewed.
      </Modal>

      <Modal
        open={leaveConfirmOpen}
        onClose={() => setLeaveConfirmOpen(false)}
        title="Leave this practice session?"
        description="You'll lose your sketch and notes for this attempt if you leave now."
        footer={
          <>
            <Button variant="secondary" onClick={() => setLeaveConfirmOpen(false)}>
              Stay on This Page
            </Button>
            <Button variant="danger" onClick={confirmLeave}>
              Leave Without Submitting
            </Button>
          </>
        }
      />
    </div>
  );
}
