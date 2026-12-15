import { posts } from "@/content/posts";
import type { Post, Topic } from "@/content/types";

// Every page reads posts through these functions. To use a CMS or database,
// make them async, add "use cache" and await them in the pages.

const newestFirst = [...posts].sort((a, b) => b.date.localeCompare(a.date));

export function getPosts(): Post[] {
  return newestFirst;
}

export function getPost(slug: string): Post | undefined {
  return newestFirst.find((post) => post.slug === slug);
}

export function getPostsByTopic(topic: Topic): Post[] {
  return newestFirst.filter((post) => post.topic === topic);
}

/** Other posts to read next, with the same topic first. */
export function getRelatedPosts(post: Post, count = 2): Post[] {
  const others = newestFirst.filter(({ slug }) => slug !== post.slug);
  return [
    ...others.filter(({ topic }) => topic === post.topic),
    ...others.filter(({ topic }) => topic !== post.topic),
  ].slice(0, count);
}

export function getReadingMinutes(post: Post): number {
  const words = post.body
    .flatMap((block) => (block.type === "list" ? block.items : block.text))
    .join(" ")
    .split(/\s+/).length;
  return Math.max(1, Math.round(words / 200));
}

const dateFormat = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

export function formatDate(date: string): string {
  return dateFormat.format(new Date(date));
}
