const { onCall, HttpsError } = require("firebase-functions/v2/https");
const { defineSecret } = require("firebase-functions/params");
const { logger } = require("firebase-functions");
const { GoogleGenAI, Type } = require("@google/genai");
const { initializeApp } = require("firebase-admin/app");
const { getFirestore, FieldValue } = require("firebase-admin/firestore");

initializeApp();
const db = getFirestore();

const GEMINI_API_KEY = defineSecret("GEMINI_API_KEY");

// Google retired gemini-2.5-flash for new API keys (confirmed live against
// this project's key, which returned a 404 pointing here); gemini-3.6-flash
// is the current equivalent fast/multimodal model.
const MODEL = "gemini-3.6-flash";

/**
 * The fixed 5-criterion rubric every attempt is scored against. Keep the
 * ids, names, and descriptions in sync with src/data/rubric.js — the
 * frontend's RUBRIC_CRITERIA ids are the exact keys this function's
 * output (and the attempt document's aiFeedback field) must use.
 */
const RUBRIC_CRITERIA = [
  {
    id: "problemFraming",
    name: "Problem Framing",
    description: "Did they understand and restate the actual problem before jumping to solutions?",
  },
  {
    id: "userConsideration",
    name: "User Consideration",
    description: "Did they think about who the user is and what they need?",
  },
  {
    id: "structureOfThought",
    name: "Structure of Thought Process",
    description: "Was their approach organized and logical, or scattered?",
  },
  {
    id: "tradeoffReasoning",
    name: "Trade-off Reasoning",
    description: "Did they acknowledge alternatives and explain why they chose one path?",
  },
  {
    id: "communicationClarity",
    name: "Communication Clarity",
    description: "Could someone else follow their reasoning easily from the notes?",
  },
];

/** Gemini structured-output schema — the SDK enforces this shape on the
 * response, so a valid JSON parse always has every field present. Score
 * ranges are still re-checked in code below since schema min/max isn't
 * treated as authoritative across model versions. */
const RESPONSE_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    scores: {
      type: Type.OBJECT,
      properties: Object.fromEntries(
        RUBRIC_CRITERIA.map((c) => [c.id, { type: Type.INTEGER, minimum: 1, maximum: 5 }]),
      ),
      required: RUBRIC_CRITERIA.map((c) => c.id),
      propertyOrdering: RUBRIC_CRITERIA.map((c) => c.id),
    },
    justifications: {
      type: Type.OBJECT,
      properties: Object.fromEntries(RUBRIC_CRITERIA.map((c) => [c.id, { type: Type.STRING }])),
      required: RUBRIC_CRITERIA.map((c) => c.id),
      propertyOrdering: RUBRIC_CRITERIA.map((c) => c.id),
    },
    overallSummary: { type: Type.STRING },
  },
  required: ["scores", "justifications", "overallSummary"],
};

function buildPrompt({ promptTitle, promptDescription, notesText }) {
  const criteriaBlock = RUBRIC_CRITERIA.map(
    (c, i) => `${i + 1}. ${c.name} — ${c.description}`,
  ).join("\n");

  return `You are an experienced design-interview evaluator. You are scoring one candidate's timed practice attempt at a design-interview whiteboard challenge.

The challenge prompt was:
Title: ${promptTitle}
Description: ${promptDescription}

You are given two pieces of evidence, and only these two — do not assume anything about the candidate's process, communication, or reasoning beyond what is directly visible in the canvas image or written in the notes below:
1. An image of their whiteboard canvas (sketches, flows, wireframes, diagrams — whatever they drew during the session).
2. Their written notes:
"""
${notesText || "(no written notes were provided)"}
"""

Score this attempt strictly against these 5 fixed criteria, each on a 1-5 integer scale (1 = needs work, 5 = excellent):
${criteriaBlock}

Rules:
- Base every score and justification only on what is visible in the canvas image and written in the notes. Do not invent details that aren't there.
- Each justification must be 1-2 sentences and must reference something specific you actually observed (a particular element they drew, a particular sentence they wrote) — never generic praise or generic criticism that could apply to any attempt.
- If the canvas or notes give you nothing to go on for a criterion, score it low and say plainly what was missing, rather than guessing generously.
- The overall summary should be 2-3 sentences synthesizing the strongest and weakest points across all 5 criteria.`;
}

