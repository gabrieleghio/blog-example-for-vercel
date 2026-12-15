import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About",
  description: "Who writes Contour, and why.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <h1 className="mb-8 max-w-3xl font-display text-4xl leading-[1.08] text-balance sm:text-6xl">
        Two people, many wrong turns
      </h1>
      <div className="flex max-w-[65ch] flex-col gap-5 font-serif text-lg leading-relaxed sm:text-xl sm:leading-relaxed">
        <p>
          Contour is written by Marta Lind, who walks, and Tomas Reyer, who
          draws maps of where Marta has been. It started as a shared notebook
          and became a blog when the notebook got too full.
        </p>
        <p>
          We write about ordinary places close to home: how to look at them, how
          to draw them, and what to carry while you do it.
        </p>
        <p>
          Marta and Tomas are invented, and so are their stories. This site is a
          sample that shows how a blog can be built with Next.js.
        </p>
        <p>
          <Link
            href="/blog"
            className="text-accent underline underline-offset-4"
          >
            Browse all posts
          </Link>
        </p>
      </div>
    </>
  );
}
