import { createContext, useContext, useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../lib/firebase";
import { logOut } from "../lib/auth";

const AuthContext = createContext(undefined);

/** Adapts a Firebase `User` into the { id, name, email } shape the rest
 * of the app already expects (previously supplied by mockUser). Signup
 * never collects a display name, so `name` falls back to the email's
 * local-part whenever `displayName` is unset. */
function toAppUser(firebaseUser) {
  if (!firebaseUser) return null;
  return {
    id: firebaseUser.uid,
    name: firebaseUser.displayName || firebaseUser.email.split("@")[0],
    email: firebaseUser.email,
  };
}

/**
 * AuthProvider — tracks the current Firebase Auth user app-wide via
 * onAuthStateChanged and exposes it through useAuth(). `isLoading` stays
 * true until Firebase reports the initial auth state, so callers can
 * show a loading state instead of a flash of the login page or protected
 * content on first load.
 */
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(
      auth,
      (firebaseUser) => {
        setUser(toAppUser(firebaseUser));
        setIsLoading(false);
      },
      () => {
        // Firebase itself failed to resolve auth state (e.g. misconfigured
        // project, network error) — treat as logged out rather than
        // leaving the app stuck on the loading screen.
        setUser(null);
        setIsLoading(false);
      },
    );
    return unsubscribe;
  }, []);

  return (
    <AuthContext.Provider value={{ user, isLoading, logout: logOut }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
