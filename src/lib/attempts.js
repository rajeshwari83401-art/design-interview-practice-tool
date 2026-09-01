import {
  collection,
  doc,
  getDoc,
  getDocs,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from "firebase/firestore";
import { getDownloadURL, ref, uploadBytes } from "firebase/storage";
import { db, storage } from "./firebase";

const ATTEMPTS_COLLECTION = "attempts";

/** Firestore stores `timestamp` as a Timestamp; every other layer in
 * this app (date formatting, chart data, chronological sort) expects
 * the ISO string the mock data used, so convert it once here. */
function toClientAttempt(id, data) {
  return {
    id,
    ...data,
    timestamp: data.timestamp?.toDate ? data.timestamp.toDate().toISOString() : data.timestamp,
  };
}

/**
 * Creates the Firestore record for a just-finished timed practice
 * session. Uploads the canvas PNG to Storage first — under the
 * attempt's own pre-generated document id — so the attempt document can
 * be written in a single call with its real download URL already in
 * hand, rather than creating then immediately updating it.
 */
export async function createAttempt({
  userId,
  promptId,
  timeSpentMinutes,
  notesText,
  canvasJson,
  canvasBlob,
}) {
  const attemptRef = doc(collection(db, ATTEMPTS_COLLECTION));
  const snapshotRef = ref(storage, `attempts/${userId}/${attemptRef.id}.png`);
  await uploadBytes(snapshotRef, canvasBlob, { contentType: "image/png" });
  const canvasSnapshotUrl = await getDownloadURL(snapshotRef);

  await setDoc(attemptRef, {
    userId,
    promptId,
    canvasJson,
    canvasSnapshotUrl,
    notesText,
    timeSpentMinutes,
    timestamp: serverTimestamp(),
  });

  return attemptRef.id;
}

/** Adds the user's self-review ratings onto an already-created attempt —
 * this is the same document generateAiFeedback later writes its
 * `aiFeedback` field onto. */
export async function saveSelfScores(attemptId, selfScores) {
  await updateDoc(doc(db, ATTEMPTS_COLLECTION, attemptId), { selfScores });
}

/** All attempts belonging to the given user, oldest first. Sorted
 * client-side rather than via an `orderBy("timestamp")` clause on the
 * query — combined with the `where("userId", ...)` equality filter,
 * that would need a composite index in real Firestore (the emulator
 * doesn't enforce this, so it's easy to miss locally). Sorting a
 * single user's attempt history in memory is simpler than managing a
 * Firestore index for what's a small, per-user dataset. */
export async function getAttemptsForUser(userId) {
  const attemptsQuery = query(collection(db, ATTEMPTS_COLLECTION), where("userId", "==", userId));
  const snapshot = await getDocs(attemptsQuery);
  return snapshot.docs
    .map((docSnap) => toClientAttempt(docSnap.id, docSnap.data()))
    .sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp));
}

/** Looks up an attempt by its own id. Returns null if no attempt matches. */
export async function getAttemptById(id) {
  if (!id) return null;
  const snapshot = await getDoc(doc(db, ATTEMPTS_COLLECTION, id));
  return snapshot.exists() ? toClientAttempt(snapshot.id, snapshot.data()) : null;
}

/** The self-review score record for one attempt. Returns null if none exists. */
export async function getSelfScoreForAttempt(attemptId) {
  const attempt = await getAttemptById(attemptId);
  return attempt?.selfScores ? { attemptId, scores: attempt.selfScores } : null;
}

/** The AI feedback record for one attempt. Returns null if none exists. */
export async function getAiFeedbackForAttempt(attemptId) {
  const attempt = await getAttemptById(attemptId);
  return attempt?.aiFeedback ? { attemptId, ...attempt.aiFeedback } : null;
}
