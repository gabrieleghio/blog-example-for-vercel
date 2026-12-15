"use client";

import { useId, useRef, useState, type ReactNode } from "react";
import { matches, normalize } from "@/lib/search";

export type SearchEntry = {
  searchText: string;
  /** The post's list item, rendered on the server. Must have a key. */
  item: ReactNode;
};

export function PostSearch({
  entries,
  listClassName,
}: {
  entries: SearchEntry[];
  listClassName: string;
}) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const inputId = useId();

  const isSearching = normalize(query) !== "";
  const results = isSearching
    ? entries.filter(({ searchText }) => matches(searchText, query))
    : entries;

  let status = "";
  if (isSearching) {
    if (results.length === 0) status = `No posts match “${query.trim()}”.`;
    else if (results.length === 1) status = "1 post found";
    else status = `${results.length} posts found`;
  }

  return (
    <>
      <search className="mb-6 block">
        <label htmlFor={inputId} className="mb-2 block text-sm">
          Search posts
        </label>
        <input
          ref={inputRef}
          id={inputId}
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          autoComplete="off"
          className="min-h-11 w-full max-w-md rounded-sm border border-muted bg-transparent px-3 text-base"
        />
        <p role="status" className="mt-2 min-h-5 text-sm text-muted">
          {status}
        </p>
      </search>
      {results.length > 0 ? (
        <ul className={listClassName}>{results.map(({ item }) => item)}</ul>
      ) : (
        <button
          type="button"
          onClick={() => {
            setQuery("");
            inputRef.current?.focus();
          }}
          className="inline-flex min-h-11 cursor-pointer items-center rounded-full bg-ink px-5 text-paper hover:bg-accent"
        >
          Show all posts
        </button>
      )}
    </>
  );
}
