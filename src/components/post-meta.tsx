import { topics, type Post } from "@/content/types";
import { formatDate, getReadingMinutes } from "@/lib/posts";

export function PostMeta({ post }: { post: Post }) {
  return (
    <p className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted">
      <span>{topics[post.topic].name}</span>
      <time dateTime={post.date}>{formatDate(post.date)}</time>
      <span>{getReadingMinutes(post)} min read</span>
    </p>
  );
}
