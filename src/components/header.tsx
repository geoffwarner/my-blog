"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "@/components/theme-toggle";

const navLinks = [
  { href: "/blog", label: "BLOG" },
  { href: "/about", label: "ABOUT" },
  { href: "/contact", label: "CONTACT" },
  { href: "/feed.xml", label: "RSS" },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full",
        "border-b border-warm-200 bg-cream/95 backdrop-blur-md",
        "dark:border-dark-border dark:bg-dark-bg/95"
      )}
    >
      <div className="mx-auto max-w-5xl px-6">
        {/* Top row: Name */}
        <div className="flex items-center justify-between pt-4 pb-2">
          <Link
            href="/"
            className={cn(
              "font-serif text-2xl font-bold uppercase tracking-wide",
              "text-warm-900 transition-colors hover:text-accent",
              "dark:text-dark-text dark:hover:text-accent"
            )}
          >
            Geoff Warner
          </Link>
          <div className="flex items-center gap-2 md:hidden">
            <ThemeToggle />
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className={cn(
                "flex h-9 w-9 items-center justify-center rounded-md",
                "text-warm-600 transition-colors hover:bg-warm-100",
                "dark:text-dark-muted dark:hover:bg-dark-surface"
              )}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Nav row */}
        <nav className="hidden items-center gap-1 pb-3 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "px-3 py-1 text-xs font-semibold uppercase tracking-wider transition-colors",
                pathname === link.href || (link.href === "/blog" && pathname.startsWith("/blog"))
                  ? "text-accent"
                  : "text-warm-500 hover:text-warm-800 dark:text-dark-muted dark:hover:text-dark-text"
              )}
            >
              {link.label}
            </Link>
          ))}
          <div className="ml-auto">
            <ThemeToggle />
          </div>
        </nav>
      </div>

      {/* Mobile menu */}
      <div
        className={cn(
          "overflow-hidden transition-all duration-300 ease-in-out md:hidden",
          "border-t border-warm-200 dark:border-dark-border",
          mobileOpen ? "max-h-64 opacity-100" : "max-h-0 opacity-0 border-t-0"
        )}
      >
        <nav className="flex flex-col px-6 py-2">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className={cn(
                "px-3 py-2.5 text-xs font-semibold uppercase tracking-wider transition-colors",
                pathname === link.href
                  ? "text-accent"
                  : "text-warm-500 hover:text-warm-800 dark:text-dark-muted dark:hover:text-dark-text"
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
