/**
 * Fixed self-review rubric — the five criteria every attempt is scored
 * against, in this exact order. This is the project's canonical
 * evaluation rubric: the ids, names, and questions are the fixed schema
 * both the Self-Review screen and AI feedback read from and write into
 * (mockSelfScores/mockAiFeedback `scores`/`justifications` objects use
 * these same ids as keys), so don't reword or reorder them.
 */
export const RUBRIC_CRITERIA = [
  {
    id: "problemFraming",
    name: "Problem Framing",
    question: "Did they understand and restate the actual problem before jumping to solutions?",
  },
  {
    id: "userConsideration",
    name: "User Consideration",
    question: "Did they think about who the user is and what they need?",
  },
  {
    id: "structureOfThought",
    name: "Structure of Thought Process",
    question: "Was their approach organized and logical, or scattered?",
  },
  {
    id: "tradeoffReasoning",
    name: "Trade-off Reasoning",
    question: "Did they acknowledge alternatives and explain why they chose one path?",
  },
  {
    id: "communicationClarity",
    name: "Communication Clarity",
    question: "Could someone else follow their reasoning easily from the write-up/notes?",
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

/** Sum of all five criteria, each scored 1-5. */
export const MAX_SCORE = RUBRIC_CRITERIA.length * 5;

/** Total across all five criteria for a `{ [criterionId]: 1-5 }` scores object. */
export function scoreTotal(scores) {
  return RUBRIC_CRITERIA.reduce((sum, criterion) => sum + (scores[criterion.id] ?? 0), 0);
}

/** Total expressed as a whole-number percentage of MAX_SCORE. */
export function scorePercent(scores) {
  return Math.round((scoreTotal(scores) / MAX_SCORE) * 100);
}
