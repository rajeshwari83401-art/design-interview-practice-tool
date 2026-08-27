import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  signOut,
} from "firebase/auth";
import { auth } from "./firebase";

const googleProvider = new GoogleAuthProvider();

export function signUp(email, password) {
  return createUserWithEmailAndPassword(auth, email, password);
}

export function logIn(email, password) {
  return signInWithEmailAndPassword(auth, email, password);
}

/** Signs in (or, on first use, signs up) with a Google account via a
 * popup. Works for both Login and Signup — Google doesn't distinguish
 * the two, it just returns an existing or newly-created account. */
export function signInWithGoogle() {
  return signInWithPopup(auth, googleProvider);
}

export function logOut() {
  return signOut(auth);
}

/**
 * Maps a Firebase Auth error code to a { field, message } pair matching
 * this app's existing inline-validation style, so a raw Firebase error
 * string never reaches the UI. `field` is "email" or "password" when the
 * error belongs to one of the existing form fields, or null for errors
 * that should surface as a page-level banner instead.
 */
export function mapAuthError(error) {
  switch (error?.code) {
    case "auth/email-already-in-use":
      return {
        field: "email",
        message: "An account with this email already exists. Try logging in instead.",
      };
    case "auth/invalid-email":
      return { field: "email", message: "Enter a valid email address, like you@example.com." };
    case "auth/user-not-found":
      return { field: "email", message: "We couldn't find an account with that email." };
    case "auth/invalid-credential":
      return {
        field: "password",
        message: "That email and password combination doesn't match an account.",
      };
    case "auth/wrong-password":
      return { field: "password", message: "That password doesn't match this account. Try again." };
    case "auth/weak-password":
      return { field: "password", message: "Password must be at least 8 characters." };
    case "auth/too-many-requests":
      return {
        field: null,
        message: "Too many attempts. Please wait a moment and try again.",
      };
    case "auth/network-request-failed":
      return { field: null, message: "Network error. Check your connection and try again." };
    case "auth/popup-closed-by-user":
    case "auth/cancelled-popup-request":
      return { field: null, message: "Sign-in was cancelled. Please try again." };
    case "auth/popup-blocked":
      return {
        field: null,
        message: "Your browser blocked the sign-in popup. Allow popups for this site and try again.",
      };
    case "auth/account-exists-with-different-credential":
      return {
        field: null,
        message: "An account already exists with this email using a different sign-in method.",
      };
    default:
      return { field: null, message: "Something went wrong. Please try again." };
  }
}
