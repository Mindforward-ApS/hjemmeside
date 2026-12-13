"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowLeftIcon, ArrowRightIcon, CertificateIcon, ChartBarIcon, CheckIcon, CursorClickIcon, PlayIcon, PlusIcon } from "@phosphor-icons/react/dist/ssr";
import { GrebBtn } from "@/components/ui/GrebBtn";
import { Nav } from "@/components/lab/NyForside";
import { appLinks } from "@/lib/app";
import { gsap, ScrollTrigger, SplitText, useGSAP, motionQuery } from "@/lib/gsap";
import dynamic from "next/dynamic";
import "./ny-hjemmeside.css";

// The Remotion player runs in the browser only (it reads the clock while rendering).
const ProevSelvPlayer = dynamic(() => import("./ProevSelvPlayer").then((m) => m.ProevSelvPlayer), {
  ssr: false,
  loading: () => <div style={{ aspectRatio: "1536 / 864", background: "#fcfcfc" }} />,
});

// New front page (preview). Our colours, type, buttons, footer and copy; the structure is: photo hero, statement with the
// live "Prøv selv" loop, facts, the eight tracks, three guide videos, why us, price, the platform, FAQ and a closing card.
// Cards: white or brown only, a small radius and an inner frame (padding) around media.

const head = "font-[family-name:var(--font-geist)] tracking-[-0.03em]";
const px = "px-5 sm:px-[3.5vw]";

const RETNINGER = ["AI Fundamentals", "AI Tools", "AI for Communication", "AI for Finance & Data", "AI for Marketing", "AI Automation", "AI Building", "AI Adoption"];

const VIDEOER = [
  { id: "claude-1-1", tool: "Claude", title: "Kom godt i gang med Claude", text: "Skrivefeltet, plusset, stemmen og de vigtigste knapper. Alt det, man skal bruge den første dag.", min: "1:29" },
  { id: "chatgpt-5-1", tool: "ChatGPT", title: "Forbind mail, kalender og filer", text: "Sæt et plugin op, vælg hvor meget ChatGPT må, og giv den den første opgave i din kalender.", min: "1:30" },
  { id: "copilot-3-1", tool: "Copilot", title: "Få styr på indbakken", text: "Lad Copilot opsummere lange tråde i Outlook, finde det, du skal svare på, og prioritere dine mails.", min: "1:17" },
] as const;

const PLATFORM = [
  { src: "hjem", t: "Dashboard", d: "Sofia, din læringsplan og hvad der står for i dag." },
  { src: "spor", t: "Lektionen", d: "Video eller tekst, så Prøv selv og en kort quiz." },
  { src: "forloeb", t: "Kurser", d: "Korte moduler i ChatGPT, Claude og Copilot." },
  { src: "sandkasse", t: "Øvemiljø", d: "Øv på dine egne opgaver i en tro kopi af værktøjet." },
  { src: "praestationer", t: "Præstationer", d: "Fremgang, badges og kursusbeviser samlet ét sted." },
  { src: "hold", t: "Mit hold", d: "Lederen ser, hvem der er i gang, og hvem der står stille." },
  { src: "rapport", t: "Rapport", d: "Dokumentation af holdets AI-kompetencer som CSV eller PDF." },
];

const FAQ = [
  { q: "Er vores data sikre?", a: "Platformen er hostet i EU med data i Frankfurt, og I får en databehandleraftale med fra start." },
  { q: "Hvor lang tid tager det?", a: "En lektion tager cirka 10 minutter. Et helt kursus tager 1–2 timer, fordelt på korte lektioner." },
  { q: "Kan vi stoppe igen?", a: "Ja. Der er ingen binding, og I betaler pr. bruger pr. måned." },
  { q: "Hvad koster det?", a: "Erhverv koster 89 kr. pr. bruger om måneden, ekskl. moms. Større virksomheder kan få en pris efter aftale." },
  { q: "Hvilke AI-værktøjer lærer vi?", a: "ChatGPT, Copilot og Claude, side om side, så holdet lærer det værktøj, I bruger." },
  { q: "Får medarbejderne et bevis?", a: "Ja. Alle får et kursusbevis med navn, score og et unikt ID, som kan tjekkes via QR-koden." },
];

