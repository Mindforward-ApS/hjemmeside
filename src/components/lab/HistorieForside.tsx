"use client";

import Image from "next/image";
import Link from "next/link";
import { MinusCircleIcon } from "@phosphor-icons/react";
import { Nav } from "@/components/lab/NyForside";
import { GrebBtn } from "@/components/ui/GrebBtn";
import { OevemiljoeSkaerm } from "@/components/lab/Oevelse";
import { Price, Faq } from "@/components/lab/Forside2";
import * as Pilot3 from "@/components/lab/PilotTre";
import { KontaktSide } from "@/components/forms/KontaktSide";
import { appLinks } from "@/lib/app";
import { LazyVideo } from "@/components/lab/LazyVideo";

// Version 2 · Historien (Marco 2026-11-26: "Du skal bygge noget"). The page reads as one team's way from AI "i farten"
// to AI on the whole team, chapter by chapter, with the product shown at each step: the lesson on the phone, the
// øvemiljø, the leader's overview, the certificate. Same brown, cream, orange and Miwa. Preview only.
const ink = "#201613";
const muted = "#6b625d";
const cream = "rgba(255,236,222,0.78)";
const wrap = "w-full px-5 sm:px-[3.5vw]";
const head = "font-[family-name:var(--font-geist)] !font-semibold tracking-[-0.035em]";
const h2 = `${head} text-balance text-[clamp(2.25rem,1.5rem+2.4vw,3.5rem)] leading-[1.06]`;

function Chapter({ step, title, children, media, dark = false, flip = false, bg }: { step: string; title: string; children: React.ReactNode; media: React.ReactNode; dark?: boolean; flip?: boolean; bg?: string }) {
  return (
    <section className={`py-24 sm:py-32 ${dark ? "text-white" : ""}`} style={{ background: bg ?? (dark ? ink : "#fff") }}>
      <div className={`${wrap} grid items-center gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-[5vw]`}>
        <div className={flip ? "lg:order-2" : ""}>
          <h2 className={h2} style={{ color: dark ? "#fff" : ink }} data-step={step}>{title}</h2>
          <div className="mt-6 max-w-[30rem] text-[1.0625rem] leading-[1.65]" style={{ color: dark ? cream : muted }}>{children}</div>
        </div>
        <div className={flip ? "lg:order-1" : ""}>{media}</div>
      </div>
    </section>
  );
}

