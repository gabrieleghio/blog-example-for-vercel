import { ImageResponse } from "next/og";
import { notFound } from "next/navigation";
import { ContourArt } from "@/components/contour-art";
import { getPost, getPosts } from "@/lib/posts";
import { site } from "@/lib/site";

export const alt = "Post title beside an illustrated contour map";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return getPosts().map(({ slug }) => ({ slug }));
}

export default async function OpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          width: "100%",
          height: "100%",
          background: "#f5f8f6",
          color: "#14282a",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            width: 640,
            padding: 64,
          }}
        >
          <div style={{ display: "flex", fontSize: 72, lineHeight: 1.1 }}>
            {post.title}
          </div>
          <div style={{ display: "flex", fontSize: 32 }}>{site.name}</div>
        </div>
        {/* The image renderer stretches SVGs, so keep 16:9 and crop the sides. */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            width: 560,
            height: 630,
            overflow: "hidden",
          }}
        >
          <div style={{ display: "flex", flexShrink: 0, width: 1120 }}>
            <ContourArt
              seed={post.slug}
              topic={post.topic}
              width={1120}
              height={630}
            />
          </div>
        </div>
      </div>
    ),
    size,
  );
}
