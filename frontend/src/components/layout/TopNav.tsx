"use client";

import { usePathname } from "next/navigation";
import { NAV_ITEMS } from "@/config/app";

export function TopNav() {
  const pathname = usePathname();
  const current = NAV_ITEMS.find((item) => item.href === pathname);

  return (
    <header
      className="flex items-center px-8"
      style={{
        height: "var(--topnav-height)",
        background: "var(--cream)",
        borderBottom: "1px solid var(--border)",
      }}
    >
      <span className="label-micro">{current?.label ?? "Admin"}</span>
    </header>
  );
}
