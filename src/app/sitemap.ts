import type { MetadataRoute } from "next";
import { topics } from "@/content/types";
import { getPosts } from "@/lib/posts";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...["", "/blog", "/about"].map((path) => ({ url: `${site.url}${path}` })),
    ...Object.keys(topics).map((topic) => ({
      url: `${site.url}/topics/${topic}`,
    })),
    ...getPosts().map((post) => ({
      url: `${site.url}/blog/${post.slug}`,
      lastModified: post.date,
    })),
  ];
}
