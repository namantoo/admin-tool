"use client";

import { usePathname } from "next/navigation";
import { NAV_ITEMS } from "@/config/app";

export function TopNav() {
  const pathname = usePathname();
  const current = NAV_ITEMS.find((item) => item.href === pathname);

  return (
    <header className="h-14 flex items-center px-6 bg-white border-b border-surface-border">
      <h1 className="text-base font-semibold text-gray-800">
        {current?.label ?? "Admin"}
      </h1>
    </header>
  );
}
