import { httpsCallable } from "firebase/functions";
import { functions } from "./firebase";

const callGenerateAiFeedback = httpsCallable(functions, "generateAiFeedback");

/**
 * Calls the generateAiFeedback Cloud Function for a just-created attempt.
 * Resolves with the same { scores, justifications, overallSummary } shape
 * as mockAiFeedback entries; rejects (with a Firebase HttpsError) if
 * Gemini's response failed validation, the call failed, or timed out —
 * the caller (AiFeedbackPage) already has an error/retry state built for
 * exactly that.
 */
export async function requestAiFeedback({ attemptId, promptTitle, promptDescription, notesText, canvasImageBase64 }) {
  const result = await callGenerateAiFeedback({
    attemptId,
    promptTitle,
    promptDescription,
    notesText,
    canvasImageBase64,
  });
  return result.data;
}
