"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  LogOut,
  type LucideIcon,
} from "lucide-react";
import { APP_CONFIG, NAV_ITEMS } from "@/config/app";
import { useAuth } from "@/context/AuthContext";

/**
 * Icon registry — add an entry here when you add a nav item in config/app.ts.
 * Icon names come from lucide-react: https://lucide.dev/icons
 */
const ICONS: Record<string, LucideIcon> = {
  LayoutDashboard,
  Users,
};

export function Sidebar() {
  const pathname = usePathname();
  const { user, logout } = useAuth();

  return (
    <aside
      className="flex flex-col h-screen sticky top-0 shrink-0"
      style={{
        width: "var(--sidebar-width)",
        background: "var(--sidebar-bg)",
        borderRight: "1px solid var(--sidebar-border)",
      }}
    >
      {/* ── Logo / App name ────────────────────────────── */}
      <div
        className="px-6 py-5"
        style={{ borderBottom: "1px solid var(--sidebar-border)" }}
      >
        <span className="text-white font-bold text-lg tracking-tight">
          {APP_CONFIG.name}
        </span>
        <p className="text-xs mt-0.5" style={{ color: "var(--sidebar-text)", opacity: 0.65 }}>
          {APP_CONFIG.tagline}
        </p>
      </div>

      {/* ── Nav links — defined in config/app.ts ───────── */}
      <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
        {NAV_ITEMS.map((item) => {
          const Icon = ICONS[item.icon];
          const isActive = pathname === item.href;

          return (
            <Link
              key={item.href}
              href={item.href}
              className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150"
              style={{
                background: isActive ? "var(--sidebar-active)" : "transparent",
                color: isActive ? "#fff" : "var(--sidebar-text)",
              }}
              onMouseEnter={(e) => {
                if (!isActive) {
                  (e.currentTarget as HTMLElement).style.background = "var(--sidebar-hover)";
                  (e.currentTarget as HTMLElement).style.color = "#fff";
                }
              }}
              onMouseLeave={(e) => {
                if (!isActive) {
                  (e.currentTarget as HTMLElement).style.background = "transparent";
                  (e.currentTarget as HTMLElement).style.color = "var(--sidebar-text)";
                }
              }}
            >
              {Icon && (
                <Icon
                  size={17}
                  style={{ color: isActive ? "#c4b5fd" : "var(--sidebar-icon)" }}
                />
              )}
              {item.label}
            </Link>
          );
        })}
      </nav>

      {/* ── User info + sign out ───────────────────────── */}
      <div
        className="px-4 py-4"
        style={{ borderTop: "1px solid var(--sidebar-border)" }}
      >
        <div className="flex items-center gap-3 mb-3">
          <div
            className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold shrink-0"
            style={{ background: "var(--sidebar-active)", color: "#c4b5fd" }}
          >
            {user?.name?.[0]?.toUpperCase() ?? "?"}
          </div>
          <div className="min-w-0">
            <p className="text-white text-sm font-medium truncate">{user?.name}</p>
            <p className="text-xs truncate" style={{ color: "var(--sidebar-text)", opacity: 0.65 }}>
              {user?.email}
            </p>
          </div>
        </div>

        <button
          onClick={logout}
          className="flex items-center gap-2 w-full px-3 py-2 text-sm rounded-lg transition-all duration-150"
          style={{ color: "var(--sidebar-text)" }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLElement).style.background = "var(--sidebar-hover)";
            (e.currentTarget as HTMLElement).style.color = "#fff";
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLElement).style.background = "transparent";
            (e.currentTarget as HTMLElement).style.color = "var(--sidebar-text)";
          }}
        >
          <LogOut size={15} />
          Sign out
        </button>
      </div>
    </aside>
  );
}
