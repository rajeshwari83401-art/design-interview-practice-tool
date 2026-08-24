/** Primary navigation, shared by TopNav across every authenticated page. */
export const NAV_ITEMS = [
  { to: "/dashboard", label: "Dashboard" },
  { to: "/prompts", label: "Prompt Bank" },
  { to: "/practice", label: "Practice" },
  { to: "/progress", label: "Progress" },
];

/** Routes that render their own minimal layout instead of the app TopNav. */
export const AUTH_ROUTES = ["/login", "/signup", "/forgot-password"];
