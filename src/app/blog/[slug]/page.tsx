import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { getAllPosts, getPostBySlug, getAdjacentPosts } from "@/lib/posts";
import { cn, formatDate } from "@/lib/utils";
import { ShareLinks } from "@/components/share-links";
import { PostNavigation } from "@/components/post-navigation";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const posts = getAllPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};

  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      publishedTime: post.date,
      tags: post.tags,
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
    },
  };
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const { prev, next } = getAdjacentPosts(slug);

  return (
    <article className="animate-fade-in">
      <div className="mx-auto max-w-2xl px-6 py-16 md:py-24">
        {/* Post header */}
        <header>
          <h1
            className={cn(
              "font-serif text-3xl font-semibold leading-tight tracking-tight md:text-4xl",
              "text-warm-900 dark:text-dark-text"
            )}
          >
            {post.title}
          </h1>
          <div
            className={cn(
              "mt-4 flex items-center gap-2 text-sm",
              "text-warm-400 dark:text-dark-muted"
            )}
          >
            <time dateTime={post.date}>{formatDate(post.date)}</time>
            <span aria-hidden="true">&middot;</span>
            <span>{post.readingTime}</span>
          </div>
          {post.tags.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <Link
                  key={tag}
                  href={`/blog?tag=${encodeURIComponent(tag)}`}
                  className={cn(
                    "inline-block rounded-full px-2.5 py-0.5 text-xs font-medium transition-colors",
                    "bg-sage/10 text-sage hover:bg-sage/20",
                    "dark:bg-sage/20 dark:text-sage dark:hover:bg-sage/30"
                  )}
                >
                  {tag}
                </Link>
              ))}
            </div>
          )}
        </header>

        {/* Separator */}
        <div className="my-10 h-px bg-warm-200 dark:bg-dark-border" />

        {/* Post content */}
        <div className="prose">
          <MDXRemote source={post.content} />
        </div>

        {/* Separator */}
        <div className="my-10 h-px bg-warm-200 dark:bg-dark-border" />

        {/* Share links */}
        <div className="flex justify-end">
          <ShareLinks title={post.title} slug={post.slug} />
        </div>

        {/* Post navigation */}
        <div className="mt-12">
          <PostNavigation
            prev={prev ? { slug: prev.slug, title: prev.title } : null}
            next={next ? { slug: next.slug, title: next.title } : null}
          />
        </div>
      </div>
    </article>
  );
}
