import type { Metadata } from "next";
import { Archivo, Source_Serif_4 } from "next/font/google";
import Link from "next/link";
import { site } from "@/lib/site";
import "./globals.css";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  axes: ["wdth"],
});

const sourceSerif = Source_Serif_4({
  variable: "--font-source-serif",
  subsets: ["latin"],
});

// Fail the build if any page would need to render on request.
export const ensureStatic = "navigation";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.name, template: `%s | ${site.name}` },
  description: site.description,
  openGraph: { siteName: site.name, type: "website" },
  twitter: { card: "summary_large_image" },
};

const navLink =
  "inline-flex min-h-11 items-center decoration-accent decoration-2 underline-offset-4 hover:underline";

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${archivo.variable} ${sourceSerif.variable} antialiased`}
    >
      <body className="mx-auto flex min-h-dvh max-w-5xl flex-col px-5 font-sans sm:px-8">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:z-10 focus:bg-paper focus:p-2"
        >
          Skip to content
        </a>
        <header className="flex items-center justify-between gap-6 py-5">
          <Link href="/" className="font-display text-2xl">
            {site.name}
          </Link>
          <nav aria-label="Main" className="flex gap-6">
            <Link href="/blog" className={navLink}>
              Posts
            </Link>
            <Link href="/about" className={navLink}>
              About
            </Link>
          </nav>
        </header>
        <main id="main" className="flex-1 py-8 sm:py-12">
          {children}
        </main>
        <footer className="mt-12 flex flex-wrap items-center justify-between gap-x-6 border-t border-line py-5 text-sm text-muted">
          <p>{site.name} is a sample blog. The stories are made up.</p>
          <a href="/feed.xml" className={navLink}>
            RSS feed
          </a>
        </footer>
      </body>
    </html>
  );
}
