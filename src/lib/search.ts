import { topics, type Post } from "@/content/types";

/** Ignores case, accents and punctuation, so "dont" finds "don’t". */
export function normalize(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[\p{M}'’]/gu, "")
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();
}

/** Everything a reader can search for in a post, ready to compare. */
export function getSearchText(post: Post): string {
  const body = post.body.flatMap((block) => {
    if (block.type === "pullQuote") return []; // Already in the body text.
    return block.type === "list" ? block.items : block.text;
  });
  return normalize(
    [post.title, post.excerpt, topics[post.topic].name, post.author, ...body].join(" "),
  );
}

/** True if every word of the query appears at the start of a word in the text. */
export function matches(searchText: string, query: string): boolean {
  const text = ` ${searchText}`;
  return normalize(query)
    .split(" ")
    .every((word) => text.includes(` ${word}`));
}
