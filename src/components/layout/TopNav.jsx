import { NavLink } from "react-router-dom";
import { cn } from "../../lib/utils";

/**
 * TopNav — persistent app header with pill-shaped nav links. The active
 * route gets a solid dark filled pill; keeps the current section visible
 * at all times (recognition over recall — users always know where they are).
 *
 * Props:
 * - items: { to: string, label: string }[]
 * - brand: string (default "WhiteboardPrep")
 *
 * Usage:
 *   <TopNav items={[{ to: "/", label: "Dashboard" }, { to: "/practice", label: "Practice" }]} />
 */
export function TopNav({ items, brand = "WhiteboardPrep" }) {
  return (
    <header className="sticky top-0 z-40 border-b border-neutral-100 bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-6">
        <span className="text-h3 font-bold text-neutral-900">{brand}</span>
        <nav aria-label="Main">
          <ul className="flex items-center gap-1 rounded-full bg-neutral-100 p-1">
            {items.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.to === "/"}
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
      </div>
    </header>
  );
}