function validateFeedback(parsed) {
  if (!parsed || typeof parsed !== "object") return null;
  const { scores, justifications, overallSummary } = parsed;
  if (!scores || typeof scores !== "object") return null;
  if (!justifications || typeof justifications !== "object") return null;
  if (typeof overallSummary !== "string" || !overallSummary.trim()) return null;

  const cleanScores = {};
  const cleanJustifications = {};
  for (const criterion of RUBRIC_CRITERIA) {
    const rawScore = scores[criterion.id];
    const score = Math.round(Number(rawScore));
    if (!Number.isFinite(score) || score < 1 || score > 5) return null;
    cleanScores[criterion.id] = score;

    const justification = justifications[criterion.id];
    if (typeof justification !== "string" || !justification.trim()) return null;
    cleanJustifications[criterion.id] = justification.trim();
  }

  return { scores: cleanScores, justifications: cleanJustifications, overallSummary: overallSummary.trim() };
}

exports.generateAiFeedback = onCall(
  { secrets: [GEMINI_API_KEY], timeoutSeconds: 60, memory: "512MiB" },
  async (request) => {
    if (!request.auth) {
      throw new HttpsError("unauthenticated", "You must be signed in to request AI feedback.");
    }
    const uid = request.auth.uid;

    const { attemptId, promptTitle, promptDescription, notesText, canvasImageBase64 } = request.data || {};
    if (
      typeof attemptId !== "string" || !attemptId ||
      typeof promptTitle !== "string" || !promptTitle ||
      typeof promptDescription !== "string" ||
      typeof notesText !== "string" ||
      typeof canvasImageBase64 !== "string" || !canvasImageBase64
    ) {
      throw new HttpsError("invalid-argument", "Missing or invalid attempt data.");
    }

    const attemptRef = db.collection("attempts").doc(attemptId);
    const attemptSnap = await attemptRef.get();
    if (!attemptSnap.exists) {
      throw new HttpsError("not-found", "That attempt doesn't exist.");
    }
    if (attemptSnap.data().userId !== uid) {
      throw new HttpsError("permission-denied", "You don't have access to this attempt.");
    }

    let feedback;
    try {
      const ai = new GoogleGenAI({ apiKey: GEMINI_API_KEY.value() });
      const imageData = canvasImageBase64.includes(",")
        ? canvasImageBase64.split(",").pop()
        : canvasImageBase64;

      const response = await ai.models.generateContent({
        model: MODEL,
        contents: [
          {
            role: "user",
            parts: [
              { text: buildPrompt({ promptTitle, promptDescription, notesText }) },
              { inlineData: { mimeType: "image/png", data: imageData } },
            ],
          },
        ],
        config: {
          responseMimeType: "application/json",
          responseSchema: RESPONSE_SCHEMA,
        },
      });

      const text = response.text;
      if (!text) {
        throw new Error("Gemini returned an empty response.");
      }

      feedback = validateFeedback(JSON.parse(text));
      if (!feedback) {
        throw new Error("Gemini's response didn't match the expected feedback shape.");
      }
    } catch (error) {
      logger.error("generateAiFeedback failed", { attemptId, uid, error: error?.message, stack: error?.stack });
      throw new HttpsError(
        "internal",
        "We couldn't generate AI feedback for this attempt. Please try again.",
      );
    }

    await attemptRef.update({
      aiFeedback: feedback,
      aiFeedbackGeneratedAt: FieldValue.serverTimestamp(),
    });

    return feedback;
  },
);
