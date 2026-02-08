import type { Metadata } from "next";
import Link from "next/link";
import { getAllPosts, getFeaturedPost } from "@/lib/posts";
import { formatDate, cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Geoff Warner — Writing Through Meaninglessness",
  description:
    "Exploring nihilism, meaning, and how to live fully in the face of meaninglessness. A personal blog by Geoff Warner.",
};

export default function HomePage() {
  const featuredPost = getFeaturedPost();
  const allPosts = getAllPosts();
  const recentPosts = allPosts.slice(0, 4);

  return (
    <div className="animate-fade-in">
      <div className="mx-auto max-w-5xl px-6 py-12 md:py-16">
        {/* Intro Section */}
        <section className="max-w-3xl">
          <p className={cn("text-base leading-relaxed", "text-warm-700 dark:text-dark-text")}>
            My name is{" "}
            <span className="font-serif font-bold text-warm-900 dark:text-dark-text">
              GEOFF WARNER
            </span>{" "}
            and I&apos;m an operations manager for a shopping complex who spends his
            time investigating life&apos;s big questions. This site is where I share
            my writing about nihilism, meaning, and how to live fully in the face of
            meaninglessness. I try to write like a thoughtful friend sharing ideas over
            coffee, not an academic giving a lecture.{" "}
            <Link href="/about" className="text-accent underline underline-offset-2 hover:text-accent-hover">
              Read more about me
            </Link>
            .
          </p>
        </section>

        {/* Divider */}
        <hr className="my-10 border-warm-200 dark:border-dark-border" />

        {/* Featured Post */}
        {featuredPost && (
          <section className="mb-12">
            <h2
              className={cn(
                "mb-6 text-xs font-bold uppercase tracking-widest",
                "text-warm-400 dark:text-dark-muted"
              )}
            >
              Featured Post
            </h2>
            <div
              className={cn(
                "overflow-hidden rounded-lg border",
                "border-warm-200 bg-warm-50",
                "dark:border-dark-border dark:bg-dark-surface"
              )}
            >
              {/* Image placeholder */}
              <div
                className={cn(
                  "flex h-48 items-center justify-center",
                  "bg-gradient-to-br from-warm-200 via-warm-100 to-cream-dark",
                  "dark:from-dark-surface dark:via-warm-900 dark:to-dark-bg"
                )}
              >
                <span className="font-serif text-lg italic text-warm-400 dark:text-dark-muted">
                  &ldquo;{featuredPost.title}&rdquo;
                </span>
              </div>
              <div className="p-6">
                <Link href={`/blog/${featuredPost.slug}`} className="group block">
                  <h3
                    className={cn(
                      "font-serif text-xl font-bold leading-snug md:text-2xl",
                      "text-warm-900 transition-colors group-hover:text-accent",
                      "dark:text-dark-text dark:group-hover:text-accent"
                    )}
                  >
                    {featuredPost.title}
                  </h3>
                </Link>
                <div className="mt-2 flex items-center gap-3 text-xs text-warm-400 dark:text-dark-muted">
                  <time dateTime={featuredPost.date}>{formatDate(featuredPost.date)}</time>
                  <span>{featuredPost.readingTime}</span>
                  {featuredPost.tags.map((tag) => (
                    <span key={tag} className="text-warm-400 dark:text-dark-muted">
                      {tag}
                    </span>
                  ))}
                </div>
                <p className="mt-3 text-sm leading-relaxed text-warm-600 dark:text-dark-muted">
                  {featuredPost.excerpt}
                </p>
              </div>
            </div>
          </section>
        )}

        {/* Latest Content */}
        <section>
          <h2
            className={cn(
              "mb-6 text-xs font-bold uppercase tracking-widest",
              "text-warm-400 dark:text-dark-muted"
            )}
          >
            Latest Content
          </h2>
          <div className="divide-y divide-warm-200 dark:divide-dark-border">
            {recentPosts.map((post) => (
              <article key={post.slug} className="py-5 first:pt-0">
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
          <div className="mt-8">
            <Link
              href="/blog"
              className={cn(
                "text-sm font-semibold uppercase tracking-wider",
                "text-accent transition-colors hover:text-accent-hover"
              )}
            >
              Browse all writing &rarr;
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
