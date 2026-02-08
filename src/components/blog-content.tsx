"use client";

import { useState } from "react";
import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";
import { cn, formatDate } from "@/lib/utils";

interface PostData {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  tags: string[];
  readingTime: string;
}

interface BlogContentProps {
  posts: PostData[];
  tags: string[];
}

const POSTS_PER_PAGE = 8;

export function BlogContent({ posts, tags }: BlogContentProps) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const activeTag = searchParams.get("tag");
  const [page, setPage] = useState(1);

  const filteredPosts = activeTag
    ? posts.filter((post) =>
        post.tags.map((t) => t.toLowerCase()).includes(activeTag.toLowerCase())
      )
    : posts;

  const paginatedPosts = filteredPosts.slice(0, page * POSTS_PER_PAGE);
  const hasMore = paginatedPosts.length < filteredPosts.length;

  const handleTagChange = (tag: string | null) => {
    if (tag) {
      router.push(`/blog?tag=${encodeURIComponent(tag)}`, { scroll: false });
    } else {
      router.push("/blog", { scroll: false });
    }
    setPage(1);
  };

  return (
    <div>
      {/* Tab-style filters */}
      <div className="flex flex-wrap gap-1 border-b border-warm-200 dark:border-dark-border">
        <button
          onClick={() => handleTagChange(null)}
          className={cn(
            "px-3 py-2 text-xs font-semibold uppercase tracking-wider transition-colors",
            activeTag === null
              ? "border-b-2 border-accent text-accent"
              : "text-warm-400 hover:text-warm-700 dark:text-dark-muted dark:hover:text-dark-text"
          )}
        >
          All ({posts.length})
        </button>
        {tags.map((tag) => {
          const count = posts.filter((p) =>
            p.tags.map((t) => t.toLowerCase()).includes(tag.toLowerCase())
          ).length;
          return (
            <button
              key={tag}
              onClick={() => handleTagChange(tag === activeTag ? null : tag)}
              className={cn(
                "px-3 py-2 text-xs font-semibold uppercase tracking-wider transition-colors",
                activeTag === tag
                  ? "border-b-2 border-accent text-accent"
                  : "text-warm-400 hover:text-warm-700 dark:text-dark-muted dark:hover:text-dark-text"
              )}
            >
              {tag} ({count})
            </button>
          );
        })}
      </div>

      {/* Post listings */}
      {paginatedPosts.length > 0 ? (
        <div className="divide-y divide-warm-100 dark:divide-dark-border">
          {paginatedPosts.map((post) => (
            <article key={post.slug} className="py-5">
              <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
                <div className="flex-1">
                  <Link href={`/blog/${post.slug}`} className="group">
                    <h3
                      className={cn(
                        "font-serif text-base font-bold leading-snug",
                        "text-warm-900 transition-colors group-hover:text-accent",
                        "dark:text-dark-text dark:group-hover:text-accent"
                      )}
                    >
                      {post.title}
                    </h3>
                  </Link>
                  <p className="mt-1 text-sm leading-relaxed text-warm-500 dark:text-dark-muted">
                    {post.excerpt}
                  </p>
                  <div className="mt-2 flex items-center gap-2 text-xs text-warm-400 dark:text-dark-muted">
                    {post.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                    <span>&middot;</span>
                    <span>{post.readingTime}</span>
                  </div>
                </div>
                <time
                  dateTime={post.date}
                  className="shrink-0 text-xs text-warm-400 dark:text-dark-muted sm:mt-1"
                >
                  {formatDate(post.date)}
                </time>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="py-12 text-center">
          <p className="text-sm italic text-warm-400 dark:text-dark-muted">
            No posts found for this topic.
          </p>
        </div>
      )}

      {/* Load more */}
      {hasMore && (
        <div className="mt-6">
          <button
            onClick={() => setPage((p) => p + 1)}
            className={cn(
              "text-sm font-semibold uppercase tracking-wider",
              "text-accent transition-colors hover:text-accent-hover"
            )}
          >
            Show more posts &darr;
          </button>
        </div>
      )}
    </div>
  );
}
