import { RUBRIC_CRITERIA } from "../rubric";

/**
 * One AI feedback record per attempt, matching the same 15 attempts as
 * mockSelfScores. AI scores mostly track close to the self-scores but
 * diverge meaningfully on a couple of attempts (a3 scores noticeably
 * higher than the self-review, a9 noticeably lower) — that gap between
 * self-perception and AI scoring is a real feature the Progress
 * Dashboard and Attempt Detail screens are built to surface.
 */
export const mockAiFeedback = [
  {
    attemptId: "a1",
    scores: {
      problemFraming: 2,
      userConsideration: 3,
      structureOfThought: 3,
      tradeoffReasoning: 2,
      communicationClarity: 3,
    },
    justifications: {
      problemFraming:
        "The core goal — get a first-time user to checkout fast — was stated, but the actual problem behind onboarding drop-off wasn't explored much further than that.",
      userConsideration:
        "Covered the first-time shopper well, but didn't consider what happens for a user who abandons partway through their first order.",
      structureOfThought: "The three-screen flow was clearly laid out and easy to follow start to finish.",
      tradeoffReasoning:
        "Deferring account creation was a reasonable call, but there was no discussion of what was given up by doing that.",
      communicationClarity:
        "The screens and their purpose were labeled clearly enough to follow without much extra explanation.",
    },
    overallSummary:
      "A clean, fast onboarding flow with the right instinct to defer account creation, but the reasoning behind that decision and the abandoned-order edge case both stayed unexplored. Strong start structurally — the next level up is naming why each cut was made.",
  },
  {
    attemptId: "a2",
    scores: {
      problemFraming: 3,
      userConsideration: 2,
      structureOfThought: 3,
      tradeoffReasoning: 3,
      communicationClarity: 3,
    },
    justifications: {
      problemFraming: "Correctly identified that most visitors just want the recipe steps, not the surrounding article.",
      userConsideration:
        "Focused mainly on the reading experience; didn't consider users who want to print, save, or scale ingredient quantities.",
      structureOfThought: "Sticky ingredients plus numbered steps is a logical, easy-to-follow structure.",
      tradeoffReasoning:
        "Collapsing the article content by default was explained as a deliberate trade against SEO and storytelling value.",
      communicationClarity: "The layout choices were easy to follow from the sketch alone.",
    },
    overallSummary:
      "The core reading experience is solid, and the sticky-ingredients idea directly answers the stated problem. Saving and printing, and quantity scaling, are common enough real-world needs to be worth at least a sentence of trade-off reasoning next time.",
  },
  {
    attemptId: "a3",
    scores: {
      problemFraming: 4,
      userConsideration: 4,
      structureOfThought: 4,
      tradeoffReasoning: 3,
      communicationClarity: 4,
    },
    justifications: {
      problemFraming:
        "Reducing the dashboard to a single 'money left to spend' number is a strong, well-articulated read on what actually matters to this user.",
      userConsideration:
        "Clearly designed around someone who finds spreadsheets intimidating, not a power user — the drill-down structure respects that.",
      structureOfThought:
        "The progression from headline number to category breakdown is logical and mirrors how someone would naturally ask 'why' after seeing the number.",
      tradeoffReasoning:
        "Choosing one number over a chart-heavy overview is a real trade-off that was made but not explicitly defended.",
      communicationClarity:
        "The hierarchy of information is clear enough that the reasoning behind it doesn't need much extra explanation.",
    },
    overallSummary:
      "This scored noticeably higher than the self-review suggested — the single-number framing is a genuinely strong, user-appropriate simplification, even though the categorization details were sketched loosely. Don't undersell a good instinct just because the supporting detail wasn't fully fleshed out.",
  },
  {
    attemptId: "a4",
    scores: {
      problemFraming: 3,
      userConsideration: 3,
      structureOfThought: 4,
      tradeoffReasoning: 3,
      communicationClarity: 3,
    },
    justifications: {
      problemFraming: "Identified the real problem — silent, unclear errors — clearly before jumping to the redesign.",
      userConsideration:
        "Screen-reader announcement and focus movement show real consideration for assistive-tech users, though it wasn't verified with an actual script.",
      structureOfThought:
        "Each fix — icon and text, focus movement, specific messaging — was introduced in a clear, logical order.",
      tradeoffReasoning:
        "No real trade-off was surfaced here, since the accessible pattern is close to strictly better with little downside worth weighing.",
      communicationClarity: "The description of what was changed and why was easy to follow.",
    },
    overallSummary:
      "Hits the core accessible-forms patterns — icon-paired errors, explicit text, focus management — that this kind of prompt is really testing for. The one gap is verification: describing the intended screen-reader behavior isn't quite the same as confirming it.",
  },
  {
    attemptId: "a5",
    scores: {
      problemFraming: 4,
      userConsideration: 3,
      structureOfThought: 4,
      tradeoffReasoning: 3,
      communicationClarity: 4,
    },
    justifications: {
      problemFraming: "Framed the problem correctly as reducing rider anxiety during an uncertain wait, not just showing a map.",
      userConsideration:
        "Solid for the common case, but the rider who needs to reach the driver during a problem — not just check location — got less attention.",
      structureOfThought:
        "ETA, map pin, and contact action were introduced in a sensible order matching what a rider would want to know first.",
      tradeoffReasoning:
        "Choosing a map-first layout over a text-status-first one is implied but never directly argued for.",
      communicationClarity: "Easy to follow what each element on the screen is for.",
    },
    overallSummary:
      "Covers the core waiting-for-a-driver moment well. The flagged gap — the driver running late — is exactly the kind of edge case that separates a good answer from a complete one, so it's a fair thing to come back to.",
  },
  {
    attemptId: "a6",
    scores: {
      problemFraming: 3,
      userConsideration: 3,
      structureOfThought: 3,
      tradeoffReasoning: 2,
      communicationClarity: 3,
    },
    justifications: {
      problemFraming: "The three tasks — payment, invoices, seats — were correctly identified as what this page needs to support.",
      userConsideration: "Reasonable default assumption of a company admin, though no specific admin workflow was walked through.",
      structureOfThought: "The tab structure is logical, even if it turned out to be more structure than the content needed.",
      tradeoffReasoning:
        "The self-review already flagged this — splitting into tabs was a real trade-off (more clicks vs. less scanning) that wasn't argued for over a single page.",
      communicationClarity: "What was sketched — the tabs — was clear, but there wasn't much of the actual page content to evaluate.",
    },
    overallSummary:
      "This one ran out of steam before getting past the navigation shell — the tab structure is reasonable but adds complexity that wasn't clearly earned for a page this simple. Worth practicing time-boxing the structural decision so more time is left for the actual content.",
  },
  {
    attemptId: "a7",
    scores: {
      problemFraming: 4,
      userConsideration: 4,
      structureOfThought: 4,
      tradeoffReasoning: 4,
      communicationClarity: 4,
    },
    justifications: {
      problemFraming: "Correctly framed this as a self-serve comparison problem, not a marketing page.",
      userConsideration:
        "Highlighting only the two or three differences that matter shows real empathy for a visitor comparing plans without help.",
      structureOfThought:
        "Three-tier comparison table with a recommended plan is a clear, conventional, easy-to-follow structure.",
      tradeoffReasoning:
        "Explicitly weighed showing every feature against showing only the differentiators, and picked the latter with a stated reason.",
      communicationClarity:
        "The recommended-plan highlight and the described toggle behavior were both easy to follow even without a full mockup.",
    },
    overallSummary:
      "A well-reasoned, complete answer — the decision to surface only meaningful differences instead of a full feature matrix is exactly the kind of trade-off this prompt is looking for. The annual/monthly toggle being described rather than sketched is a minor gap, not a real weakness.",
  },
  {
    attemptId: "a8",
    scores: {
      problemFraming: 4,
      userConsideration: 3,
      structureOfThought: 4,
      tradeoffReasoning: 3,
      communicationClarity: 4,
    },
    justifications: {
      problemFraming:
        "Correctly identified that a shopper wants two things at a glance: current balance and progress to the next reward.",
      userConsideration:
        "Good for the browsing shopper; the redemption moment itself — what happens after tapping 'redeem' — wasn't designed.",
      structureOfThought: "Balance and progress above the fold, rewards list below, is a clear and sensible hierarchy.",
      tradeoffReasoning:
        "Leaning on the progress bar as the visual centerpiece is a reasonable choice but wasn't weighed against alternatives.",
      communicationClarity: "Easy to see what the screen is prioritizing and why, just from the layout described.",
    },
    overallSummary:
      "The at-a-glance framing is right for this use case, and the layout hierarchy backs it up. The redemption flow itself is the natural next screen to design — right now the reward feels visible but not really reachable.",
  },
  {
    attemptId: "a9",
    scores: {
      problemFraming: 3,
      userConsideration: 3,
      structureOfThought: 3,
      tradeoffReasoning: 3,
      communicationClarity: 3,
    },
    justifications: {
      problemFraming:
        "The 'this week vs last week' framing is a reasonable read of the problem, but it wasn't checked against what the sales lead actually said they look for.",
      userConsideration: "Designed generically for 'a sales lead' rather than the specific morning-check habit described in the prompt.",
      structureOfThought:
        "The layout is logical on its own, but the reasoning for why a trend line specifically — over, say, a simple percent change — was never explained.",
      tradeoffReasoning:
        "This is the main gap — there's no stated reason for choosing a trend line over a simpler comparison, and no path from the overview into an individual deal, which most sales dashboards need.",
      communicationClarity: "The overview itself communicates clearly, but the reasoning behind the choices doesn't come through in the write-up.",
    },
    overallSummary:
      "This scored lower than the self-review — the visual structure is fine, but the self-review's own admission (no explanation for the trend line, no drill-down path) is exactly what's missing here. A confident-looking layout without stated reasoning reads as less considered than it might actually be, so it's worth over-explaining the 'why' next time rather than under-explaining it.",
  },
  {
    attemptId: "a10",
    scores: {
      problemFraming: 4,
      userConsideration: 4,
      structureOfThought: 5,
      tradeoffReasoning: 4,
      communicationClarity: 4,
    },
    justifications: {
      problemFraming: "Correctly treated ballot review as a trust-critical moment, not just another form screen.",
      userConsideration:
        "Narrating the flow as if reading it aloud is exactly the right way to check this against screen-reader users' real experience.",
      structureOfThought:
        "Flagging the per-race heading gap and fixing it, then requiring explicit confirmation before submit, shows a clear, well-ordered line of reasoning.",
      tradeoffReasoning:
        "Requiring an explicit confirmation step over a single tap is a deliberate trade of speed for certainty, and it's the right one for this use case.",
      communicationClarity: "The reasoning for each fix was stated clearly enough to follow without needing to see the actual screen.",
    },
    overallSummary:
      "One of the stronger attempts so far — self-narrating the flow surfaced a real, specific accessibility gap (per-race headings) rather than a generic checklist item, and the explicit-confirmation trade-off is well-justified for a voting flow specifically.",
  },
  {
    attemptId: "a11",
    scores: {
      problemFraming: 5,
      userConsideration: 4,
      structureOfThought: 5,
      tradeoffReasoning: 4,
      communicationClarity: 5,
    },
    justifications: {
      problemFraming: "Correctly narrowed the problem to speed for an existing routine, which is the actual bottleneck for this user.",
      userConsideration:
        "Explicitly separating the returning-user case from the first-run case shows real awareness that not every user is the same.",
      structureOfThought:
        "Two-tap default with an easy adjustment path, plus a distinct first-run flow, is cleanly reasoned from problem to solution.",
      tradeoffReasoning:
        "Defaulting to the last-used exercise trades a little flexibility for a lot of speed, and that trade is explicitly named.",
      communicationClarity: "Extremely easy to follow — the two flows (returning vs. first-run) and why they're different are both clear.",
    },
    overallSummary:
      "A tight, well-reasoned answer. Explicitly designing two different paths for returning vs. first-time users — rather than one compromise flow — is a mark of a more mature answer than most attempts at this prompt.",
  },
  {
    attemptId: "a12",
    scores: {
      problemFraming: 4,
      userConsideration: 4,
      structureOfThought: 5,
      tradeoffReasoning: 4,
      communicationClarity: 5,
    },
    justifications: {
      problemFraming: "A much sharper read of the actual problem this time — 'where do I go to do X' — compared to the first attempt at this same prompt.",
      userConsideration: "The overview-first structure matches how an admin actually approaches this page: check status, then act.",
      structureOfThought:
        "Overview screen with details one level down is simpler and more logical than the earlier tabbed structure, and it's explicitly compared against that first attempt.",
      tradeoffReasoning:
        "Explicitly weighed against the previous tabbed approach and explained why the flatter structure wins for a page this size.",
      communicationClarity: "Very clear — comparing directly against the earlier attempt makes the reasoning easy to follow.",
    },
    overallSummary:
      "A clear improvement on the same prompt from a few weeks earlier — the earlier tabbed structure is replaced with a simpler overview-first layout, and, unlike last time, the reasoning for that structural choice is actually spelled out.",
  },
  {
    attemptId: "a13",
    scores: {
      problemFraming: 5,
      userConsideration: 5,
      structureOfThought: 4,
      tradeoffReasoning: 5,
      communicationClarity: 5,
    },
    justifications: {
      problemFraming: "Correctly identified that cross-device continuity, not the row's visual design, is the real problem here.",
      userConsideration: "Designed specifically around someone bouncing between phone, TV, and laptop, which is exactly the described user.",
      structureOfThought:
        "The reasoning from 'progress must update live' to 'swap finished episodes for up next' is logical, if slightly terse.",
      tradeoffReasoning:
        "Explicitly chose to update progress on playback stop rather than app close, and explained the reliability trade-off that decision solves.",
      communicationClarity:
        "Both the live-update behavior and the finished-episode handling are explained clearly enough to picture immediately.",
    },
    overallSummary:
      "A near-complete answer — correctly zeroing in on cross-device sync as the actual problem, rather than treating this as a visual redesign exercise, and backing that up with a specific, well-reasoned implementation detail.",
  },
  {
    attemptId: "a14",
    scores: {
      problemFraming: 4,
      userConsideration: 4,
      structureOfThought: 4,
      tradeoffReasoning: 4,
      communicationClarity: 4,
    },
    justifications: {
      problemFraming: "Correctly framed the core problem as combining multiple filter dimensions without losing the user's place.",
      userConsideration: "Removable filter chips are a thoughtful touch for a user who's iterating on their search over multiple visits.",
      structureOfThought: "The filter bar to live-updating results flow is logical and easy to follow.",
      tradeoffReasoning:
        "Time was explicitly reallocated toward the filter bar over the results list, and that trade-off was named rather than left implicit.",
      communicationClarity: "Clear throughout, including the honest note about where the remaining time went.",
    },
    overallSummary:
      "Solid, if a notch below the last couple of attempts — the filter bar itself is well-reasoned, but the results list, arguably the more important half of a search experience, got less attention. Being upfront about that trade-off is a good habit to keep.",
  },
  {
    attemptId: "a15",
    scores: {
      problemFraming: 5,
      userConsideration: 5,
      structureOfThought: 5,
      tradeoffReasoning: 5,
      communicationClarity: 5,
    },
    justifications: {
      problemFraming:
        "Correctly treated full keyboard operability as a first-class requirement across the entire flow, not just the final form.",
      userConsideration:
        "Actually testing the flow with only a keyboard, rather than reasoning about it abstractly, is exactly what this prompt calls for.",
      structureOfThought:
        "Systematically found and fixed each keyboard gap — the modal focus trap, then custom controls — in a clear, logical order.",
      tradeoffReasoning:
        "Explicitly chose visible focus rings and arrow-key support over relying on default browser behavior, for controls that need it.",
      communicationClarity:
        "Extremely clear — each specific fix and the method used to find it (manual keyboard-only testing) is easy to follow.",
    },
    overallSummary:
      "The strongest attempt in this history — actually testing the flow with a keyboard instead of just describing intended behavior, and fixing real, specific issues (a focus trap, missing arrow-key support) rather than a generic accessibility pass. This is what a complete, verified answer looks like.",
  },
];

