import type { Metadata } from "next";
import { SearchablePostList } from "@/components/post-list";
import { TopicNav } from "@/components/topic-nav";
import { getPosts } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Posts",
  description: "Every post, newest first.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  return (
    <>
      <h1 className="font-display text-4xl leading-tight sm:text-5xl">Posts</h1>
      <p className="mt-3 mb-8 text-lg text-muted">Every post, newest first.</p>
      <div className="mb-6">
        <TopicNav />
      </div>
      <SearchablePostList posts={getPosts()} />
    </>
  );
}
