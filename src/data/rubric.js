/**
 * Fixed self-review rubric — five criteria every attempt is scored
 * against, each with a short guiding question and a 1-5 rating.
 *
 * NOTE: no rubric-definitions planning doc was found in this repository,
 * so the guiding questions below are original, concise phrasing written
 * to match each criterion's name. Swap in the project's exact wording
 * here if it differs — this is the single source both the Self-Review
 * screen and (eventually) AI feedback should read from.
 */
export const RUBRIC_CRITERIA = [
  {
    id: "problem-framing",
    name: "Problem Framing",
    question:
      "Did you clearly define the problem, the user, and any constraints before jumping into solutions?",
  },
  {
    id: "user-consideration",
    name: "User Consideration",
    question:
      "Did you account for real user needs, contexts, and edge cases — including accessibility?",
  },
  {
    id: "structure-of-thought",
    name: "Structure of Thought Process",
    question: "Was your thinking organized and easy to follow from problem to solution?",
  },
  {
    id: "trade-off-reasoning",
    name: "Trade-off Reasoning",
    question: "Did you weigh alternative approaches and explain why you chose this one?",
  },
  {
    id: "communication-clarity",
    name: "Communication Clarity",
    question: "Would someone unfamiliar with the problem understand your sketch and notes on their own?",
  },
];

/** Short descriptor shown for whichever 1-5 value is selected on a criterion. */
export const RATING_SCALE_LABELS = {
  1: "Needs Work",
  2: "Developing",
  3: "Adequate",
  4: "Strong",
  5: "Excellent",
};