/** A media frame: the soft outer frame with padding and a sharper inner corner (used for every photo, video and screenshot). */
function Frame({ children, dark = false, className = "" }: { children: React.ReactNode; dark?: boolean; className?: string }) {
  return <div className={`nh-frame ${dark ? "nh-frame--dark" : ""} ${className}`}><div className="nh-frame__in">{children}</div></div>;
}

function Hero() {
  return (
    <header data-hero className="relative isolate overflow-hidden text-white" style={{ minHeight: "min(100svh, 980px)" }}>
      <div data-hero-bg className="absolute inset-0 -z-10">
        <Image src="/img/hero-erhverv-2.jpg" alt="" fill priority sizes="100vw" className="object-cover" style={{ objectPosition: "62% 40%" }} />
      </div>
      <div aria-hidden className="absolute inset-0 -z-10" style={{ background: "linear-gradient(90deg, rgba(32,22,19,.86) 0%, rgba(32,22,19,.55) 42%, rgba(32,22,19,.15) 75%), linear-gradient(0deg, rgba(32,22,19,.7) 0%, rgba(32,22,19,0) 45%)" }} />
      <Nav cta="Tilmeld jer" />
      <div className={`${px} flex flex-col justify-end gap-10 pb-16 lg:flex-row lg:items-end lg:justify-between`} style={{ minHeight: "calc(min(100svh, 980px) - 80px)" }}>
        <div className="max-w-[46rem]">
          <h1 data-hero-title className={`${head} text-[clamp(3rem,1.8rem+5vw,6rem)] font-medium leading-[0.98]`} style={{ color: "#fff" }}>AI-træning til hele holdet.</h1>
          <p data-hero-in className="mt-6 max-w-[34rem] text-[1.125rem] leading-[1.55] text-white/80">Korte lektioner på dansk, video af de rigtige værktøjer og Prøv selv-øvelser, hvor Sofia guider hvert klik. Bagefter får alle et kursusbevis.</p>
          <div data-hero-in className="mt-9 flex flex-wrap items-center gap-3">
            <GrebBtn href={appLinks.startBusiness} onDark>Tilmeld jer</GrebBtn>
            <a href="#videoer" className="nh-btn-light">Se det i praksis</a>
          </div>
        </div>
        <div data-hero-in className="max-w-[22rem] lg:text-right">
          <p className={`${head} text-[1.75rem] font-medium leading-tight`} style={{ color: "#fff" }}>Claude · ChatGPT · Copilot</p>
          <p className="mt-3 text-[1rem] leading-[1.5] text-white/75">Træn i de værktøjer, I allerede bruger. Side om side, så alle lærer det, de har adgang til.</p>
        </div>
      </div>
    </header>
  );
}

function Intro() {
  return (
    <section className={`${px} pt-28 lg:pt-36`}>
      <p data-fill className={`${head} max-w-[62rem] text-[clamp(2rem,1.2rem+2.6vw,3.25rem)] font-medium leading-[1.12]`} style={{ color: "#201613" }}>
        Mindforward lærer hele holdet at bruge AI i det daglige arbejde. Man ser det, prøver det selv og bruger det på sine egne opgaver samme dag.
      </p>
      <div className="mt-14 grid gap-5 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div data-reveal className="nh-card nh-dots flex flex-col justify-end p-7 lg:p-9">
          <ol className="grid gap-5">
            {[["Se", "En kort video viser funktionen i det rigtige værktøj."], ["Prøv selv", "Du klikker det selv igennem. Sofia hjælper, hvis du farer vild."], ["Brug det", "Øv på dine egne opgaver i øvemiljøet."]].map(([t, d], k) => (
              <li key={t} className="flex gap-4">
                <span className="nh-num">{k + 1}</span>
                <span><b className="block text-[1.125rem] font-semibold" style={{ color: "#201613" }}>{t}</b><span className="mt-1 block text-[1rem] leading-[1.5]" style={{ color: "#4a4440" }}>{d}</span></span>
              </li>
            ))}
          </ol>
          <div className="mt-9"><GrebBtn href={appLinks.startBusiness}>Prøv det gratis</GrebBtn></div>
        </div>
        <div data-reveal className="relative">
          <Frame><ProevSelvPlayer /></Frame>
          <span className="nh-live"><span className="nh-live__dot" />Prøv selv</span>
        </div>
      </div>
    </section>
  );
}

