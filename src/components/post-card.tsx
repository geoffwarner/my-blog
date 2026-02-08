import Link from "next/link";
import { cn } from "@/lib/utils";
import { formatDate } from "@/lib/utils";

interface PostCardProps {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  tags: string[];
  readingTime: string;
}

export function PostCard({
  slug,
  title,
  date,
  excerpt,
  tags,
  readingTime,
}: PostCardProps) {
  return (
    <article
      className={cn(
        "group rounded-lg p-6 transition-all duration-200",
        "hover:-translate-y-0.5 hover:shadow-md",
        "bg-cream dark:bg-dark-surface",
        "border border-warm-200 dark:border-dark-border"
      )}
    >
      <Link href={`/blog/${slug}`} className="block">
        <h2
          className={cn(
            "font-serif text-xl font-semibold leading-snug",
            "text-warm-900 transition-colors group-hover:text-accent",
            "dark:text-dark-text dark:group-hover:text-accent"
          )}
        >
          {title}
        </h2>
        <div
          className={cn(
            "mt-2 flex items-center gap-2 text-sm",
            "text-warm-400 dark:text-dark-muted"
          )}
        >
          <time dateTime={date}>{formatDate(date)}</time>
          <span aria-hidden="true">&middot;</span>
          <span>{readingTime}</span>
        </div>
        <p
          className={cn(
            "mt-3 text-sm leading-relaxed",
            "text-warm-600 dark:text-dark-muted"
          )}
        >
          {excerpt}
        </p>
      </Link>
      {tags.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <span
              key={tag}
              className={cn(
                "inline-block rounded-full px-2.5 py-0.5 text-xs font-medium",
                "bg-sage/10 text-sage",
                "dark:bg-sage/20 dark:text-sage"
              )}
            >
              {tag}
            </span>
          ))}
        </div>
      )}
    </article>
  );
}
