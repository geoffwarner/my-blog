import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface PostLink {
  slug: string;
  title: string;
}

interface PostNavigationProps {
  prev: PostLink | null;
  next: PostLink | null;
}

export function PostNavigation({ prev, next }: PostNavigationProps) {
  if (!prev && !next) return null;

  return (
    <nav
      className={cn(
        "mt-12 border-t border-warm-200 pt-8",
        "dark:border-dark-border"
      )}
      aria-label="Post navigation"
    >
      <div className="flex justify-between gap-6">
        {prev ? (
          <Link
            href={`/blog/${prev.slug}`}
            className={cn(
              "group flex max-w-[45%] items-start gap-2",
              "text-warm-600 transition-colors hover:text-accent",
              "dark:text-dark-muted dark:hover:text-accent"
            )}
          >
            <ChevronLeft className="mt-0.5 h-5 w-5 shrink-0 transition-transform group-hover:-translate-x-0.5" />
            <div>
              <span className="text-xs font-medium uppercase tracking-wider text-warm-400 dark:text-dark-muted">
                Previous
              </span>
              <p className="mt-0.5 text-sm font-medium leading-snug">
                {prev.title}
              </p>
            </div>
          </Link>
        ) : (
          <div />
        )}
        {next ? (
          <Link
            href={`/blog/${next.slug}`}
            className={cn(
              "group flex max-w-[45%] items-start gap-2 text-right ml-auto",
              "text-warm-600 transition-colors hover:text-accent",
              "dark:text-dark-muted dark:hover:text-accent"
            )}
          >
            <div>
              <span className="text-xs font-medium uppercase tracking-wider text-warm-400 dark:text-dark-muted">
                Next
              </span>
              <p className="mt-0.5 text-sm font-medium leading-snug">
                {next.title}
              </p>
            </div>
            <ChevronRight className="mt-0.5 h-5 w-5 shrink-0 transition-transform group-hover:translate-x-0.5" />
          </Link>
        ) : (
          <div />
        )}
      </div>
    </nav>
  );
}
