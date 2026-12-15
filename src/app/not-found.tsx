import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <>
      <h1 className="font-display text-4xl leading-tight sm:text-6xl">
        This page isn’t on the map
      </h1>
      <p className="mt-4 mb-8 max-w-prose text-lg">
        The address may be mistyped, or the post may have been removed.
      </p>
      <Link
        href="/blog"
        className="inline-flex min-h-11 items-center rounded-full bg-ink px-5 text-paper hover:bg-accent"
      >
        See all posts
      </Link>
    </>
  );
}
