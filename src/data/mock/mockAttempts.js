/**
 * Fixed reference point for "today," used anywhere the mock layer needs
 * to compute something relative to the current date (this-month vs
 * last-month stats, streaks). There's no backend yet, so the real
 * `Date.now()` would drift arbitrarily far from this dataset's dates the
 * moment this app is opened on a different day — anchoring to a fixed
 * mock "now" keeps every derived stat deterministic and reproducible.
 * Swap every reference to this for real "now" once real attempts exist.
 */
export const MOCK_NOW = "2026-08-25T09:00:00Z";

/**
 * Mock timed-practice attempts for the single mock logged-in user,
 * oldest first. `promptId` references `mockPrompts`; `a6` and `a12`
 * intentionally share the same promptId — a realistic re-attempt of the
 * same challenge weeks apart, to show real improvement on retry.
 */
export const mockAttempts = [
  {
    id: "a1",
    userId: "user_1",
    promptId: "p1",
    timestamp: "2026-06-25T19:15:00Z",
    timeSpentMinutes: 20,
    notesText:
      "Focused on getting first-time users to their first order as fast as possible — cut the onboarding down to three screens and pushed account creation to after checkout. In hindsight I didn't think much about what happens if someone abandons before finishing their first order, which the interviewer flagged.",
    canvasSnapshotUrl: "/mock-canvas/attempt-a1.png",
  },
  {
    id: "a2",
    userId: "user_1",
    promptId: "p5",
    timestamp: "2026-06-29T20:05:00Z",
    timeSpentMinutes: 20,
    notesText:
      "Stripped the recipe page down to a sticky ingredients list and numbered steps, with the article content collapsed by default. I ran out of time to think about how someone would print or save the recipe, which felt like an obvious follow-up question I didn't get to.",
    canvasSnapshotUrl: "/mock-canvas/attempt-a2.png",
  },
  {
    id: "a3",
    userId: "user_1",
    promptId: "p9",
    timestamp: "2026-07-02T18:40:00Z",
    timeSpentMinutes: 20,
    notesText:
      "Led with a single 'money left to spend this month' number instead of a wall of charts, then let the user drill into categories from there. I was pretty unsure about the categorization logic and figured I'd undersold it, but I think the core framing landed better than I gave myself credit for.",
    canvasSnapshotUrl: "/mock-canvas/attempt-a3.png",
  },
  {
    id: "a4",
    userId: "user_1",
    promptId: "p13",
    timestamp: "2026-07-06T19:50:00Z",
    timeSpentMinutes: 20,
    notesText:
      "Paired every inline error with an icon and text instead of color alone, and made sure focus moves to the first invalid field on submit. I didn't get to test the announcement timing with a screen reader script, so I'm not fully sure the errors read naturally out loud.",
    canvasSnapshotUrl: "/mock-canvas/attempt-a4.png",
  },
  {
    id: "a5",
    userId: "user_1",
    promptId: "p2",
    timestamp: "2026-07-10T18:20:00Z",
    timeSpentMinutes: 30,
    notesText:
      "Showed a live map pin and ETA, plus a one-tap call/message button for the driver. I didn't get to the 'driver is running late' edge case, which is probably the most common real-world failure mode for this screen.",
    canvasSnapshotUrl: "/mock-canvas/attempt-a5.png",
  },
  {
    id: "a6",
    userId: "user_1",
    promptId: "p17",
    timestamp: "2026-07-13T20:10:00Z",
    timeSpentMinutes: 20,
    notesText:
      "Split payment method, invoices, and seat count into separate tabs, but I think I overcomplicated the navigation for what's really a pretty simple settings page. Ran short on time and didn't get to sketch the actual invoice list, just the tab structure around it.",
    canvasSnapshotUrl: "/mock-canvas/attempt-a6.png",
  },
  {
    id: "a7",
    userId: "user_1",
    promptId: "p6",
    timestamp: "2026-07-17T19:00:00Z",
    timeSpentMinutes: 30,
    notesText:
      "Used a three-tier comparison table with the recommended plan visually highlighted, and called out the two or three differences that actually matter instead of listing every feature. Didn't have time to design the annual/monthly toggle, so I just described how it would work.",
    canvasSnapshotUrl: "/mock-canvas/attempt-a7.png",
  },
  {
    id: "a8",
    userId: "user_1",
    promptId: "p21",
    timestamp: "2026-07-21T18:45:00Z",
    timeSpentMinutes: 20,
    notesText:
      "Put the points balance and a 'points to your next reward' progress bar above the fold, with the redeemable rewards list below it. I think I leaned a little too hard on the progress bar visually without giving enough thought to what happens once someone redeems something.",
    canvasSnapshotUrl: "/mock-canvas/attempt-a8.png",
  },
  {
    id: "a9",
    userId: "user_1",
    promptId: "p10",
    timestamp: "2026-07-24T19:30:00Z",
    timeSpentMinutes: 30,
    notesText:
      "Opened with this week's number against last week plus a trend line, mirroring how the sales lead described checking the dashboard each morning. I felt good about the structure, but on reflection I don't think I explained why I chose a trend line over a simple percentage change, and I glossed over how a rep would drill into an individual deal from here.",
    canvasSnapshotUrl: "/mock-canvas/attempt-a9.png",
  },
  {
    id: "a10",
    userId: "user_1",
    promptId: "p14",
    timestamp: "2026-07-28T20:15:00Z",
    timeSpentMinutes: 30,
    notesText:
      "Walked through the ballot-review screen as if narrating it for a screen reader, and flagged that candidate order needs an explicit heading per race so voters don't lose their place. Also made sure the 'submit ballot' action requires an explicit confirmation step, not just a single tap.",
    canvasSnapshotUrl: "/mock-canvas/attempt-a10.png",
  },
  {
    id: "a11",
    userId: "user_1",
    promptId: "p3",
    timestamp: "2026-08-01T18:50:00Z",
    timeSpentMinutes: 30,
    notesText:
      "Reduced logging a set down to two taps from the home screen using the last-used exercise as the default, with a quick way to adjust reps/weight if it's different this time. Explicitly called out that this only works if the user already has a routine set up, and sketched a short first-run flow for when they don't.",
    canvasSnapshotUrl: "/mock-canvas/attempt-a11.png",
  },
  {
    id: "a12",
    userId: "user_1",
    promptId: "p17",
    timestamp: "2026-08-06T19:25:00Z",
    timeSpentMinutes: 20,
    notesText:
      "Second pass at the billing settings page — this time I led with a single overview screen showing plan, seats used, and next invoice date, with payment method and invoice history one level down instead of competing tabs. Much simpler than my first attempt at this same prompt, and I think it actually answers 'where do I go to do X' faster.",
    canvasSnapshotUrl: "/mock-canvas/attempt-a12.png",
  },
  {
    id: "a13",
    userId: "user_1",
    promptId: "p22",
    timestamp: "2026-08-22T19:05:00Z",
    timeSpentMinutes: 30,
    notesText:
      "Kept a single 'continue watching' row but made the progress bar update the moment playback stops on any device, not just on app close, and showed which device you left off on. Also handled the case where an episode finished — swap it out for 'up next' instead of showing a completed progress bar.",
    canvasSnapshotUrl: "/mock-canvas/attempt-a13.png",
  },
  {
    id: "a14",
    userId: "user_1",
    promptId: "p7",
    timestamp: "2026-08-23T20:00:00Z",
    timeSpentMinutes: 30,
    notesText:
      "Combined role, location, and salary into one filter bar with results updating live, and kept applied filters visible as removable chips. Didn't get to the 'save this search' idea I had, and I think I spent too long on the filter bar's visual design instead of the results list itself.",
    canvasSnapshotUrl: "/mock-canvas/attempt-a14.png",
  },
  {
    id: "a15",
    userId: "user_1",
    promptId: "p16",
    timestamp: "2026-08-24T18:30:00Z",
    timeSpentMinutes: 45,
    notesText:
      "Went through the entire cart-to-confirmation flow using only Tab, Shift+Tab, and Enter to check it myself, and fixed two places where focus would have gotten trapped inside a modal. Made sure every custom control — quantity stepper, payment method selector — has a visible focus ring and works with arrow keys where a native element would.",
    canvasSnapshotUrl: "/mock-canvas/attempt-a15.png",
  },
];
