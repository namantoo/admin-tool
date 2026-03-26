/**
 * ============================================================
 *  APP CONFIG — change everything about the app from here
 * ============================================================
 *
 *  Want to repurpose this for a different domain?
 *  Update the values below — no hunting through components.
 */

export const APP_CONFIG = {
  /** Displayed in the sidebar, browser tab, and meta tags */
  name: "AdminTool",

  /** Short tagline shown on the login page */
  tagline: "Internal Admin Panel",

  /** Company / org name in footer */
  company: "Your Company",

  /** API base URL — override with NEXT_PUBLIC_API_URL env var */
  apiUrl: process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8080",
} as const;

/**
 * ============================================================
 *  NAVIGATION
 *  Add, remove, or reorder sidebar links here.
 *  icon: name from lucide-react (https://lucide.dev/icons)
 * ============================================================
 */
export const NAV_ITEMS = [
  {
    label: "Dashboard",
    href: "/admin/dashboard",
    icon: "LayoutDashboard",
  },
  {
    label: "Users",
    href: "/admin/users",
    icon: "Users",
  },
] as const;

export type NavItem = (typeof NAV_ITEMS)[number];
