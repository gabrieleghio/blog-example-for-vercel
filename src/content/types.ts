export const topics = {
  walking: {
    name: "Walking",
    description: "Routes, weather and what we noticed along the way.",
  },
  mapmaking: {
    name: "Mapmaking",
    description: "Drawing places by hand, and deciding what to leave out.",
  },
  "field-kit": {
    name: "Field kit",
    description: "The few things worth carrying, and how we use them.",
  },
} as const;

export type Topic = keyof typeof topics;

export type Block =
  | { type: "paragraph"; text: string }
  | { type: "heading"; text: string }
  /** Repeats a line from the post in large type. Hidden from screen readers. */
  | { type: "pullQuote"; text: string }
  | { type: "list"; items: string[] };

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  topic: Topic;
  author: string;
  /** ISO date, YYYY-MM-DD */
  date: string;
  body: Block[];
};
