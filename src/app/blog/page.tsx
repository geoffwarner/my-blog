import type { Metadata } from "next";
import { getAllPosts, getAllTags, getFeaturedPost } from "@/lib/posts";
import { cn, formatDate } from "@/lib/utils";
import { BlogContent } from "@/components/blog-content";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Essays on nihilism, meaning, and the art of living fully. Exploring philosophy, daily life, and everything in between.",
};

export default function BlogPage() {
  const allPosts = getAllPosts();
  const allTags = getAllTags();
  const featured = getFeaturedPost();

  const posts = allPosts.map(({ slug, title, date, excerpt, tags, readingTime }) => ({
    slug,
    title,
    date,
    excerpt,
    tags,
    readingTime,
  }));

  const tagCounts: Record<string, number> = {};
  allPosts.forEach((post) =>
    post.tags.forEach((tag) => {
      tagCounts[tag] = (tagCounts[tag] || 0) + 1;
    })
  );

  return (
    <div className="animate-fade-in">
      <div className="mx-auto max-w-5xl px-6 py-12 md:py-16">
        <div className="flex flex-col gap-10 md:flex-row md:gap-12">
          {/* Sidebar */}
          <aside className="shrink-0 md:w-48">
            <h1
              className={cn(
                "font-serif text-3xl font-bold tracking-tight",
                "text-warm-900 dark:text-dark-text"
              )}
            >
              Blog
            </h1>
            <p
              className={cn(
                "mt-3 text-sm leading-relaxed",
                "text-warm-500 dark:text-dark-muted"
              )}
            >
              {allPosts.length} essays and reflections on meaning, nihilism, and living well.
            </p>
            <div className="mt-4 hidden space-y-1 md:block">
              {allTags.map((tag) => (
                <Link
                  key={tag}
                  href={`/blog?tag=${encodeURIComponent(tag)}`}
                  className="block text-xs text-warm-400 transition-colors hover:text-accent dark:text-dark-muted dark:hover:text-accent"
                >
                  {tag}{" "}
                  <span className="text-warm-300 dark:text-dark-border">
                    ({tagCounts[tag]})
                  </span>
                </Link>
              ))}
            </div>
          </aside>

          {/* Main content */}
          <div className="min-w-0 flex-1">
            <p className="text-sm leading-relaxed text-warm-600 dark:text-dark-muted">
              This is my writing on nihilism, philosophy, and the art of living well.
              You can filter by topic below.
            </p>

            {/* Featured Post */}
            {featured && (
              <section className="mt-8">
                <h2
                  className={cn(
                    "mb-4 text-xs font-bold uppercase tracking-widest",
                    "text-warm-400 dark:text-dark-muted"
                  )}
                >
                  Featured Blog
                </h2>
                <div
                  className={cn(
                    "overflow-hidden rounded-lg border",
                    "border-warm-200 bg-warm-50",
                    "dark:border-dark-border dark:bg-dark-surface"
                  )}
                >
                  <div
                    className={cn(
                      "flex h-40 items-center justify-center",
                      "bg-gradient-to-br from-warm-200 via-warm-100 to-cream-dark",
                      "dark:from-dark-surface dark:via-warm-900 dark:to-dark-bg"
                    )}
                  >
                    <span className="font-serif text-base italic text-warm-400 dark:text-dark-muted">
                      &ldquo;{featured.title}&rdquo;
                    </span>
                  </div>
                  <div className="p-5">
                    <Link href={`/blog/${featured.slug}`} className="group">
                      <h3
                        className={cn(
                          "font-serif text-lg font-bold",
                          "text-warm-900 transition-colors group-hover:text-accent",
                          "dark:text-dark-text dark:group-hover:text-accent"
                        )}
                      >
                        {featured.title}
                      </h3>
                    </Link>
                    <div className="mt-1.5 flex items-center gap-3 text-xs text-warm-400 dark:text-dark-muted">
                      <time dateTime={featured.date}>{formatDate(featured.date)}</time>
                      <span>{featured.readingTime}</span>
                      {featured.tags.map((tag) => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-warm-500 dark:text-dark-muted">
                      {featured.excerpt}
                    </p>
                  </div>
                </div>
              </section>
            )}

            {/* All posts with filtering */}
            <section className="mt-10">
              <h2
                className={cn(
                  "mb-4 text-xs font-bold uppercase tracking-widest",
                  "text-warm-400 dark:text-dark-muted"
                )}
              >
                All Posts
              </h2>
              <BlogContent posts={posts} tags={allTags} />
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
