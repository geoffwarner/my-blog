import Link from "next/link";
import { cn } from "@/lib/utils";

export function Footer() {
  return (
    <footer
      className={cn(
        "border-t border-warm-200 dark:border-dark-border",
        "bg-cream dark:bg-dark-bg"
      )}
    >
      <div className="mx-auto max-w-5xl px-6 py-8">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <p
            className={cn(
              "font-serif text-sm italic",
              "text-warm-400 dark:text-dark-muted"
            )}
          >
            Writing through meaninglessness
          </p>
          <div
            className={cn(
              "flex items-center gap-4 text-xs",
              "text-warm-400 dark:text-dark-muted"
            )}
          >
            <span>&copy; {new Date().getFullYear()} Geoff Warner</span>
            <Link
              href="/feed.xml"
              className="uppercase tracking-wider transition-colors hover:text-accent"
            >
              RSS
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
