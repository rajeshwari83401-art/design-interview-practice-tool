import { collection, doc, getDoc, getDocs } from "firebase/firestore";
import { db } from "./firebase";

const PROMPTS_COLLECTION = "prompts";

/**
 * All design-challenge prompts from Firestore's `prompts` collection.
 * That collection is seeded once via scripts/seedPrompts.js and is
 * otherwise read-only from the client (see firestore.rules) — there's
 * no per-user data here, so callers are free to fetch this once and
 * filter/cache the result in memory rather than re-querying per filter
 * change.
 */
export async function getAllPrompts() {
  const snapshot = await getDocs(collection(db, PROMPTS_COLLECTION));
  return snapshot.docs.map((docSnap) => ({ id: docSnap.id, ...docSnap.data() }));
}

/** A single prompt by its Firestore document id. Returns null if none matches. */
export async function getPromptById(id) {
  if (!id) return null;
  const snapshot = await getDoc(doc(db, PROMPTS_COLLECTION, id));
  return snapshot.exists() ? { id: snapshot.id, ...snapshot.data() } : null;
}
