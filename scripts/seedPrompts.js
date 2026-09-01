/**
 * One-time script: seeds Firestore's `prompts` collection from this
 * repo's mock prompt data (src/data/mock/mockPrompts.js), using the
 * Firebase Admin SDK — which bypasses firestore.rules entirely, so this
 * must only ever be run locally by a project owner, never shipped or
 * called from the app.
 *
 * This is NOT part of the deployed app and is NOT run on every deploy —
 * run it exactly once per Firestore project, whenever the `prompts`
 * collection needs to be (re)populated. Re-running it is safe: it
 * refuses to do anything if `prompts` already has documents in it, so
 * it won't create duplicates.
 *
 * Usage:
 *
 *   1. Get a service account key for your Firebase project: Firebase
 *      Console -> Project settings -> Service accounts -> Generate new
 *      private key. Save it OUTSIDE this repo (e.g. in your home
 *      directory) — it's a long-lived credential and must never be
 *      committed.
 *
 *   2. Run:
 *
 *        GOOGLE_APPLICATION_CREDENTIALS=/path/to/serviceAccountKey.json \
 *          node scripts/seedPrompts.js
 *
 *      (Equivalently: `npm run seed:prompts` with that same env var set.)
 *
 *      If you already have the gcloud CLI authenticated for this project
 *      (`gcloud auth application-default login`), you can omit the env
 *      var and it'll pick up those credentials instead.
 */
import { applicationDefault, initializeApp } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";
import { mockPrompts } from "../src/data/mock/mockPrompts.js";

initializeApp({
  credential: applicationDefault(),
});

const db = getFirestore();

async function seed() {
  const existing = await db.collection("prompts").limit(1).get();
  if (!existing.empty) {
    console.error(
      "The `prompts` collection already has documents in it. Refusing to " +
        "seed again to avoid creating duplicates. Delete the existing " +
        "prompts first (Firebase Console or a one-off script) if you " +
        "really want to re-seed from scratch.",
    );
    process.exit(1);
  }

  const batch = db.batch();
  for (const { id, ...fields } of mockPrompts) {
    // `id` here is the mock array's own key ("p1", "p2", ...) — dropped
    // on purpose so Firestore assigns the real document id.
    void id;
    const ref = db.collection("prompts").doc();
    batch.set(ref, fields);
  }
  await batch.commit();

  console.log(`Seeded ${mockPrompts.length} prompts into the "prompts" collection.`);
}

seed()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error("Seeding failed:", err);
    process.exit(1);
  });
