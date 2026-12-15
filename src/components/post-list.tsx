import Link from "next/link";
import type { Post } from "@/content/types";
import { ContourArt } from "./contour-art";
import { PostMeta } from "./post-meta";

export function PostList({
  posts,
  headingLevel: Heading = "h2",
}: {
  posts: Post[];
  headingLevel?: "h2" | "h3";
}) {
  return (
    <ul className="divide-y divide-line border-y border-line">
      {posts.map((post) => (
        <li
          key={post.slug}
          className="group relative grid gap-4 py-6 sm:grid-cols-[12rem_1fr] sm:gap-8"
        >
          <div className="aspect-[16/9] overflow-hidden rounded-sm sm:aspect-[4/3]">
            <ContourArt seed={post.slug} topic={post.topic} />
          </div>
          <div className="flex flex-col justify-center gap-2">
            <Heading className="font-display text-2xl leading-tight text-balance">
              <Link
                href={`/blog/${post.slug}`}
                prefetch={true}
                className="decoration-accent decoration-2 underline-offset-4 group-hover:underline after:absolute after:inset-0"
              >
                {post.title}
              </Link>
            </Heading>
            <p className="max-w-prose">{post.excerpt}</p>
            <PostMeta post={post} />
          </div>
        </li>
      ))}
    </ul>
  );
}
