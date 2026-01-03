"use client";

import Link from "next/link";
import { Search, User, ShoppingCart } from "lucide-react";
import { Navigation } from "./navigation";
import { useState, useEffect } from "react";
import { GiSelfLove } from "react-icons/gi";

export function Header() {
  const [showMobileSearch, setShowMobileSearch] = useState(true);
  const [showDesktopNav, setShowDesktopNav] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const SCROLL_THRESHOLD = 20; 
    const handleScroll = () => {
      const currentScroll = window.scrollY;
      const diff = currentScroll - lastScrollY;

      // Mobile search
      if (diff > SCROLL_THRESHOLD && currentScroll > 50) setShowMobileSearch(false);
      else if (diff < -SCROLL_THRESHOLD) setShowMobileSearch(true);

      //  Desktop navigation
      if (diff > SCROLL_THRESHOLD && currentScroll > 80) setShowDesktopNav(false);
      else if (diff < -SCROLL_THRESHOLD) setShowDesktopNav(true);

      setLastScrollY(currentScroll);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  return (
    <header className="sticky top-0 z-50 w-full bg-background/95 backdrop-blur">

      {/* TOP LINE */}
      <div className="border-b">
        <div className="max-w-6xl mx-auto flex h-20 items-center justify-between px-4">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary">
              <GiSelfLove className="text-[#16C4AA]" />
            </div>
            <span className="text-xl font-bold">Access</span>
            <span className="text-xl">Doctor</span>
          </Link>

          {/* Desktop search */}
          <div className="hidden md:flex flex-1 justify-center px-8">
            <div className="relative w-full max-w-2xl">
              <Search className="absolute left-3 top-1/2 h-5 w-4 -translate-y-1/2" />
              <input
                type="search"
                placeholder="Search"
                className="w-full rounded-md border px-10 py-3 text-sm"
              />
            </div>
          </div>

          {/* USER */}
          <div className="flex items-center gap-4">
            <Link href="/my-account/signin" className="flex items-center gap-3 text-sm">
              <User className="h-4 w-4" />
              <span className="hidden text-[16px] font-medium sm:inline">Sign in</span>
            </Link>

            <Link
              href="/my-account/?signup"
              className="rounded-md bg-[#c7f1f8] hover:bg-[#2AB3C8] px-5 py-3 text-[16px] font-medium transform duration-300 text-black"
            >
              Join free
            </Link>

            <ShoppingCart className="h-5 w-5" />
          </div>
        </div>
      </div>

      {/* Mobile search */}
      <div
        className={`md:hidden overflow-hidden transition-[max-height,opacity] duration-300 ease-in-out ${
          showMobileSearch ? "max-h-24 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="px-4 py-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-5 w-4 -translate-y-1/2" />
            <input
              type="search"
              placeholder="Search"
              className="w-full rounded-md border px-10 py-3 text-sm"
            />
          </div>
        </div>
      </div>

      {/* Desktop navigation */}
      <div
        className={`hidden max-w-6xl pl-15 md:flex overflow-hidden transition-[max-height,opacity,transform] duration-300 ease-in-out ${
          showDesktopNav
            ? "max-h-20 opacity-100 translate-y-0"
            : "max-h-0 opacity-0 -translate-y-6"
        }`}
      >
        <div className="max-w-6xl mx-auto py-4">
          <Navigation />
        </div>
      </div>
    </header>
  );
}
