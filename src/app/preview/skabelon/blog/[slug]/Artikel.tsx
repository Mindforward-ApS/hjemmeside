"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { Footer, Header, Ramme, SlutCta, display, focus, wrap } from "../../Skabelon";
import { Icon } from "@/components/ui/Icon";

const base = "/preview/skabelon";

export function Artikel({ titel, dato, forfatter, uddrag, billede, children }: { titel: string; dato: string; forfatter: string; uddrag: string; billede: ReactNode; children: ReactNode }) {
  return (
    <Ramme>
      <Header base={base} />
      <article>
        <header data-dark className="bg-[#201613] text-white">
          <div className={`${wrap} flex max-w-none flex-col gap-6 pb-16 pt-14 lg:pb-20 lg:pt-20`}>
            <Link href={`${base}/blog`} className={`${focus} inline-flex items-center gap-1.5 self-start rounded text-sm font-semibold text-white/70 hover:text-white`}><Icon name="arrowLeft" size={16} />Alle artikler</Link>
            <h1 className={`${display} max-w-[22ch] text-[clamp(2.25rem,1.5rem+3vw,3.75rem)] !font-bold !leading-[1.05] !tracking-[-0.01em] text-balance`}>{titel}</h1>
            <p className="max-w-[60ch] text-lg text-white/75">{uddrag}</p>
            <p className="text-sm text-white/55">{dato} · {forfatter}</p>
          </div>
        </header>
        {billede && <div className={`${wrap} -mb-4 pt-10`}><div className="relative mx-auto aspect-[16/8] max-w-[960px] overflow-hidden rounded-[28px] bg-[#efe7e1]">{billede}</div></div>}
        <div className={`${wrap} py-16 lg:py-20`}>
          <div className="sk-artikel mx-auto max-w-[68ch] text-[1.0625rem] leading-relaxed text-[#2c1f1b]">{children}</div>
        </div>
        <style>{`.sk-artikel h2 { font-size: 1.75rem; font-weight: 700; line-height: 1.2; margin: 2.2em 0 .6em; color: #201613; } .sk-artikel h3 { font-size: 1.3rem; font-weight: 700; margin: 1.8em 0 .5em; } .sk-artikel p { margin: 0 0 1.1em; } .sk-artikel ul, .sk-artikel ol { margin: 0 0 1.2em; padding-left: 1.3em; } .sk-artikel ul { list-style: disc; } .sk-artikel ol { list-style: decimal; } .sk-artikel li { margin: .35em 0; } .sk-artikel a { text-decoration: underline; text-underline-offset: 4px; } .sk-artikel img { border-radius: 20px; }`}</style>
      </article>
      <SlutCta base={base} />
      <Footer base={base} />
    </Ramme>
  );
}
