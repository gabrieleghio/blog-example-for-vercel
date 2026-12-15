import type { Metadata } from "next";
import Link from "next/link";
import { ContourArt } from "@/components/contour-art";
import { PostList } from "@/components/post-list";
import { PostMeta } from "@/components/post-meta";
import { getPosts } from "@/lib/posts";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
    types: { "application/rss+xml": "/feed.xml" },
  },
};

export default function HomePage() {
  const [latest, ...others] = getPosts();

  return (
    <>
      <h1 className="mb-10 max-w-3xl font-display text-4xl leading-[1.08] text-balance sm:text-6xl">
        {site.description}
      </h1>

      <article className="group relative mb-16">
        <div className="aspect-[4/3] overflow-hidden rounded-sm sm:aspect-[2/1]">
          <ContourArt seed={latest.slug} topic={latest.topic} />
        </div>
        <div className="mt-5 grid gap-3 sm:grid-cols-2 sm:gap-8">
          <h2 className="font-display text-3xl leading-tight text-balance">
            <Link
              href={`/blog/${latest.slug}`}
              prefetch={true}
              className="decoration-accent decoration-2 underline-offset-4 group-hover:underline after:absolute after:inset-0"
            >
              {latest.title}
            </Link>
          </h2>
          <div className="flex flex-col gap-2">
            <p className="text-lg">{latest.excerpt}</p>
            <PostMeta post={latest} />
          </div>
        </div>
      </article>

      <section aria-labelledby="recent">
        <h2 id="recent" className="mb-5 font-display text-xl">
          Recent posts
        </h2>
        <PostList posts={others.slice(0, 4)} headingLevel="h3" />
        <Link
          href="/blog"
          className="mt-6 inline-flex min-h-11 items-center rounded-full bg-ink px-5 text-paper hover:bg-accent"
        >
          See all posts
        </Link>
      </section>
    </>
  );
}
