/**
 * One self-review score per attempt, keyed by attemptId. Scores trend
 * upward across attempts (earlier ones lower on average than recent
 * ones) to simulate real improvement over time, with a couple of
 * realistic dips rather than a perfectly straight line.
 */
export const mockSelfScores = [
  {
    attemptId: "a1",
    scores: {
      problemFraming: 2,
      userConsideration: 2,
      structureOfThought: 3,
      tradeoffReasoning: 2,
      communicationClarity: 3,
    },
  },
  {
    attemptId: "a2",
    scores: {
      problemFraming: 3,
      userConsideration: 2,
      structureOfThought: 3,
      tradeoffReasoning: 2,
      communicationClarity: 3,
    },
  },
  {
    attemptId: "a3",
    scores: {
      problemFraming: 3,
      userConsideration: 3,
      structureOfThought: 3,
      tradeoffReasoning: 3,
      communicationClarity: 3,
    },
  },
  {
    attemptId: "a4",
    scores: {
      problemFraming: 3,
      userConsideration: 3,
      structureOfThought: 4,
      tradeoffReasoning: 2,
      communicationClarity: 3,
    },
  },
  {
    attemptId: "a5",
    scores: {
      problemFraming: 4,
      userConsideration: 3,
      structureOfThought: 3,
      tradeoffReasoning: 3,
      communicationClarity: 4,
    },
  },
  {
    attemptId: "a6",
    scores: {
      problemFraming: 3,
      userConsideration: 2,
      structureOfThought: 3,
      tradeoffReasoning: 2,
      communicationClarity: 3,
    },
  },
  {
    attemptId: "a7",
    scores: {
      problemFraming: 4,
      userConsideration: 4,
      structureOfThought: 4,
      tradeoffReasoning: 3,
      communicationClarity: 4,
    },
  },
  {
    attemptId: "a8",
    scores: {
      problemFraming: 4,
      userConsideration: 3,
      structureOfThought: 4,
      tradeoffReasoning: 4,
      communicationClarity: 4,
    },
  },
  {
    attemptId: "a9",
    scores: {
      problemFraming: 4,
      userConsideration: 4,
      structureOfThought: 4,
      tradeoffReasoning: 4,
      communicationClarity: 4,
    },
  },
  {
    attemptId: "a10",
    scores: {
      problemFraming: 4,
      userConsideration: 4,
      structureOfThought: 5,
      tradeoffReasoning: 3,
      communicationClarity: 4,
    },
  },
  {
    attemptId: "a11",
    scores: {
      problemFraming: 5,
      userConsideration: 4,
      structureOfThought: 4,
      tradeoffReasoning: 4,
      communicationClarity: 5,
    },
  },
  {
    attemptId: "a12",
    scores: {
      problemFraming: 4,
      userConsideration: 4,
      structureOfThought: 5,
      tradeoffReasoning: 4,
      communicationClarity: 4,
    },
  },
  {
    attemptId: "a13",
    scores: {
      problemFraming: 5,
      userConsideration: 5,
      structureOfThought: 4,
      tradeoffReasoning: 4,
      communicationClarity: 5,
    },
  },
  {
    attemptId: "a14",
    scores: {
      problemFraming: 4,
      userConsideration: 4,
      structureOfThought: 4,
      tradeoffReasoning: 3,
      communicationClarity: 4,
    },
  },
  {
    attemptId: "a15",
    scores: {
      problemFraming: 5,
      userConsideration: 5,
      structureOfThought: 5,
      tradeoffReasoning: 4,
      communicationClarity: 5,
    },
  },
];
