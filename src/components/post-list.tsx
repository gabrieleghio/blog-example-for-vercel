import Link from "next/link";
import type { Post } from "@/content/types";
import { getSearchText } from "@/lib/search";
import { ContourArt } from "./contour-art";
import { PostMeta } from "./post-meta";
import { PostSearch } from "./post-search";

type HeadingLevel = "h2" | "h3";

const listClassName = "divide-y divide-line border-y border-line";

function PostListItem({
  post,
  headingLevel: Heading = "h2",
}: {
  post: Post;
  headingLevel?: HeadingLevel;
}) {
  return (
    <li className="group relative grid gap-4 py-6 sm:grid-cols-[12rem_1fr] sm:gap-8">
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
  );
}

export function PostList({
  posts,
  headingLevel,
}: {
  posts: Post[];
  headingLevel?: HeadingLevel;
}) {
  return (
    <ul className={listClassName}>
      {posts.map((post) => (
        <PostListItem key={post.slug} post={post} headingLevel={headingLevel} />
      ))}
    </ul>
  );
}

/** A post list with a search box above it. Filtering happens in the browser. */
export function SearchablePostList({ posts }: { posts: Post[] }) {
  return (
    <PostSearch
      listClassName={listClassName}
      entries={posts.map((post) => ({
        searchText: getSearchText(post),
        item: <PostListItem key={post.slug} post={post} />,
      }))}
    />
  );
}