export function HistorieForside() {
  return (
    <div data-page className="bg-white">
      {/* Opening: a real office, the promise in one line. */}
      <section data-hero className="relative isolate min-h-[min(92svh,900px)] text-white">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
          <Image src="/img/hero-erhverv-2.jpg" alt="" fill priority sizes="100vw" className="object-cover object-[60%_40%]" />
          <div className="absolute inset-0" style={{ background: "linear-gradient(90deg, rgba(32,22,19,0.94) 0%, rgba(32,22,19,0.86) 38%, rgba(32,22,19,0.35) 72%, rgba(32,22,19,0.2) 100%)" }} />
        </div>
        <Nav cta="Tilmeld jer" />
        <div className={`${wrap} flex min-h-[min(80svh,780px)] flex-col justify-center pb-20`}>
          <h1 className={`${head} max-w-[14ch] text-balance text-[clamp(2.75rem,1.6rem+4vw,5.25rem)] leading-[1] text-white`}>Fra AI i farten til AI på hele holdet</h1>
          <p className="mt-6 max-w-[32rem] text-[1.1875rem] leading-[1.55]" style={{ color: cream }}>De fleste har lært sig AI selv, i farten. Mindforward giver hele holdet det samme udgangspunkt, ti minutter om dagen, på dansk.</p>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <GrebBtn href={appLinks.startBusiness} onDark>Tilmeld jer</GrebBtn>
            <Link href="#priser" className="nf-focus text-[1rem] font-semibold text-white underline decoration-white/40 underline-offset-[6px] transition hover:decoration-white">Se priser</Link>
          </div>
        </div>
      </section>

      <Chapter step="I dag" title="Alle bruger AI. Ingen har lært det." bg="#f6f1ea" media={
        <div>
          <p className={`${head} text-[clamp(4rem,2.5rem+5vw,7.5rem)] leading-none tabular-nums`} style={{ color: ink }}>1 ud af 10</p>
          <p className="mt-4 text-[1.125rem]" style={{ color: muted }}>har fået formel AI-træning på jobbet <span className="text-[0.875rem]">(CBS, 2026)</span></p>
          <ul className="mt-10 grid gap-4">
            {["Kundedata ryger ind i gratis værktøjer", "Svar, som ingen tjekker, før de sendes", "Lederen kan ikke se, hvem der kan hvad"].map((t) => (
              <li key={t} className="flex gap-3 text-[1.0625rem]" style={{ color: ink }}><MinusCircleIcon size={20} weight="bold" aria-hidden className="mt-[3px] shrink-0" style={{ color: "#b93a0a" }} />{t}</li>
            ))}
          </ul>
        </div>
      }>
        <p>Hver lærer det på sin egen måde. Nogle bliver gode, de fleste gætter, og ingen ved, hvad de må dele.</p>
      </Chapter>

      <Chapter step="Uge 1" title="Ti minutter om dagen, på telefonen" flip media={
        <div className="mx-auto w-[260px] rounded-[42px] p-[8px] shadow-[0_40px_80px_-30px_rgba(31,22,17,0.55)]" style={{ background: "#0f0d0c" }}>
          <div className="relative overflow-hidden rounded-[34px] bg-white" style={{ aspectRatio: "390 / 844" }}>
            <LazyVideo src="/video/platform-mobil.mp4" poster="/video/platform-mobil-poster.jpg" autoPlay muted loop playsInline aria-label="Platformen på en telefon: oversigt, kurser og kursusbeviser" className="absolute inset-0 h-full w-full object-cover" />
          </div>
        </div>
      }>
        <p>Korte lektioner på dansk i ChatGPT, Copilot eller Claude. Ti minutter i toget er nok, og ingen skal installere noget.</p>
      </Chapter>

      <Chapter step="Øvelsen" title="Holdet øver på jeres egne opgaver" dark media={
        <div className="overflow-hidden rounded-[24px] p-3" style={{ background: "#ece4df" }}>
          <OevemiljoeSkaerm n={999} step={1} className="rounded-[16px]" />
        </div>
      }>
        <p>Hver lektion slutter med en opgave fra jeres hverdag: en mail, et referat, et tilbud. Man skriver prompten selv og får score og feedback med det samme.</p>
      </Chapter>

      <Chapter step="Lederen" title="Du ser, hvem der kommer videre" flip bg="#f6f1ea" media={
        <div className="overflow-hidden rounded-[20px] border bg-white shadow-[0_30px_60px_-30px_rgba(31,22,17,0.35)]" style={{ borderColor: "#e3dfdc" }}>
          <Image src="/img/ui/hold.webp" alt="Mit hold i Mindforward: medarbejdere, der øver, med fremskridt pr. person" width={1520} height={1120} sizes="(min-width: 1024px) 55vw, 90vw" className="h-auto w-full" />
        </div>
      }>
        <p>Holdets fremskridt samlet ét sted, og hvem der mangler et lille skub. Data er hostet i Frankfurt, og I får en databehandleraftale fra start.</p>
      </Chapter>

      <Chapter step="Beviset" title="Et kursusbevis, der kan tjekkes" media={
        <Image src="/cert/certifikat-v7.webp" alt="Eksempel på et kursusbevis fra Mindforward" width={1124} height={794} sizes="(min-width: 1024px) 55vw, 90vw" className="h-auto w-full rounded-[12px] border shadow-[0_30px_60px_-30px_rgba(31,22,17,0.45)]" style={{ borderColor: "#e3dfdc" }} />
      }>
        <p>Når en medarbejder er færdig, får vedkommende et kursusbevis med navn, score og et unikt ID. QR-koden viser, at beviset er ægte.</p>
        <div className="mt-8"><GrebBtn href={appLinks.startBusiness}>Tilmeld jer</GrebBtn></div>
      </Chapter>

      <Pilot3.A />
      <Price tilbud />
      <Faq />
      <KontaktSide heading="h2" id="kontakt" stjerne glad />
    </div>
  );
}
