import { getPosts } from "@/lib/posts";
import { site } from "@/lib/site";

const entities: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
};

const escapeXml = (text: string) =>
  text.replace(/[&<>]/g, (char) => entities[char]);

export function GET() {
  const items = getPosts().map((post) => {
    const url = `${site.url}/blog/${post.slug}`;
    return `<item>
<title>${escapeXml(post.title)}</title>
<link>${url}</link>
<guid>${url}</guid>
<pubDate>${new Date(post.date).toUTCString()}</pubDate>
<description>${escapeXml(post.excerpt)}</description>
</item>`;
  });

  const feed = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0"><channel>
<title>${escapeXml(site.name)}</title>
<link>${site.url}</link>
<description>${escapeXml(site.description)}</description>
${items.join("\n")}
</channel></rss>`;

  return new Response(feed, {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  });
}
