"use client";

import Image from "next/image";
import Link from "next/link";
import { ClockIcon, ChatCircleTextIcon, ChartLineUpIcon, UsersThreeIcon } from "@phosphor-icons/react";
import { Nav } from "@/components/lab/NyForside";
import { OevDemo } from "@/components/lab/OevDemo";
import { LoesningVideo } from "@/components/lab/LoesningVideo";
import { Cases, Price, Faq } from "@/components/lab/Forside2";
import { HeroStories } from "@/components/lab/HeroStories";
import { KontaktSide } from "@/components/forms/KontaktSide";

// Version 1 · Produktet først (Marco 2026-11-26: "Du skal bygge noget"). The page opens with the øvemiljø itself: the
// visitor tries a real task in the first screen, and the rest of the page explains what they just did. Same brown,
// cream, orange and Miwa; the sections below the fold are today's, in a new order. Preview only.
const ink = "#201613";
const muted = "#6b625d";
const wrap = "w-full px-5 sm:px-[3.5vw]";
const head = "font-[family-name:var(--font-geist)] !font-semibold tracking-[-0.035em]";

const steps = [
  { icon: ClockIcon, t: "Lær på ti minutter", d: "En kort lektion på dansk, i det værktøj I bruger: ChatGPT, Copilot eller Claude." },
  { icon: ChatCircleTextIcon, t: "Øv på en rigtig opgave", d: "Mails, referater og tilbud fra jeres egen hverdag. Du skriver prompten selv." },
  { icon: ChartLineUpIcon, t: "Få score og feedback", d: "Med det samme, som du lige så: hvad virkede, og hvad du kan gøre bedre." },
  { icon: UsersThreeIcon, t: "Lederen ser holdet", d: "Fremskridt for hele holdet, og et kursusbevis til hver, når de er færdige." },
];

export function ProduktForst() {
  return (
    <div data-page className="bg-white">
      {/* Hero: the product is the first thing on the page. */}
      <section data-hero className="relative isolate text-white">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
          <Image src="/img/hero-erhverv-2.jpg" alt="" fill priority sizes="100vw" className="scale-[1.1] object-cover object-[50%_40%] blur-[40px]" />
          <div className="absolute inset-0" style={{ background: "rgba(32,22,19,0.93)" }} />
        </div>
        <Nav cta="Tilmeld jer" />
        <div className={`${wrap} grid items-center gap-12 pb-20 pt-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-[5vw] lg:pb-28 lg:pt-14`}>
          <div>
            <h1 className={`${head} text-balance text-[clamp(2.5rem,1.6rem+3.2vw,4.5rem)] leading-[1.02] text-white`}>Prøv det, holdet skal lære.</h1>
            <p className="mt-6 max-w-[30rem] text-[1.125rem] leading-[1.55]" style={{ color: "rgba(255,236,222,0.78)" }}>Det her er en rigtig opgave fra øvemiljøet. Skriv en prompt, og se din score. Sådan slutter hver lektion i Mindforward.</p>
            <ul className="mt-8 grid gap-3 text-[1rem]" style={{ color: "rgba(255,236,222,0.86)" }}>
              <li>10 minutter om dagen, på dansk</li>
              <li>ChatGPT, Copilot og Claude på lige fod</li>
              <li>69 kr. pr. bruger pr. måned, ingen binding</li>
            </ul>
            <Link href="/priser" className="nf-focus mt-8 inline-flex text-[1rem] font-semibold text-white underline decoration-white/40 underline-offset-[6px] transition hover:decoration-white">Se priser</Link>
          </div>
          <div className="text-left [&_*]:text-left">
            <OevDemo kompakt />
          </div>
        </div>
      </section>

      {/* What the visitor just did, as one lesson's four steps. Open on the background, no cards. */}
      <section className="py-24 sm:py-28" style={{ background: "#f6f1ea" }}>
        <div className={wrap}>
          <h2 className={`${head} max-w-[18ch] text-balance text-[clamp(2.25rem,1.5rem+2.2vw,3.25rem)] leading-[1.08]`} style={{ color: ink }}>Det, du lige prøvede, er hver lektion</h2>
          <ol className="mt-14 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map(({ icon: I, t, d }) => (
              <li key={t}>
                <I size={28} weight="bold" aria-hidden style={{ color: ink }} />
                <p className="mt-5 text-[1.25rem] font-semibold tracking-[-0.01em]" style={{ color: ink }}>{t}</p>
                <p className="mt-2 max-w-[22rem] text-[1rem] leading-[1.6]" style={{ color: muted }}>{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <LoesningVideo skarp />
      <Cases />

      {/* The AI-avatar examples stay on the page (user tests), framed as examples, not as customers. */}
      <section className="py-24 text-white" style={{ background: "#201613" }}>
        <div className={`${wrap} grid items-center gap-12 lg:grid-cols-2`}>
          <div>
            <h2 className={`${head} max-w-[16ch] text-balance text-[clamp(2.25rem,1.5rem+2.2vw,3.25rem)] leading-[1.08] text-white`}>Sådan kan det lyde på holdet</h2>
            <p className="mt-5 max-w-[30rem] text-[1.0625rem] leading-[1.6]" style={{ color: "rgba(255,236,222,0.78)" }}>Korte eksempler på, hvordan en medarbejder oplever de første lektioner.</p>
          </div>
          <div className="mx-auto w-full max-w-[420px]"><HeroStories /></div>
        </div>
      </section>

      <Price tilbud />
      <Faq />
      <KontaktSide heading="h2" id="kontakt" stjerne glad />
    </div>
  );
}
