/**
 * ============================================================
 *  APP CONFIG — change everything about the app from here.
 *  No hunting through components needed.
 * ============================================================
 */

export const APP_CONFIG = {
  /** Brand name shown in sidebar and browser tab */
  name: "AdminTool",

  /** Short line under the logo */
  tagline: "Internal Operations",

  /** Company / org shown on login page */
  company: "NaPro Solutions",

  /** City / location shown at bottom of sidebar */
  location: "New Delhi, India",

  /** API base URL — override with NEXT_PUBLIC_API_URL env var */
  apiUrl: process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8080",
} as const;

/**
 * ============================================================
 *  NAVIGATION
 *  Edit this array to add/remove/reorder sidebar links.
 *  icon: a name from lucide-react (https://lucide.dev/icons)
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