function Facts() {
  const facts: { n?: number; v?: string; s?: string; t: string }[] = [
    { n: 3, t: "AI-værktøjer side om side" },
    { n: 10, s: " min", t: "pr. lektion" },
    { n: 89, s: " kr", t: "pr. bruger om måneden" },
    { v: "EU", t: "Data i Frankfurt" },
  ];
  return (
    <section className={`${px} pt-16`}>
      <ul className="grid grid-cols-2 lg:grid-cols-4">
        {facts.map((f) => (
          <li key={f.t} data-reveal className="nh-fact">
            <p className={`${head} text-[clamp(2.75rem,1.8rem+3vw,4.5rem)] font-medium leading-none`} style={{ color: "#201613" }}>
              {f.n !== undefined ? <><span data-count={f.n}>{f.n}</span>{f.s}</> : f.v}
            </p>
            <p className="mt-4 text-[1rem]" style={{ color: "#4a4440" }}>{f.t}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Retninger() {
  const [i, setI] = useState(2);
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let on = false;
    const io = new IntersectionObserver(([e]) => { on = e.isIntersecting; }, { threshold: 0.3 });
    if (box.current) io.observe(box.current);
    const id = setInterval(() => { if (on) setI((v) => (v + 1) % RETNINGER.length); }, 1700);
    return () => { clearInterval(id); io.disconnect(); };
  }, []);
  return (
    <section className={`${px} pt-32 lg:pt-40`}>
      <div className="grid items-start gap-6 lg:grid-cols-[1fr_1fr_auto] lg:gap-12">
        <h2 data-split className={`${head} text-[clamp(1.9rem,1.3rem+1.6vw,2.6rem)] font-medium leading-[1.1]`} style={{ color: "#201613" }}>Otte retninger. Fra den første prompt til AI i hele virksomheden.</h2>
        <p data-reveal className="max-w-[30rem] text-[1rem] leading-[1.6]" style={{ color: "#4a4440" }}>Start med grundlaget, og vælg så det, der passer til dit arbejde. Eksempler og øvelser tilpasses din branche og din stilling.</p>
        <a data-reveal href="#videoer" className="nh-btn-dark self-start">Se alle retninger</a>
      </div>
      <div ref={box} className="relative mt-16 grid justify-items-center gap-1 overflow-hidden py-4" onMouseLeave={() => undefined}>
        {RETNINGER.map((r, k) => {
          const d = Math.min(Math.abs(k - i), 3);
          return (
            <button key={r} type="button" onMouseEnter={() => setI(k)} onFocus={() => setI(k)} className="nh-track" data-on={k === i || undefined} style={{ opacity: k === i ? 1 : 0.85 - d * 0.22 }}>
              <span className={`${head} relative z-10 text-[clamp(2rem,1.2rem+3.2vw,4.25rem)] font-medium leading-[1.12]`}>{r}</span>
            </button>
          );
        })}
      </div>
    </section>
  );
}

function Videoer() {
  const [tool, setTool] = useState<"Alle" | "Claude" | "ChatGPT" | "Copilot">("Alle");
  const [playing, setPlaying] = useState<string | null>(null);
  const list = VIDEOER.filter((v) => tool === "Alle" || v.tool === tool);
  return (
    <section id="videoer" className={`${px} pt-32 lg:pt-40`}>
      <div className="grid items-end gap-8 lg:grid-cols-[1.3fr_1fr]">
        <h2 data-split className={`${head} max-w-[40rem] text-[clamp(2.25rem,1.4rem+2.6vw,3.6rem)] font-medium leading-[1.05]`} style={{ color: "#201613" }}>Se det i praksis. Korte videoer af de rigtige værktøjer.</h2>
        <div data-reveal className="flex flex-col items-start gap-6 lg:items-end lg:text-right">
          <p className="max-w-[28rem] text-[1rem] leading-[1.6]" style={{ color: "#4a4440" }}>Hver lektion starter med en video på under to minutter. Musen viser, hvor du skal klikke, og en dansk stemme forklarer hvorfor.</p>
          <GrebBtn href={appLinks.startBusiness}>Tilmeld jer</GrebBtn>
        </div>
      </div>
      <div data-reveal className="mt-12 flex flex-wrap gap-2">
        {(["Alle", "Claude", "ChatGPT", "Copilot"] as const).map((t) => (
          <button key={t} type="button" onClick={() => setTool(t)} aria-pressed={tool === t} className="nh-chip">{t}</button>
        ))}
      </div>
      <ul className="mt-8 grid gap-x-5 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
        {list.map((v) => (
          <li key={v.id} data-reveal className="flex flex-col">
            <Frame dark>
              <div className="relative aspect-video">
                {playing === v.id ? (
                  <video src={`/video/guides/${v.id}.mp4`} poster={`/video/guides/${v.id}.jpg`} controls autoPlay playsInline className="absolute inset-0 size-full bg-black object-cover" />
                ) : (
                  <button type="button" onClick={() => setPlaying(v.id)} className="nh-poster group absolute inset-0" aria-label={`Afspil: ${v.title}`}>
                    <Image src={`/video/guides/${v.id}.jpg`} alt="" fill sizes="(min-width:1024px) 31vw, 100vw" className="object-cover transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.03]" />
                    <span className="nh-play"><PlayIcon size={22} weight="fill" /></span>
                    <span className="nh-tag">{v.tool} · {v.min}</span>
                  </button>
                )}
              </div>
            </Frame>
            <h3 className={`${head} mt-6 text-[1.5rem] font-medium leading-tight`} style={{ color: "#201613" }}>{v.title}</h3>
            <p className="mt-3 flex-1 text-[1rem] leading-[1.6]" style={{ color: "#4a4440" }}>{v.text}</p>
            <button type="button" onClick={() => setPlaying(v.id)} className="nh-btn-soft mt-6 self-start">Se video <ArrowRightIcon size={15} weight="bold" /></button>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Hvorfor() {
  const items = [
    { icon: <CursorClickIcon size={30} weight="bold" />, t: "Prøv selv i det rigtige værktøj", d: "Efter hver video klikker man funktionen igennem i en tro kopi af ChatGPT, Claude eller Copilot. Sofia måler hvert klik og hjælper, hvis man farer vild." },
    { icon: <CertificateIcon size={30} weight="bold" />, t: "Kursusbevis, der kan tjekkes", d: "Alle får et bevis med navn, score og et unikt ID. Arbejdsgiveren kan tjekke det via QR-koden." },
    { icon: <ChartBarIcon size={30} weight="bold" />, t: "Overblik til lederen", d: "Se hvem der er i gang, og hvem der står stille. Træk en rapport over holdets AI-kompetencer som CSV eller PDF." },
  ];
  return (
    <section className={`${px} pt-32 lg:pt-40`}>
      <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2 data-split className={`${head} text-[clamp(2.25rem,1.4rem+2.6vw,3.6rem)] font-medium leading-[1.05]`} style={{ color: "#201613" }}>Derfor vælger holdene Mindforward.</h2>
          <p data-reveal className="mt-6 max-w-[30rem] text-[1rem] leading-[1.6]" style={{ color: "#4a4440" }}>Det er ikke nok at se en video. Man lærer AI ved at bruge det, med lidt hjælp de første gange og på sine egne opgaver bagefter.</p>
        </div>
        <ul className="grid gap-5">
          {items.map((x) => (
            <li key={x.t} data-reveal className="nh-card p-7 lg:p-9">
              <span className="nh-icon">{x.icon}</span>
              <h3 className={`${head} mt-10 text-[1.75rem] font-medium leading-tight`} style={{ color: "#201613" }}>{x.t}</h3>
              <p className="mt-4 text-[1rem] leading-[1.6]" style={{ color: "#4a4440" }}>{x.d}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Pris() {
  const items = ["Alle moduler i niveau 1", "Prøv selv og øvemiljø med score", "Kursusbevis med ID", "Teamoverblik og rapport", "Databehandleraftale", "Opsig, når I vil"];
  const enterprise = ["Alt fra Erhverv", "Pris efter antal brugere", "Opstart med jeres ledere", "Egne opgaver i øvemiljøet", "Telefonsupport"];
  return (
    <section id="priser" className={`${px} pt-32 lg:pt-40`}>
      <div className="mx-auto max-w-[46rem] text-center">
        <h2 data-split className={`${head} text-[clamp(2.25rem,1.4rem+2.6vw,3.6rem)] font-medium leading-[1.05]`} style={{ color: "#201613" }}>Én pris. Alt indhold.</h2>
        <p data-reveal className="mt-5 text-[1.0625rem] leading-[1.6]" style={{ color: "#4a4440" }}>I betaler pr. bruger pr. måned. Ingen binding, ingen skjulte gebyrer og 7 dages gratis prøveperiode.</p>
      </div>
      <div data-reveal className="nh-pris mt-14 grid gap-2 lg:grid-cols-2">
        <div className="nh-pris__dark flex flex-col p-8 lg:p-10">
          <p className={`${head} text-[2rem] font-medium`}>Erhverv</p>
          <p className="mt-3 max-w-[28rem] text-[1rem] leading-[1.55] text-white/75">Til virksomheder, der vil have hele holdet godt i gang med AI.</p>
          <div className="mt-8 grid gap-8 border-t border-white/15 pt-8 sm:grid-cols-[auto_1fr] sm:gap-12">
            <div>
              <p className="text-[0.875rem] text-white/70">Pr. bruger om måneden</p>
              <p className="mt-2 flex items-baseline gap-2"><span className={`${head} text-[4rem] font-medium leading-none`}><span data-count="89">89</span> kr</span></p>
              <p className="mt-2 text-[0.875rem] text-white/60">ekskl. moms</p>
            </div>
            <ul className="grid content-start gap-3">
              {items.map((x) => <li key={x} className="flex items-center gap-3 text-[0.9375rem]"><CheckIcon size={16} weight="bold" style={{ color: "#fb970a" }} />{x}</li>)}
            </ul>
          </div>
          <div className="mt-auto pt-10"><GrebBtn href={appLinks.startBusiness} onDark>Tilmeld jer</GrebBtn></div>
        </div>
        <div className="nh-pris__light flex flex-col p-8 lg:p-10">
          <p className={`${head} text-[2rem] font-medium`} style={{ color: "#201613" }}>Enterprise</p>
          <p className="mt-3 max-w-[28rem] text-[1rem] leading-[1.55]" style={{ color: "#4a4440" }}>Til større organisationer, der vil rulle AI ud i flere afdelinger.</p>
          <div className="mt-8 grid gap-8 border-t pt-8 sm:grid-cols-[auto_1fr] sm:gap-12" style={{ borderColor: "#e3dfdc" }}>
            <div>
              <p className="text-[0.875rem]" style={{ color: "#6b625d" }}>Pris</p>
              <p className={`${head} mt-2 text-[2.5rem] font-medium leading-none`} style={{ color: "#201613" }}>Efter aftale</p>
            </div>
            <ul className="grid content-start gap-3">
              {enterprise.map((x) => <li key={x} className="flex items-center gap-3 text-[0.9375rem]" style={{ color: "#201613" }}><CheckIcon size={16} weight="bold" style={{ color: "#f8400a" }} />{x}</li>)}
            </ul>
          </div>
          <div className="mt-auto pt-10"><Link href="/kontakt" className="nh-btn-dark">Tal med os</Link></div>
        </div>
      </div>
    </section>
  );
}

function Platform() {
  const row = useRef<HTMLUListElement>(null);
  const go = (dir: 1 | -1) => row.current?.scrollBy({ left: dir * row.current.clientWidth * 0.8, behavior: "smooth" });
  return (
    <section className="pt-32 lg:pt-40">
      <div className={`${px} flex items-end justify-between gap-8`}>
        <h2 data-split className={`${head} max-w-[44rem] text-[clamp(2.25rem,1.4rem+2.6vw,3.6rem)] font-medium leading-[1.05]`} style={{ color: "#201613" }}>Sådan ser platformen ud.</h2>
        <div className="hidden gap-2 sm:flex">
          <button type="button" onClick={() => go(-1)} className="nh-arrow" aria-label="Forrige"><ArrowLeftIcon size={18} weight="bold" /></button>
          <button type="button" onClick={() => go(1)} className="nh-arrow nh-arrow--dark" aria-label="Næste"><ArrowRightIcon size={18} weight="bold" /></button>
        </div>
      </div>
      <ul ref={row} className="nh-row mt-12">
        {PLATFORM.map((p) => (
          <li key={p.src} className="nh-row__item">
            <Frame>
              <Image src={`/img/platform/${p.src}.webp`} alt={`Mindforward: ${p.t}`} width={2160} height={1350} sizes="(min-width:1024px) 46vw, 86vw" className="block h-auto w-full" />
            </Frame>
            <p className={`${head} mt-5 text-[1.375rem] font-medium`} style={{ color: "#201613" }}>{p.t}</p>
            <p className="mt-1.5 text-[1rem]" style={{ color: "#4a4440" }}>{p.d}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="mt-32 lg:mt-40" style={{ background: "#f5f2ef" }}>
      <div className={`${px} grid gap-12 py-24 lg:grid-cols-[1fr_1.15fr] lg:gap-[5%] lg:py-28`}>
        <div className="flex flex-col">
          <h2 data-split className={`${head} text-[clamp(2.5rem,1.6rem+2.4vw,3.6rem)] font-medium leading-[1.05]`} style={{ color: "#201613" }}>Spørgsmål, vi ofte får</h2>
          <div className="mt-8 lg:mt-auto">
            <p data-reveal className="max-w-[26rem] text-[1.0625rem] leading-[1.6]" style={{ color: "#4a4440" }}>Kan du ikke finde svaret? Skriv eller ring, så finder vi ud af det sammen.</p>
            <a data-reveal href="mailto:kontakt@mindforward.dk" className="nh-btn-dark mt-6">kontakt@mindforward.dk</a>
          </div>
        </div>
        <div className="grid content-start gap-3">
          {FAQ.map((f, k) => (
            <details key={f.q} name="nh-faq" open={k === 0} data-reveal className="nh-faq group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 px-6 py-5 text-[1.1875rem] [&::-webkit-details-marker]:hidden" style={{ color: "#201613" }}>
                {f.q}
                <PlusIcon size={18} weight="bold" className="shrink-0 transition-transform duration-300 group-open:rotate-45" />
              </summary>
              <p className="-mt-1 px-6 pb-6 text-[1rem] leading-[1.65]" style={{ color: "#4a4440" }}>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function Afslutning() {
  return (
    <section style={{ background: "#f5f2ef" }} className="pb-24">
      <div className={`${px} grid gap-5 lg:grid-cols-[1fr_minmax(260px,22rem)]`}>
        <div data-reveal className="nh-card grid items-center gap-8 p-5 md:grid-cols-[minmax(0,18rem)_1fr] md:p-6">
          <Frame>
            <div className="relative aspect-[4/5]"><Image src="/img/hero-hjem.jpg" alt="" fill sizes="18rem" className="object-cover" style={{ objectPosition: "60% 50%" }} /></div>
          </Frame>
          <div className="pb-4 md:pr-6">
            <h2 className={`${head} text-[clamp(2rem,1.4rem+1.8vw,3rem)] font-medium leading-[1.05]`} style={{ color: "#201613" }}>Kom i gang i dag.</h2>
            <p className="mt-4 max-w-[30rem] text-[1.0625rem] leading-[1.6]" style={{ color: "#4a4440" }}>Opret jer på et par minutter. Den første lektion tager ti minutter, og I kan opsige, når I vil.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <GrebBtn href={appLinks.startBusiness}>Tilmeld jer</GrebBtn>
              <Link href="/kontakt" className="nh-btn-white">Book en snak</Link>
            </div>
          </div>
        </div>
        <div data-reveal className="nh-cert">
          <Image data-cert src="/cert/certifikat-v7.webp" alt="Mindforwards kursusbevis" width={900} height={1270} className="h-auto w-full" />
          <p className="mt-4 text-[0.9375rem]" style={{ color: "#4a4440" }}>Kursusbevis med navn, score og QR-kode.</p>
        </div>
      </div>
    </section>
  );
}

export function NyHjemmeside() {
  const root = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(motionQuery, () => {
      const q = gsap.utils.selector(root);
      const once = { start: "top 85%", once: true };
      const title = q("[data-hero-title]")[0] as HTMLElement | undefined;
      const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
      tl.from(q("[data-hero-bg]"), { scale: 1.12, duration: 2.2, ease: "power3.out" }, 0);
      if (title) {
        const split = SplitText.create(title, { type: "lines", mask: "lines" });
        tl.from(split.lines, { yPercent: 110, duration: 1.1, stagger: 0.09, onComplete: () => split.revert() }, 0.15);
      }
      tl.from(q("[data-hero-in]"), { y: 20, opacity: 0, duration: 0.9, stagger: 0.08 }, 0.5);
      q("[data-hero-bg]").forEach((el) => gsap.to(el, { yPercent: 8, ease: "none", scrollTrigger: { trigger: el.parentElement, start: "top top", end: "bottom top", scrub: true } }));

      // The intro statement fills from grey to brown word by word as it scrolls past.
      q("[data-fill]").forEach((el) => {
        const split = SplitText.create(el as HTMLElement, { type: "words" });
        gsap.fromTo(split.words, { color: "#cfc7c1" }, { color: "#201613", stagger: 0.1, ease: "none", scrollTrigger: { trigger: el, start: "top 80%", end: "bottom 45%", scrub: true } });
      });

      q("[data-split]").forEach((el) => {
        const split = SplitText.create(el as HTMLElement, { type: "lines", mask: "lines" });
        gsap.from(split.lines, { yPercent: 110, duration: 1, ease: "expo.out", stagger: 0.08, scrollTrigger: { trigger: el, ...once }, onComplete: () => split.revert() });
      });

      const reveals = q("[data-reveal]");
      gsap.set(reveals, { y: 28, opacity: 0 });
      ScrollTrigger.batch(reveals, { start: "top 90%", once: true, onEnter: (els) => { gsap.to(els, { y: 0, opacity: 1, duration: 1, ease: "expo.out", stagger: 0.09 }); } });

      q("[data-count]").forEach((el) => {
        const target = Number((el as HTMLElement).dataset.count);
        const o = { v: 0 };
        gsap.to(o, { v: target, duration: 1.8, ease: "power3.out", onUpdate: () => { el.textContent = String(Math.round(o.v)); }, scrollTrigger: { trigger: el, ...once } });
      });

      q("[data-cert]").forEach((el) => gsap.from(el, { rotate: 5, y: 40, duration: 1.3, ease: "expo.out", scrollTrigger: { trigger: el, ...once } }));
    });
  }, { scope: root });

  return (
    <div ref={root} className="nh bg-white">
      <Hero />
      <Intro />
      <Facts />
      <Retninger />
      <Videoer />
      <Hvorfor />
      <Pris />
      <Platform />
      <Faq />
      <Afslutning />
    </div>
  );
}
