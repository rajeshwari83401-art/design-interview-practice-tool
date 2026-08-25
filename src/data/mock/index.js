/**
 * Single entry point for the mock data layer. Pages should import from
 * here (raw data + helpers) rather than reaching into individual mock
 * files directly — when this swaps for real Firestore data later, only
 * the helper functions below need to change, not every page that calls
 * them.
 */
export { mockUser } from "./mockUser";
export { mockPrompts, CATEGORIES, CATEGORY_LABELS, DIFFICULTIES, DIFFICULTY_LABELS } from "./mockPrompts";
export { mockAttempts, MOCK_NOW } from "./mockAttempts";
export { mockSelfScores } from "./mockSelfScores";
export { mockAiFeedback, requestAiFeedback } from "./mockAiFeedback";

import { mockPrompts } from "./mockPrompts";
import { mockAttempts } from "./mockAttempts";
import { mockSelfScores } from "./mockSelfScores";
import { mockAiFeedback } from "./mockAiFeedback";

/** Looks up a prompt by id. Returns null if no prompt matches. */
export function getPromptById(id) {
  return mockPrompts.find((prompt) => prompt.id === id) ?? null;
}

/** All attempts belonging to the given user, oldest first. */
export function getAttemptsForUser(userId) {
  return mockAttempts.filter((attempt) => attempt.userId === userId);
}

/** Looks up an attempt by its own id. Returns null if no attempt matches. */
export function getAttemptById(id) {
  return mockAttempts.find((attempt) => attempt.id === id) ?? null;
}

/** The self-review score record for one attempt. Returns null if none exists. */
export function getSelfScoreForAttempt(attemptId) {
  return mockSelfScores.find((entry) => entry.attemptId === attemptId) ?? null;
}

/** The AI feedback record for one attempt. Returns null if none exists. */
export function getAiFeedbackForAttempt(attemptId) {
  return mockAiFeedback.find((entry) => entry.attemptId === attemptId) ?? null;
}
