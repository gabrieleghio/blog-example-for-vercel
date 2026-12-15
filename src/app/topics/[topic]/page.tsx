import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PostList } from "@/components/post-list";
import { TopicNav } from "@/components/topic-nav";
import { topics, type Topic } from "@/content/types";
import { getPostsByTopic } from "@/lib/posts";

function assertTopic(value: string): asserts value is Topic {
  if (!Object.hasOwn(topics, value)) notFound();
}

// The whole page depends on the topic, so there is no shared shell to show first.
// Keeping params outside Suspense puts the full content in the static HTML, and
// links use prefetch={true} so that navigation is still immediate.
export const instant = false;

export function generateStaticParams() {
  return Object.keys(topics).map((topic) => ({ topic }));
}

export async function generateMetadata({
  params,
}: PageProps<"/topics/[topic]">): Promise<Metadata> {
  const { topic } = await params;
  assertTopic(topic);

  return {
    title: topics[topic].name,
    description: topics[topic].description,
    alternates: { canonical: `/topics/${topic}` },
  };
}

export default async function TopicPage({
  params,
}: PageProps<"/topics/[topic]">) {
  const { topic } = await params;
  assertTopic(topic);

  return (
    <>
      <h1 className="font-display text-4xl leading-tight sm:text-5xl">
        {topics[topic].name}
      </h1>
      <p className="mt-3 mb-8 text-lg text-muted">
        {topics[topic].description}
      </p>
      <div className="mb-8">
        <TopicNav current={topic} />
      </div>
      <PostList posts={getPostsByTopic(topic)} />
    </>
  );
}