const LOW_JUSTIFICATIONS = {
  problemFraming: "The problem wasn't clearly restated before moving into solutions — worth spelling out explicitly next time.",
  userConsideration: "The write-up doesn't say much about who the user is or what they specifically need here.",
  structureOfThought: "The approach reads as a bit scattered — try laying out problem, then approach, then solution in order.",
  tradeoffReasoning: "No alternatives were mentioned, so it's unclear what else was considered before landing on this path.",
  communicationClarity: "Someone unfamiliar with the prompt would have a hard time following the reasoning from the notes alone.",
};
const MID_JUSTIFICATIONS = {
  problemFraming: "The problem was named, though the underlying constraint or goal could have been stated more explicitly.",
  userConsideration: "Shows awareness of the user, but a few real-world needs or edge cases aren't addressed.",
  structureOfThought: "Generally organized and easy to follow, with a couple of points where the logic jumps ahead.",
  tradeoffReasoning: "An alternative is implied but not directly argued against — naming it explicitly would strengthen this.",
  communicationClarity: "Mostly clear, though a couple of decisions would benefit from a sentence of extra explanation.",
};
const HIGH_JUSTIFICATIONS = {
  problemFraming: "The actual problem was clearly restated in the user's own words before any solution was proposed.",
  userConsideration: "Specific, concrete user needs were named and clearly shaped the resulting decisions.",
  structureOfThought: "The reasoning moves logically from problem to approach to solution, with nothing scattered or out of order.",
  tradeoffReasoning: "At least one real alternative was named and a clear reason given for choosing this path over it.",
  communicationClarity: "Easy to follow end to end — someone unfamiliar with the prompt could follow the reasoning from the notes alone.",
};

