"use client";

import { useTheme } from "next-themes";
import { Sun, Moon, Monitor } from "lucide-react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <button
        className="relative h-9 w-9 rounded-full"
        aria-label="Toggle theme"
      />
    );
  }

  const cycleTheme = () => {
    if (theme === "light") setTheme("dark");
    else if (theme === "dark") setTheme("system");
    else setTheme("light");
  };

  return (
    <button
      onClick={cycleTheme}
      className={cn(
        "relative flex h-9 w-9 items-center justify-center rounded-full",
        "text-warm-600 transition-colors duration-200",
        "hover:bg-warm-100 hover:text-warm-800",
        "dark:text-dark-muted dark:hover:bg-dark-surface dark:hover:text-dark-text"
      )}
      aria-label={`Current theme: ${theme}. Click to switch theme.`}
    >
      <Sun
        className={cn(
          "absolute h-5 w-5 transition-all duration-300",
          theme === "light"
            ? "scale-100 rotate-0 opacity-100"
            : "scale-0 rotate-90 opacity-0"
        )}
      />
      <Moon
        className={cn(
          "absolute h-5 w-5 transition-all duration-300",
          theme === "dark"
            ? "scale-100 rotate-0 opacity-100"
            : "scale-0 -rotate-90 opacity-0"
        )}
      />
      <Monitor
        className={cn(
          "absolute h-4 w-4 transition-all duration-300",
          theme === "system"
            ? "scale-100 rotate-0 opacity-100"
            : "scale-0 rotate-90 opacity-0"
        )}
      />
    </button>
  );
}
