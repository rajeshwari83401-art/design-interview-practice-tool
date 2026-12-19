import { useEffect, useId, useRef, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { Bell, ChevronDown, LogOut, Menu as MenuIcon, Trash2, X } from "lucide-react";
import { cn } from "../../lib/utils";
import { useAuth } from "../../contexts/AuthContext";
import { Button, Input, Modal } from "../ui";
import {
  deleteAccount,
  getAuthProviderId,
  mapAuthError,
  reauthenticateWithGoogle,
  reauthenticateWithPassword,
} from "../../lib/auth";

/**
 * TopNav — persistent app header: logo (left), pill-shaped section nav
 * (center, desktop), notification + profile menu (right). Below the `md`
 * breakpoint the center nav collapses behind a hamburger toggle that
 * reveals a full-width link list, since this is primarily a desktop tool
 * built around the canvas but should still work on a phone or tablet.
 *
 * Props:
 * - items: { to: string, label: string, end?: boolean }[] — nav sections
 * - user: { name: string, email: string } — powers the profile menu
 * - notifications: { id: string, message: string, timeAgo: string }[] (default [])
 * - brand: string (default "WhiteboardPrep")
 *
 * Accessibility:
 * - Every nav link is a real <NavLink>, which sets aria-current="page" on
 *   the active route automatically — screen readers announce "current
 *   page" without any extra wiring.
 * - The active pill is never conveyed by color alone: it also gets a
 *   solid dark fill and bold weight, and aria-current carries the state
 *   to assistive tech.
 * - Profile menu and notification panel follow the WAI-ARIA menu/dialog
 *   button pattern: Enter/Space opens and moves focus in, Escape closes
 *   and returns focus to the trigger, and outside clicks close them.
 *
 * Usage:
 *   <TopNav items={NAV_ITEMS} user={mockUser} notifications={mockNotifications} />
 */
export function TopNav({ items, user, notifications = [], brand = "WhiteboardPrep" }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const mobileNavId = useId();

  useEffect(() => {
    if (!mobileOpen) return;
    function handleKeyDown(event) {
      if (event.key === "Escape") setMobileOpen(false);
    }
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-neutral-100 bg-white/90 backdrop-blur">
      <div className="mx-auto grid h-16 max-w-6xl grid-cols-[auto_1fr_auto] items-center gap-4 px-4 sm:px-6">
        <Link
          to="/dashboard"
          className="text-h3 font-bold whitespace-nowrap text-neutral-900"
        >
          {brand}
        </Link>

        <nav aria-label="Main" className="hidden justify-center md:flex">
          <ul className="flex items-center gap-1 rounded-full bg-neutral-100 p-1">
            {items.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    cn(
                      "block rounded-full px-4 py-1.5 text-small font-semibold whitespace-nowrap transition-colors",
                      isActive
                        ? "bg-neutral-900 text-white shadow-sm"
                        : "text-neutral-600 hover:text-neutral-900",
                    )
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center justify-end gap-1.5">
          <NotificationMenu notifications={notifications} />
          <ProfileMenu user={user} />
          <button
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            aria-controls={mobileNavId}
            className="flex size-9 items-center justify-center rounded-full text-neutral-600 hover:bg-neutral-100 md:hidden"
          >
            {mobileOpen ? (
              <X className="size-5" aria-hidden="true" />
            ) : (
              <MenuIcon className="size-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          id={mobileNavId}
          aria-label="Main"
          className="border-t border-neutral-100 px-4 py-3 md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {items.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.end}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    cn(
                      "block rounded-lg px-4 py-2.5 text-body font-semibold transition-colors",
                      isActive
                        ? "bg-neutral-900 text-white"
                        : "text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900",
                    )
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}

/** Shared open/close/focus behavior for the notification and profile popovers. */
function usePopover() {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef(null);
  const panelRef = useRef(null);

  useEffect(() => {
    if (!open) return;

    function handlePointerDown(event) {
      if (
        !panelRef.current?.contains(event.target) &&
        !triggerRef.current?.contains(event.target)
      ) {
        setOpen(false);
      }
    }
    function handleKeyDown(event) {
      if (event.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      } else if (event.key === "Tab") {
        setOpen(false);
      }
    }

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  return { open, setOpen, triggerRef, panelRef };
}

function NotificationMenu({ notifications }) {
  const { open, setOpen, triggerRef, panelRef } = usePopover();
  const panelId = useId();
  const count = notifications.length;

  return (
    <div className="relative">
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls={open ? panelId : undefined}
        aria-label={count > 0 ? `Notifications, ${count} unread` : "Notifications"}
        className="relative flex size-9 items-center justify-center rounded-full text-neutral-600 hover:bg-neutral-100"
      >
        <Bell className="size-5" aria-hidden="true" />
        {count > 0 && (
          <span
            aria-hidden="true"
            className="absolute top-1 right-1 flex size-4 items-center justify-center rounded-full bg-danger-600 text-[10px] font-bold text-white"
          >
            {count > 9 ? "9+" : count}
          </span>
        )}
      </button>
      {open && (
        <div
          ref={panelRef}
          id={panelId}
          role="dialog"
          aria-label="Notifications"
          className="absolute right-0 top-full mt-2 w-80 rounded-xl border border-neutral-100 bg-white p-2 shadow-lg"
        >
          {notifications.length === 0 ? (
            <p className="px-3 py-4 text-center text-small text-neutral-500">
              You're all caught up — no new notifications.
            </p>
          ) : (
            <ul className="flex flex-col gap-0.5">
              {notifications.map((notification) => (
                <li
                  key={notification.id}
                  className="rounded-lg px-3 py-2.5 hover:bg-neutral-50"
                >
                  <p className="text-small text-neutral-800">{notification.message}</p>
                  <p className="mt-0.5 text-caption text-neutral-500">{notification.timeAgo}</p>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}

function ProfileMenu({ user }) {
  const { open, setOpen, triggerRef, panelRef } = usePopover();
  const menuId = useId();
  const navigate = useNavigate();
  const { logout } = useAuth();
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const initials = user.name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  useEffect(() => {
    if (!open) return;
    panelRef.current?.querySelector('[role="menuitem"]')?.focus();
  }, [open, panelRef]);

  async function handleLogout() {
    setOpen(false);
    await logout();
    navigate("/login");
  }

  function handleMenuKeyDown(event) {
    if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
    const menuItems = Array.from(panelRef.current?.querySelectorAll('[role="menuitem"]') ?? []);
    const currentIndex = menuItems.indexOf(document.activeElement);
    event.preventDefault();
    const nextIndex =
      event.key === "ArrowDown"
        ? (currentIndex + 1) % menuItems.length
        : (currentIndex - 1 + menuItems.length) % menuItems.length;
    menuItems[nextIndex]?.focus();
  }

  return (
    <div className="relative">
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={open ? menuId : undefined}
        aria-label={`Account menu for ${user.name}`}
        className="flex items-center gap-2 rounded-full py-1 pr-2 pl-1 hover:bg-neutral-100"
      >
        <span
          aria-hidden="true"
          className="flex size-8 items-center justify-center rounded-full bg-primary-100 text-small font-semibold text-primary-700"
        >
          {initials}
        </span>
        <span className="hidden text-small font-medium text-neutral-700 sm:inline">
          {user.name}
        </span>
        <ChevronDown
          className={cn("size-4 text-neutral-500 transition-transform", open && "rotate-180")}
          aria-hidden="true"
        />
      </button>
      {open && (
        <div
          ref={panelRef}
          id={menuId}
          role="menu"
          aria-label="Account menu"
          onKeyDown={handleMenuKeyDown}
          className="absolute right-0 top-full mt-2 w-52 rounded-xl border border-neutral-100 bg-white p-1.5 shadow-lg"
        >
          <div className="mb-1 border-b border-neutral-100 px-3 py-2">
            <p className="truncate text-small font-semibold text-neutral-900">{user.name}</p>
            <p className="truncate text-caption text-neutral-500">{user.email}</p>
          </div>
          <button
            type="button"
            role="menuitem"
            tabIndex={-1}
            onClick={handleLogout}
            className="flex items-center gap-2 rounded-lg px-3 py-2 text-small text-neutral-700 hover:bg-neutral-50 focus-visible:bg-neutral-50"
          >
            <LogOut className="size-4" aria-hidden="true" />
            Log out
          </button>
          <button
            type="button"
            role="menuitem"
            tabIndex={-1}
            onClick={() => {
              setOpen(false);
              setDeleteModalOpen(true);
            }}
            className="flex items-center gap-2 rounded-lg px-3 py-2 text-small text-danger-600 hover:bg-danger-50 focus-visible:bg-danger-50"
          >
            <Trash2 className="size-4" aria-hidden="true" />
            Delete my account
          </button>
        </div>
      )}
      <DeleteAccountModal open={deleteModalOpen} onClose={() => setDeleteModalOpen(false)} />
    </div>
  );
}

/**
 * DeleteAccountModal — confirms, then permanently deletes the signed-in
 * user's account and all their data (see lib/auth.js's deleteAccount).
 * Firebase requires a "recent" sign-in for this; if the session has
 * gone stale, a Google user is silently re-prompted via the Google
 * popup, while a password user is asked to re-enter their password
 * inline before the deletion is retried.
 */
function DeleteAccountModal({ open, onClose }) {
  const navigate = useNavigate();
  const [step, setStep] = useState("confirm"); // "confirm" | "password" | "deleting"
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (!open) return;
    setStep("confirm");
    setPassword("");
    setError("");
  }, [open]);

  async function handleConfirmDelete() {
    setStep("deleting");
    setError("");
    try {
      await deleteAccount();
      navigate("/login");
      return;
    } catch (err) {
      if (err?.code !== "auth/requires-recent-login") {
        setStep("confirm");
        setError(mapAuthError(err).message);
        return;
      }
    }

    // Session was stale — reauthenticate, then retry once.
    if (getAuthProviderId() === "google.com") {
      try {
        await reauthenticateWithGoogle();
        await deleteAccount();
        navigate("/login");
      } catch (err) {
        setStep("confirm");
        setError(mapAuthError(err).message);
      }
    } else {
      setStep("password");
    }
  }

  async function handlePasswordReauthAndDelete() {
    setStep("deleting");
    setError("");
    try {
      await reauthenticateWithPassword(password);
      await deleteAccount();
      navigate("/login");
    } catch (err) {
      setStep("password");
      setError(mapAuthError(err).message);
    }
  }

  const isDeleting = step === "deleting";
  const isPasswordStep = step === "password";

  return (
    <Modal
      open={open}
      onClose={isDeleting ? () => {} : onClose}
      title={isPasswordStep ? "Confirm it's you" : "Delete your account?"}
      description={
        isPasswordStep
          ? "For your security, re-enter your password to confirm before your account is deleted."
          : "This permanently deletes your account, every timed practice attempt, and all AI feedback. This can't be undone."
      }
      footer={
        isPasswordStep ? (
          <>
            <Button variant="secondary" onClick={onClose} disabled={isDeleting}>
              Cancel
            </Button>
            <Button
              variant="danger"
              onClick={handlePasswordReauthAndDelete}
              loading={isDeleting}
              disabled={isDeleting || !password}
            >
              Confirm &amp; Delete
            </Button>
          </>
        ) : (
          <>
            <Button variant="secondary" onClick={onClose} disabled={isDeleting}>
              Cancel
            </Button>
            <Button variant="danger" onClick={handleConfirmDelete} loading={isDeleting} disabled={isDeleting}>
              Delete My Account
            </Button>
          </>
        )
      }
    >
      {isPasswordStep && (
        <Input
          label="Password"
          hideLabel
          type="password"
          autoComplete="current-password"
          placeholder="Your password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
        />
      )}
      {error && (
        <p role="alert" className={cn("text-small font-medium text-danger-600", isPasswordStep && "mt-3")}>
          {error}
        </p>
      )}
    </Modal>
  );
}
