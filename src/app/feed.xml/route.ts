import RSS from "rss";
import { getAllPosts } from "@/lib/posts";

export async function GET() {
  const posts = getAllPosts();

  const feed = new RSS({
    title: "Geoff Warner — Writing Through Meaninglessness",
    description:
      "Exploring nihilism, meaning, and how to live fully in the face of meaninglessness.",
    site_url: "https://geoffwarner.com",
    feed_url: "https://geoffwarner.com/feed.xml",
    language: "en",
    pubDate: posts[0]?.date ? new Date(posts[0].date) : new Date(),
  });

  posts.forEach((post) => {
    feed.item({
      title: post.title,
      description: post.excerpt,
      url: `https://geoffwarner.com/blog/${post.slug}`,
      date: new Date(post.date),
      categories: post.tags,
    });
  });

  return new Response(feed.xml({ indent: true }), {
    headers: {
      "Content-Type": "application/xml",
    },
  });
}
