/**
 * Mock AI feedback, standing in for the real Claude API integration that
 * comes later. Scores/justifications are keyed by the same criterion ids
 * defined in src/data/rubric.js.
 */
export const mockAiFeedback = {
  summary:
    "Solid structure and framing overall. The biggest opportunity is naming trade-offs explicitly — call out what you considered and rejected, not just what you landed on.",
  criteria: {
    "problem-framing": {
      score: 4,
      justification:
        "You named the target user and the core constraint early, though the success metric stayed implicit.",
    },
    "user-consideration": {
      score: 3,
      justification:
        "Mobile and low-bandwidth cases were covered, but keyboard and screen-reader users weren't addressed.",
    },
    "structure-of-thought": {
      score: 5,
      justification:
        "Clear progression from problem to flow to key screens — easy to follow start to finish.",
    },
    "trade-off-reasoning": {
      score: 3,
      justification:
        "You mentioned two options but didn't explain why you picked one over the other.",
    },
    "communication-clarity": {
      score: 4,
      justification:
        "Labels and annotations made the intent clear without much extra explanation needed.",
    },
  },
};

/**
 * Simulates the (future) async call to generate AI feedback for an
 * attempt. Always resolves with the mock data above after a short delay
 * — standing in for a real Claude API request. The delay alone is enough
 * to exercise the loading state; the error path is exercised with a
 * temporary local override during manual testing, not by real users.
 */
export function requestAiFeedback() {
  return new Promise((resolve) => {
    setTimeout(() => resolve(mockAiFeedback), 1600);
  });
}
