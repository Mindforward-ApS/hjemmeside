import type { Metadata } from "next";
import Image from "next/image";
import { Bebas_Neue } from "next/font/google";
import { notFound } from "next/navigation";
import { getPost, posts } from "@/lib/blog";
import { renderMarkdown } from "@/lib/markdown";
import { Artikel } from "./Artikel";

// A blog post in the template's frame. The body is rendered with the site's own markdown renderer.
const bebas = Bebas_Neue({ subsets: ["latin", "latin-ext"], weight: "400", variable: "--font-bebas", display: "swap" });
const PLACEHOLDER = "__ingen-artikler__";

// Preview pages: a blocking route is fine here (no instant-navigation check).
export const instant = false;

export function generateStaticParams() {
  return posts.length > 0 ? posts.map((p) => ({ slug: p.slug })) : [{ slug: PLACEHOLDER }];
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  return { title: getPost(slug)?.title ?? "Artikel", robots: { index: false } };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  const dato = new Date(post.date).toLocaleDateString("da-DK", { day: "numeric", month: "long", year: "numeric" });
  return (
    <div className={bebas.variable}>
      <Artikel titel={post.title} dato={dato} forfatter={post.author} uddrag={post.excerpt}
        billede={post.image ? <Image src={post.image} alt="" fill sizes="(min-width: 1024px) 60vw, 100vw" className="object-cover" priority /> : null}>
        {renderMarkdown(post.content)}
      </Artikel>
    </div>
  );
}