function bandFor(score) {
  if (score <= 2) return LOW_JUSTIFICATIONS;
  if (score === 3) return MID_JUSTIFICATIONS;
  return HIGH_JUSTIFICATIONS;
}

/**
 * Generates AI-style feedback for a self-review that was just submitted
 * in the live Practice → Self-Review → AI Feedback flow. There's no
 * backend yet, so this session isn't a persisted attempt in
 * mockAttempts — it can't be looked up by attemptId the way the
 * historical feedback above is, so instead it derives plausible AI
 * scores directly from the self-scores just entered (each nudged by
 * -1/0/+1 and clamped to 1-5) and picks a templated justification for
 * the resulting score band. Swap this for a real Claude API call once
 * the backend exists.
 */
function simulateAiFeedback(selfScores) {
  const jitterByCriterion = { problemFraming: 1, userConsideration: 0, structureOfThought: 1, tradeoffReasoning: -1, communicationClarity: 0 };
  const scores = {};
  const justifications = {};

  RUBRIC_CRITERIA.forEach((criterion) => {
    const selfValue = selfScores[criterion.id] ?? 3;
    const aiValue = Math.max(1, Math.min(5, selfValue + (jitterByCriterion[criterion.id] ?? 0)));
    scores[criterion.id] = aiValue;
    justifications[criterion.id] = bandFor(aiValue)[criterion.id];
  });

  const total = RUBRIC_CRITERIA.reduce((sum, criterion) => sum + scores[criterion.id], 0);
  const overallSummary =
    total >= 21
      ? "A strong, well-reasoned attempt overall — the write-up clearly explains what was decided and why, with only minor gaps."
      : total >= 14
        ? "A solid attempt with a reasonable structure. The biggest opportunity is naming trade-offs explicitly — call out what was considered and rejected, not just what was landed on."
        : "The core idea is there, but the reasoning needs to be spelled out more — restate the problem up front, and explain why this path was chosen over the alternatives.";

  return { scores, justifications, overallSummary };
}

/**
 * Simulates the (future) async call to generate AI feedback for a
 * freshly-submitted self-review. Always resolves after a short delay —
 * standing in for a real Claude API request. The delay alone is enough
 * to exercise the loading state; the error path is exercised with a
 * temporary local override during manual testing, not by real users.
 */
export function requestAiFeedback(selfScores) {
  return new Promise((resolve) => {
    setTimeout(() => resolve(simulateAiFeedback(selfScores)), 1600);
  });
}
