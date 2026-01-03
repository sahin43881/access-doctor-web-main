"use client";

import Link from "next/link";
import { NAV_ITEMS } from "@/lib/constants";

export function Navigation() {
  return (
    <div className="overflow-hidden md:flex md:items-center md:justify-between h-auto py-1 transition-all duration-300">
      <nav className="flex flex-col md:flex-row gap-4 md:gap-6">
        {NAV_ITEMS.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="text-lg text-foreground/90 transition-colors hover:text-foreground block"
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </div>
  );
}
