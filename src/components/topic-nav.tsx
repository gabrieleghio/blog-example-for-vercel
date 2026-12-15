import Link from "next/link";
import { topics, type Topic } from "@/content/types";

const base = "inline-flex min-h-11 items-center rounded-full border px-4 text-sm";
const idle = "border-line hover:border-ink";
const active = "border-ink bg-ink text-paper";

export function TopicNav({ current }: { current?: Topic }) {
  return (
    <nav aria-label="Topics">
      <ul className="flex flex-wrap gap-2">
        <li>
          <Link
            href="/blog"
            aria-current={current ? undefined : "page"}
            className={`${base} ${current ? idle : active}`}
          >
            All posts
          </Link>
        </li>
        {(Object.keys(topics) as Topic[]).map((topic) => (
          <li key={topic}>
            <Link
              href={`/topics/${topic}`}
              prefetch={true}
              aria-current={topic === current ? "page" : undefined}
              className={`${base} ${topic === current ? active : idle}`}
            >
              {topics[topic].name}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
