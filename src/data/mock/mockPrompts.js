/** The fixed set of prompt categories. Values are the canonical data —
 * always store/filter/compare by these, never by CATEGORY_LABELS text. */
export const CATEGORIES = ["mobile", "web", "dashboard", "accessibility", "B2B", "B2C"];

/** Human-readable display text for each category value. */
export const CATEGORY_LABELS = {
  mobile: "Mobile",
  web: "Web",
  dashboard: "Dashboard",
  accessibility: "Accessibility",
  B2B: "B2B",
  B2C: "B2C",
};

/** The fixed set of prompt difficulty levels. */
export const DIFFICULTIES = ["easy", "medium", "hard"];

/** Human-readable display text for each difficulty value. */
export const DIFFICULTY_LABELS = {
  easy: "Easy",
  medium: "Medium",
  hard: "Hard",
};

/** Mock design challenge prompts users pick from before a timed session. */
export const mockPrompts = [
  // mobile
  {
    id: "p1",
    title: "Redesign a grocery delivery app's first-time onboarding",
    description:
      "A new user has just downloaded the app and needs to get to their first completed order as quickly as possible. Sketch an onboarding flow that collects only what's essential before checkout, deferring anything non-critical — like account creation — until after the first order lands.",
    category: "mobile",
    difficulty: "easy",
  },
  {
    id: "p2",
    title: "Design a ride-hailing driver-arrival screen",
    description:
      "A rider has just requested a ride and is now waiting for their driver to arrive. Design the screen that shows exactly where the driver is, how long the wait will be, and how to reach the driver if something goes wrong.",
    category: "mobile",
    difficulty: "medium",
  },
  {
    id: "p3",
    title: "Design a fitness app's workout logging flow",
    description:
      "Someone is mid-set at the gym, one hand on a dumbbell, and needs to log a set of an exercise in under 30 seconds. Design a logging flow that works reliably with minimal taps and doesn't require full attention to use.",
    category: "mobile",
    difficulty: "medium",
  },
  {
    id: "p4",
    title: "Design a mobile banking app's money-transfer confirmation flow",
    description:
      "A user is about to send a one-time transfer to a new recipient for a meaningful amount of money. Design the confirmation step that catches likely mistakes — wrong amount, wrong recipient, wrong account — without adding so much friction that it discourages legitimate transfers.",
    category: "mobile",
    difficulty: "hard",
  },
  // web
  {
    id: "p5",
    title: "Redesign a recipe site's article reading experience",
    description:
      "A visitor has landed on a recipe page from a search result and just wants to cook the dish, not read a life story before the ingredient list. Redesign the page so the reader can get from landing to following the recipe steps with minimal scrolling and distraction.",
    category: "web",
    difficulty: "easy",
  },
  {
    id: "p6",
    title: "Design a SaaS pricing page",
    description:
      "A prospective customer is comparing plans on their own, without talking to sales, and needs to land on the right tier for their team's size and needs. Design a pricing page that makes the differences between plans clear and helps the visitor self-select confidently.",
    category: "web",
    difficulty: "medium",
  },
  {
    id: "p7",
    title: "Redesign a job board's search-and-filter experience",
    description:
      "A job seeker is staring down thousands of open listings and needs to narrow that down to a shortlist worth applying to. Redesign the search-and-filter experience so they can combine criteria — role, location, salary, remote — quickly and see results update without losing their place.",
    category: "web",
    difficulty: "medium",
  },
  {
    id: "p8",
    title: "Design a multi-step e-commerce checkout flow",
    description:
      "A shopper has a full cart and is heading into a multi-step checkout covering shipping, payment, and order review. Design the flow to minimize abandonment at each step, including how errors and edits are handled without forcing the shopper to start over.",
    category: "web",
    difficulty: "hard",
  },
  // dashboard
  {
    id: "p9",
    title: "Design a personal budgeting dashboard",
    description:
      "Someone wants to understand where their money went last month without opening a spreadsheet. Design a dashboard that surfaces the one or two numbers that matter most at a glance, with the ability to drill into spending categories from there.",
    category: "dashboard",
    difficulty: "easy",
  },
  {
    id: "p10",
    title: "Design a sales analytics overview dashboard",
    description:
      "A sales team lead checks this dashboard first thing every morning to see how the team is tracking against target. Design the overview screen that surfaces this week's key numbers and trend at a glance, before they dig into any single deal.",
    category: "dashboard",
    difficulty: "medium",
  },
  {
    id: "p11",
    title: "Design a project management team-workload dashboard",
    description:
      "A people manager needs to quickly see who on their team is overloaded and who has room to take on more work. Design a dashboard view that makes workload imbalances obvious without requiring the manager to open each person's task list individually.",
    category: "dashboard",
    difficulty: "medium",
  },
  {
    id: "p12",
    title: "Design a server-monitoring dashboard for an on-call engineer",
    description:
      "An engineer has just been paged in the middle of the night for a production incident and has minutes, not hours, to figure out what's wrong. Design a monitoring dashboard that helps them spot the anomaly and start diagnosing the root cause as fast as possible.",
    category: "dashboard",
    difficulty: "hard",
  },
  // accessibility
  {
    id: "p13",
    title: "Redesign a signup form with clear, accessible error states",
    description:
      "A signup form is currently failing silently for many users — errors are vague, and some aren't announced to screen readers at all. Rework the form so every validation error is specific, visible, and properly announced, with focus moved to the first invalid field on submit.",
    category: "accessibility",
    difficulty: "easy",
  },
  {
    id: "p14",
    title: "Design an accessible ballot-review flow for a voting app",
    description:
      "A voter using a screen reader needs to review and confirm their selections before submitting a ballot, with zero room for ambiguity about what they're about to submit. Design a ballot-review flow that's fully usable end to end by screen reader and low-vision voters alike.",
    category: "accessibility",
    difficulty: "medium",
  },
  {
    id: "p15",
    title: "Design a high-contrast mode for a media player",
    description:
      "A low-vision user has turned on high-contrast mode in a media player app and needs every control and status indicator to stay legible and distinguishable. Design that mode so nothing — play state, volume, progress — ever depends on color alone to be understood.",
    category: "accessibility",
    difficulty: "medium",
  },
  {
    id: "p16",
    title: "Design a fully keyboard-operable checkout flow",
    description:
      "A user who can't use a mouse or trackpad needs to complete an entire e-commerce checkout — cart, shipping, payment, confirmation — using only a keyboard. Design the flow so every interactive element is reachable, operable, and has a clear, visible focus state throughout.",
    category: "accessibility",
    difficulty: "hard",
  },
  // B2B
  {
    id: "p17",
    title: "Design a B2B invoicing and billing settings page",
    description:
      "A company admin needs one place to manage payment methods, view past invoices, and see how many seats are currently in use. Design that settings page so all three tasks are easy to find and complete without contacting support.",
    category: "B2B",
    difficulty: "easy",
  },
  {
    id: "p18",
    title: "Design an enterprise onboarding checklist for a new customer",
    description:
      "A new enterprise customer's admin has just signed the contract and now needs to get their whole team set up — inviting users, connecting integrations, configuring permissions. Design an onboarding checklist that guides them through setup step by step without feeling overwhelming.",
    category: "B2B",
    difficulty: "medium",
  },
  {
    id: "p19",
    title: "Design a B2B admin console for managing team roles and permissions",
    description:
      "An IT admin at a 500-person company needs to manage who has access to what, and needs to do it without accidentally locking someone out or over-granting access. Design an admin console for managing roles and permissions at that scale.",
    category: "B2B",
    difficulty: "medium",
  },
  {
    id: "p20",
    title: "Design a usage-based billing dashboard for an enterprise customer",
    description:
      "An enterprise customer's finance team is billed based on usage that varies month to month, and they keep getting surprised by the invoice. Design a billing dashboard that lets them track usage against their plan in real time and forecast what they'll likely owe before the invoice arrives.",
    category: "B2B",
    difficulty: "hard",
  },
  // B2C
  {
    id: "p21",
    title: "Design a loyalty rewards screen for a retail app",
    description:
      "A shopper wants to check their points balance and understand how close they are to their next reward without digging through menus. Design a rewards screen that surfaces both clearly and makes the redeemable rewards easy to browse.",
    category: "B2C",
    difficulty: "easy",
  },
  {
    id: "p22",
    title: "Redesign a streaming service's 'continue watching' row",
    description:
      "A viewer bounces between their phone, TV, and laptop, and expects to pick up exactly where they left off on any show or movie regardless of device. Redesign the 'continue watching' row so progress is accurate and picking up mid-episode feels seamless across devices.",
    category: "B2C",
    difficulty: "medium",
  },
  {
    id: "p23",
    title: "Design a consumer subscription cancellation flow",
    description:
      "A subscriber has decided to cancel, and the flow needs to respect that decision while still being a fair, honest opportunity to present a retention offer. Design a cancellation flow that isn't a dark pattern but still gives the business a legitimate chance to keep the customer.",
    category: "B2C",
    difficulty: "medium",
  },
  {
    id: "p24",
    title: "Design a marketplace app's dispute-resolution flow",
    description:
      "A buyer and seller on a marketplace app disagree about an order — item not as described, never arrived, or similar — and need a fair way to resolve it inside the app. Design the dispute-resolution flow both sides go through, including how evidence is submitted and how a resolution is reached.",
    category: "B2C",
    difficulty: "hard",
  },
];
