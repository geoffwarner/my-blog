"use client";

import { cn } from "@/lib/utils";

interface TagFilterProps {
  tags: string[];
  activeTag: string | null;
  onTagChange: (tag: string | null) => void;
}

export function TagFilter({ tags, activeTag, onTagChange }: TagFilterProps) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none">
      <button
        onClick={() => onTagChange(null)}
        className={cn(
          "shrink-0 rounded-full px-3.5 py-1.5 text-sm font-medium transition-all duration-200",
          activeTag === null
            ? "bg-accent text-white shadow-sm"
            : cn(
                "border border-warm-300 text-warm-600",
                "hover:border-accent hover:text-accent",
                "dark:border-dark-border dark:text-dark-muted",
                "dark:hover:border-accent dark:hover:text-accent"
              )
        )}
      >
        All
      </button>
      {tags.map((tag) => (
        <button
          key={tag}
          onClick={() => onTagChange(tag === activeTag ? null : tag)}
          className={cn(
            "shrink-0 rounded-full px-3.5 py-1.5 text-sm font-medium transition-all duration-200",
            activeTag === tag
              ? "bg-accent text-white shadow-sm"
              : cn(
                  "border border-warm-300 text-warm-600",
                  "hover:border-accent hover:text-accent",
                  "dark:border-dark-border dark:text-dark-muted",
                  "dark:hover:border-accent dark:hover:text-accent"
                )
          )}
        >
          {tag}
        </button>
      ))}
    </div>
  );
}
