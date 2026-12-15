# Contour: a sample blog for Vercel

A small blog with six made-up posts, built with Next.js 16 (App Router), React 19, TypeScript and Tailwind CSS 4. Every page is prerendered at build time, and you don't need to set any environment variables or connect any services.

## Run it locally

You need Node.js 20.9 or later.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

| Command         | What it does                         |
| --------------- | ------------------------------------ |
| `npm run dev`   | Starts the development server        |
| `npm run build` | Type-checks and builds for production |
| `npm start`     | Serves the production build          |
| `npm run lint`  | Runs ESLint                          |

## Deploy to Vercel

1. Push this repository to GitHub.
2. Go to https://vercel.com/new and import the repository.
3. Keep the detected Next.js settings and select **Deploy**.

Links in the sitemap, RSS feed and social tags use your production domain, which Vercel provides during the build as `VERCEL_PROJECT_PRODUCTION_URL`. If those links point to `localhost`, turn on "Automatically expose System Environment Variables" in the project's environment variable settings and redeploy.

## Add or edit posts

Posts are in `src/content/posts.ts`. Add an object to the array and the post appears on the posts page, its topic page, the sitemap and the feed. The home page shows the five newest. Each cover drawing and social image is generated from the slug.

Topics are in `src/content/types.ts`. A new topic also needs cover colours in `src/lib/contours.ts`.

The site name and description are in `src/lib/site.ts`.

## Pages

| Path              | Page                    |
| ----------------- | ----------------------- |
| `/`               | Latest and recent posts |
| `/blog`           | All posts, with search  |
| `/blog/[slug]`    | A single post           |
| `/topics/[topic]` | Posts in one topic      |
| `/about`          | About the blog          |
| `/feed.xml`       | RSS feed                |
| `/sitemap.xml`    | Sitemap                 |

## Search

The search box on `/blog` filters posts in the browser by title, excerpt, topic, author and body text. Each post's text is sent with the page, which suits a small blog. With hundreds of long posts, use a search service or leave the body out in `src/lib/search.ts`.

## Use real content

Pages read posts through the functions in `src/lib/posts.ts`. To switch to a CMS or database, make those functions async, cache them with `"use cache"`, and await them in the pages.

The root layout sets `ensureStatic = "navigation"`, which makes the build fail if a page would have to render on request. Remove it if you want pages that do.
