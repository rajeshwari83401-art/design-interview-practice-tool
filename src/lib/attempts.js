import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { db } from "./firebase";

/**
 * Creates the Firestore record for a just-finished timed practice
 * session. This is the "attempt document" the AI feedback Cloud
 * Function later reads and writes back into (as its `aiFeedback`
 * field) — it must exist, and must be owned by the calling user,
 * before generateAiFeedback can be called for it.
 */
export async function createAttempt({ userId, promptId, timeSpentMinutes, notesText }) {
  const ref = await addDoc(collection(db, "attempts"), {
    userId,
    promptId,
    timeSpentMinutes,
    notesText,
    timestamp: serverTimestamp(),
  });
  return ref.id;
}
