import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ContourArt } from "@/components/contour-art";
import { PostBody } from "@/components/post-body";
import { PostList } from "@/components/post-list";
import { PostMeta } from "@/components/post-meta";
import { getPost, getPosts, getRelatedPosts } from "@/lib/posts";

// The whole page depends on the slug, so there is no shared shell to show first.
// Keeping params outside Suspense puts the full content in the static HTML, and
// links use prefetch={true} so that navigation is still immediate.
export const instant = false;

export function generateStaticParams() {
  return getPosts().map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  return {
    title: post.title,
    description: post.excerpt,
    authors: [{ name: post.author }],
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt,
      publishedTime: post.date,
      authors: [post.author],
    },
  };
}

export default async function PostPage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  return (
    <>
      <article>
        <header className="mb-8 flex max-w-3xl flex-col gap-4">
          <h1 className="font-display text-4xl leading-[1.08] text-balance sm:text-6xl">
            {post.title}
          </h1>
          <p className="text-xl text-pretty">{post.excerpt}</p>
          <div className="flex flex-col gap-1">
            <p className="text-sm">By {post.author}</p>
            <PostMeta post={post} />
          </div>
        </header>
        <div className="mb-10 aspect-[16/9] overflow-hidden rounded-sm sm:aspect-[5/2]">
          <ContourArt seed={post.slug} topic={post.topic} />
        </div>
        <div className="md:pl-32">
          <PostBody blocks={post.body} />
        </div>
      </article>

      <section aria-labelledby="related" className="mt-16">
        <h2 id="related" className="mb-5 font-display text-xl">
          Read next
        </h2>
        <PostList posts={getRelatedPosts(post)} headingLevel="h3" />
      </section>
    </>
  );
}
