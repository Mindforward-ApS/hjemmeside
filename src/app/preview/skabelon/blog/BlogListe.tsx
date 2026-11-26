"use client";

import Image from "next/image";
import Link from "next/link";
import { Footer, Header, Ramme, Section, SlutCta, focus } from "../Skabelon";
import { SideTop } from "../Underside";

const base = "/preview/skabelon";
type Post = { slug: string; title: string; excerpt: string; date: string; image: string | null; category: string | null };
const dato = (d: string) => new Date(d).toLocaleDateString("da-DK", { day: "numeric", month: "long", year: "numeric" });

export function BlogListe({ posts }: { posts: Post[] }) {
  return (
    <Ramme>
      <Header base={base} />
      <SideTop eyebrow="Blog" overskrift={"Nyt om AI\npå arbejdet"} intro="Gode eksempler, nye værktøjer og konkrete råd, I kan bruge i hverdagen." />
      <Section id="artikler" n={1} navn="Artikler" utenNr>
        {posts.length === 0 ? <p className="text-[#5a4a44]">Der er ingen artikler endnu.</p> : (
          <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((p) => (
              <li key={p.slug}>
                <Link href={`${base}/blog/${p.slug}`} className={`${focus} group flex h-full flex-col gap-4 rounded-[28px] bg-[#f7f2ee] p-4`}>
                  <div className="relative aspect-[16/10] overflow-hidden rounded-[20px] bg-[#efe7e1]">
                    {p.image && <Image src={p.image} alt="" fill sizes="(min-width: 1024px) 33vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.03]" />}
                  </div>
                  <div className="flex flex-col gap-2 px-2 pb-3">
                    <span className="text-sm text-[#5a4a44]">{dato(p.date)}</span>
                    <h2 className="text-xl font-semibold group-hover:underline group-hover:underline-offset-4">{p.title}</h2>
                    <p className="text-[#5a4a44]">{p.excerpt}</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </Section>
      <SlutCta base={base} />
      <Footer base={base} />
    </Ramme>
  );
}
