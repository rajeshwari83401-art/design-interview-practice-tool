/**
 * Mock timed-practice attempts, used across the Dashboard, Progress, and
 * attempt-detail views. `order` is a plain chronological index (oldest
 * first) — kept separate from the display-friendly `date` string so
 * sorting by date doesn't depend on parsing "Jun 2" vs "Jun 16" as text.
 * `promptId` links back to the full challenge in mockPrompts where one
 * still exists; a few older attempts intentionally leave it null to
 * exercise that fallback (prompts do get retired from the bank).
 */
export const mockAttempts = [
  {
    id: "a1",
    order: 1,
    date: "Jun 2",
    promptId: "p1",
    promptTitle: "Redesign a grocery delivery app onboarding",
    category: "Mobile",
    selfScore: 60,
    aiScore: 64,
    score: 62,
    notes:
      "Focused on getting first-time users to their first order fast — kept the flow to 3 screens and deferred account creation until after checkout.",
  },
  {
    id: "a2",
    order: 2,
    date: "Jun 9",
    promptId: "p2",
    promptTitle: "Design a ride-hailing driver-arrival screen",
    category: "Mobile",
    selfScore: 65,
    aiScore: 69,
    score: 67,
    notes:
      "Showed live ETA and a map pin, plus a one-tap call/message button. Didn't get to the 'driver running late' edge case.",
  },
  {
    id: "a3",
    order: 3,
    date: "Jun 16",
    promptId: "p7",
    promptTitle: "Design a SaaS pricing page",
    category: "Web",
    selfScore: 68,
    aiScore: 70,
    score: 69,
    notes:
      "Used a 3-tier comparison table with the recommended plan highlighted. Ran out of time to design the annual/monthly toggle.",
  },
  {
    id: "a4",
    order: 4,
    date: "Jun 23",
    promptId: "p13",
    promptTitle: "Design a personal budgeting dashboard",
    category: "Dashboard",
    selfScore: 70,
    aiScore: 74,
    score: 72,
    notes:
      "Led with a single 'money left to spend' number instead of a wall of charts, then let users drill into categories.",
  },
  {
    id: "a5",
    order: 5,
    date: "Jun 30",
    promptId: "p16",
    promptTitle: "Redesign a form with clear, accessible error states",
    category: "Accessibility",
    selfScore: 72,
    aiScore: 78,
    score: 75,
    notes:
      "Paired every inline error with an icon and text, and made sure focus moves to the first invalid field on submit.",
  },
  {
    id: "a6",
    order: 6,
    date: "Jul 7",
    promptId: "p20",
    promptTitle: "Design a B2B invoicing and billing settings page",
    category: "B2B",
    selfScore: 74,
    aiScore: 76,
    score: 75,
    notes:
      "Grouped payment method, invoices, and seat count into separate tabs so admins aren't scanning one long page.",
  },
  {
    id: "a7",
    order: 7,
    date: "Jul 14",
    promptId: "p22",
    promptTitle: "Design a loyalty rewards screen for a retail app",
    category: "B2C",
    selfScore: 76,
    aiScore: 80,
    score: 78,
    notes:
      "Put the points balance and a 'points to your next reward' progress bar above the fold, rewards list below.",
  },
  {
    id: "a8",
    order: 8,
    date: "Jul 21",
    promptId: null,
    promptTitle: "Design a collaborative whiteboard toolbar",
    category: "Web",
    selfScore: 78,
    aiScore: 82,
    score: 80,
    notes:
      "Kept the toolbar to 6 core tools and moved everything else into an overflow menu to avoid clutter on smaller screens.",
  },
  {
    id: "a9",
    order: 9,
    date: "Jul 28",
    promptId: "p11",
    promptTitle: "Design a sales analytics overview dashboard",
    category: "Dashboard",
    selfScore: 80,
    aiScore: 83,
    score: 82,
    notes:
      "Opened with this week's number vs. last week, then a trend line — mirrors how the sales lead described checking it each morning.",
  },
  {
    id: "a10",
    order: 10,
    date: "Aug 4",
    promptId: "p15",
    promptTitle: "Design an accessible voting app flow",
    category: "Accessibility",
    selfScore: 82,
    aiScore: 85,
    score: 84,
    notes:
      "Tested the ballot-review screen against a screen reader script — flagged that candidate order needs an explicit heading per race.",
  },
];
