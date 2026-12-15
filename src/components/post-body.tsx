import type { Block } from "@/content/types";

function PostBlock({ block }: { block: Block }) {
  switch (block.type) {
    case "heading":
      return (
        <h2 className="mt-6 font-display text-2xl leading-tight text-balance">
          {block.text}
        </h2>
      );
    case "pullQuote":
      return (
        <p
          aria-hidden="true"
          className="my-4 font-display text-3xl leading-tight text-balance text-accent"
        >
          {block.text}
        </p>
      );
    case "list":
      return (
        <ul className="list-disc space-y-2 pl-6 marker:text-accent">
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      );
    case "paragraph":
      return <p>{block.text}</p>;
  }
}

export function PostBody({ blocks }: { blocks: Block[] }) {
  return (
    <div className="flex max-w-[65ch] flex-col gap-5 font-serif text-lg leading-relaxed sm:text-xl sm:leading-relaxed">
      {blocks.map((block, index) => (
        <PostBlock key={index} block={block} />
      ))}
    </div>
  );
}
