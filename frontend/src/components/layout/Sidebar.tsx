"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  type LucideIcon,
} from "lucide-react";
import { APP_CONFIG, NAV_ITEMS } from "@/config/app";
import { useAuth } from "@/context/AuthContext";

/**
 * Add an icon import here when you add a new nav item in config/app.ts.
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
      {/* ── Logo ────────────────────────────────────────── */}
      <div className="px-6 pt-7 pb-6" style={{ borderBottom: "1px solid var(--sidebar-border)" }}>
        <p className="font-display font-semibold text-[var(--ink)] text-base leading-tight">
          {APP_CONFIG.name}
        </p>
        <p className="text-[var(--ink-muted)] text-xs mt-1">{APP_CONFIG.tagline}</p>
      </div>

      {/* ── Navigation ──────────────────────────────────── */}
      <nav className="flex-1 px-4 py-5 space-y-0.5 overflow-y-auto">
        {NAV_ITEMS.map((item) => {
          const Icon = ICONS[item.icon];
          const isActive = pathname === item.href;

          return (
            <Link
              key={item.href}
              href={item.href}
              className="flex items-center gap-3 px-3 py-2 rounded text-sm transition-colors duration-100"
              style={{
                background: isActive ? "var(--sidebar-active)" : "transparent",
                color: isActive ? "var(--ink)" : "var(--ink-muted)",
                fontWeight: isActive ? 500 : 400,
              }}
            >
              {/* ─ prefix like napro nav */}
              <span className="text-[var(--ink-faint)] text-xs font-light select-none">—</span>
              <span className="uppercase tracking-widest text-2xs font-medium">
                {item.label}
              </span>
            </Link>
          );
        })}
      </nav>

      {/* ── Footer: user + location ──────────────────────── */}
      <div className="px-6 py-5 space-y-3" style={{ borderTop: "1px solid var(--sidebar-border)" }}>
        <div>
          <p className="text-xs text-[var(--ink)] font-medium truncate">{user?.name}</p>
          <p className="text-xs text-[var(--ink-muted)] truncate mt-0.5">{user?.email}</p>
        </div>
        <div className="flex items-center justify-between">
          <p className="text-xs text-[var(--ink-faint)]">{APP_CONFIG.location}</p>
          <button
            onClick={logout}
            className="text-2xs uppercase tracking-widest text-[var(--ink-muted)] hover:text-[var(--ink)] transition-colors"
          >
            Sign out
          </button>
        </div>
      </div>
    </aside>
  );
}
