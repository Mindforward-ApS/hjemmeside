import type { Metadata } from "next";
import { Bebas_Neue } from "next/font/google";
import { posts } from "@/lib/blog";
import { BlogListe } from "./BlogListe";

// The template's blog: the real posts from content/blog, in the template's frame.
const bebas = Bebas_Neue({ subsets: ["latin", "latin-ext"], weight: "400", variable: "--font-bebas", display: "swap" });

export const metadata: Metadata = { title: "Blog", robots: { index: false } };

export default function Page() {
  const liste = posts.map((p) => ({ slug: p.slug, title: p.title, excerpt: p.excerpt, date: p.date, image: p.image ?? null, category: p.category ?? null }));
  return (
    <div className={bebas.variable}>
      <BlogListe posts={liste} />
    </div>
  );
}
