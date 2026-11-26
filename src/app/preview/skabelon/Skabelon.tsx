"use client";

// Empty template with every section of the 38-point website structure (Marco 2026-11-26), in Mindforward's look:
// brown, cream and white surfaces, Bebas headings, the orange pill button, Phosphor icons. All text comes from
// indhold.ts. Image spots are plain sand blocks with a label until real material arrives.

import Image from "next/image";
import Link from "next/link";
import { useEffect, useId, useState, type ReactNode } from "react";
import { GrebBtn } from "@/components/ui/GrebBtn";
import { Icon, type IconName } from "@/components/ui/Icon";
import { MindforwardLogo } from "@/components/ui/MindforwardLogo";
import { indhold as I } from "./indhold";

const c = { dark: "#201613", dark2: "#2c1f1b", cream: "#f7f2ee", sand: "#efe7e1", ink: "#201613", muted: "#5a4a44" };
const display = "font-[family-name:var(--font-bebas)] uppercase leading-[0.92] tracking-[0.005em]";
const h2 = `${display} text-[clamp(2.25rem,1.6rem+2.6vw,4rem)] text-balance [overflow-wrap:anywhere]`;
const wrap = "w-full px-5 sm:px-[3.5vw]";
const focus = "outline-none focus-visible:ring-2 focus-visible:ring-[#fb970a] focus-visible:ring-offset-2";

type Tone = "white" | "cream" | "dark";
const toneBg: Record<Tone, string> = { white: "#ffffff", cream: c.cream, dark: c.dark };

/* ───────────── building blocks ───────────── */

function Section({ id, n, navn, tone = "white", children }: { id: string; n: number; navn: string; tone?: Tone; children: ReactNode }) {
  const dark = tone === "dark";
  return (
    <section id={id} aria-label={navn} data-nr={n} data-dark={dark || undefined} className={`relative scroll-mt-20 py-24 lg:py-32 ${dark ? "text-white" : ""}`} style={{ background: toneBg[tone], color: dark ? "#fff" : c.ink }}>
      {/* Section number from the structure list, so the template can be filled in point by point. */}
      <span className={`sk-nr absolute left-5 top-6 text-[11px] font-semibold uppercase tracking-[0.12em] tabular-nums sm:left-[3.5vw] ${dark ? "text-white/35" : "text-black/30"}`}>{String(n).padStart(2, "0")} · {navn}</span>
      <div className={wrap}>{children}</div>
    </section>
  );
}

function Eyebrow({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return <span className={`inline-flex self-start rounded-full border px-3.5 py-1 text-[13px] font-semibold ${dark ? "border-white/20 text-white/80" : "border-black/15 text-[#5a4a44]"}`}>{children}</span>;
}

function Head({ eyebrow, title, intro, dark = false, center = false }: { eyebrow?: string; title: string; intro?: string; dark?: boolean; center?: boolean }) {
  return (
    <div className={`flex max-w-[52rem] flex-col gap-5 ${center ? "mx-auto items-center text-center" : ""}`}>
      {eyebrow && <span className={center ? "self-center" : "self-start"}><Eyebrow dark={dark}>{eyebrow}</Eyebrow></span>}
      <h2 className={h2}>{title}</h2>
      {intro && <p className={`max-w-[60ch] text-[1.0625rem] leading-relaxed ${dark ? "text-white/70" : "text-[#5a4a44]"}`}>{intro}</p>}
    </div>
  );
}

// Image / video spot: a calm sand block with a label (no dashed wireframe look).
function Media({ label, ratio = "aspect-[4/3]", dark = false, icon = "play", className = "" }: { label: string; ratio?: string; dark?: boolean; icon?: IconName; className?: string }) {
  return (
    <div role="img" aria-label={label} className={`${ratio} relative grid w-full place-items-center overflow-hidden rounded-[28px] ${dark ? "bg-white/[0.06] text-white/55" : "bg-[#efe7e1] text-[#5a4a44]"} ${className}`}>
      <span className="flex flex-col items-center gap-2 px-4 text-center text-sm font-medium"><Icon name={icon} size={26} />{label}</span>
    </div>
  );
}

function Secondary({ href, children, dark = false }: { href: string; children: ReactNode; dark?: boolean }) {
  return (
    <Link href={href} className={`${focus} inline-flex h-[44px] items-center rounded-full px-6 text-[15px] font-bold tracking-[-0.015em] transition-colors ${dark ? "bg-white/10 text-white ring-1 ring-white/25 hover:bg-white/15" : "bg-white text-[#201613] ring-1 ring-black/15 hover:bg-[#f7f2ee]"}`}>
      {children}
    </Link>
  );
}

function TextLink({ href, children, dark = false }: { href: string; children: ReactNode; dark?: boolean }) {
  return (
    <Link href={href} className={`${focus} group inline-flex items-center gap-1.5 rounded text-[15px] font-semibold ${dark ? "text-white" : "text-[#201613]"}`}>
      <span className="underline decoration-current/30 underline-offset-4 transition-colors group-hover:decoration-current">{children}</span>
      <Icon name="arrowRight" size={16} className="transition-transform group-hover:translate-x-0.5" />
    </Link>
  );
}

function Ctas({ cta, cta2, dark = false, center = false }: { cta?: { tekst: string; href: string }; cta2?: { tekst: string; href: string }; dark?: boolean; center?: boolean }) {
  if (!cta && !cta2) return null;
  return (
    <div className={`flex flex-wrap items-center gap-3 ${center ? "justify-center" : ""}`}>
      {cta && <GrebBtn href={cta.href} onDark={dark}>{cta.tekst}</GrebBtn>}
      {cta2 && <Secondary href={cta2.href} dark={dark}>{cta2.tekst}</Secondary>}
    </div>
  );
}

function Check({ on, dark = false }: { on: boolean | string; dark?: boolean }) {
  if (typeof on === "string") return <span className="text-sm font-medium">{on}</span>;
  return on
    ? <span className="inline-grid size-7 place-items-center rounded-full bg-[#fb970a]/15 text-[#d9480a]"><Icon name="check" size={16} label="Med" /></span>
    : <span className={`inline-grid size-7 place-items-center ${dark ? "text-white/30" : "text-black/25"}`}><Icon name="minus" size={16} label="Ikke med" /></span>;
}

function Placeholder({ tekst, dark = false, className = "" }: { tekst: string; dark?: boolean; className?: string }) {
  return <div className={`grid h-16 place-items-center rounded-2xl text-sm font-semibold ${dark ? "bg-white/[0.06] text-white/50" : "bg-[#efe7e1] text-[#5a4a44]"} ${className}`}>{tekst}</div>;
}

/* ───────────── 1 · Header ───────────── */

function Header() {
  const h = I.header;
  const [open, setOpen] = useState<number | null>(null);
  const [mobil, setMobil] = useState(false);
  const [mobilGruppe, setMobilGruppe] = useState<number | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [bar, setBar] = useState(h.nyhedsbar.vis);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    addEventListener("scroll", on, { passive: true });
    return () => removeEventListener("scroll", on);
  }, []);
  useEffect(() => {
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(null); setMobil(false); } };
    addEventListener("keydown", esc);
    return () => removeEventListener("keydown", esc);
  }, []);

  return (
    <>
      {bar && (
        <div className="relative flex items-center justify-center gap-3 bg-[#2c1f1b] px-12 py-2.5 text-center text-[13px] text-white/85">
          <span>{h.nyhedsbar.tekst}</span>
          <Link href={h.nyhedsbar.link.href} className={`${focus} rounded font-semibold text-white underline underline-offset-4`}>{h.nyhedsbar.link.tekst}</Link>
          <button type="button" aria-label="Luk nyhed" onClick={() => setBar(false)} className={`${focus} absolute right-3 grid size-8 place-items-center rounded-full text-white/60 hover:bg-white/10 hover:text-white`}><Icon name="close" size={16} /></button>
        </div>
      )}
      <header className={`sticky top-0 z-40 transition-[background-color,box-shadow] duration-300 ${scrolled ? "bg-[#201613]/95 shadow-[0_1px_0_rgba(255,255,255,0.08)] backdrop-blur" : "bg-[#201613]"}`}>
        <div className={`${wrap} flex h-20 items-center gap-6`}>
          <Link href="#top" aria-label="Mindforward forside" className={`${focus} rounded`}><MindforwardLogo size={30} /></Link>
          <nav aria-label="Hovedmenu" className="mx-auto hidden lg:block" onMouseLeave={() => setOpen(null)}>
            <ul className="flex items-center gap-1 text-[0.9375rem] text-white/80">
              {h.menu.map((g, i) => (
                <li key={g.titel} className="relative" onMouseEnter={() => setOpen(i)}>
                  <button type="button" aria-expanded={open === i} aria-controls={`mega-${i}`} onClick={() => setOpen(open === i ? null : i)}
                    className={`${focus} flex h-10 items-center gap-1 rounded-full px-3.5 transition-colors hover:text-white ${open === i ? "text-white" : ""}`}>
                    {g.titel}<Icon name="chevronDown" size={14} className={`transition-transform ${open === i ? "rotate-180" : ""}`} />
                  </button>
                  {open === i && (
                    <div id={`mega-${i}`} className="sk-pop absolute left-1/2 top-full w-[34rem] -translate-x-1/2 pt-3">
                      <ul className="grid grid-cols-2 gap-1 rounded-[22px] bg-white p-2.5 text-[#201613] shadow-[0_24px_48px_-12px_rgba(0,0,0,0.45)]">
                        {g.punkter.map((p) => (
                          <li key={p.tekst}><Link href={p.href} onClick={() => setOpen(null)} className={`${focus} block rounded-2xl px-4 py-3 transition-colors hover:bg-[#f7f2ee]`}>
                            <span className="block font-semibold">{p.tekst}</span><span className="block text-sm text-[#5a4a44]">{p.beskrivelse}</span>
                          </Link></li>
                        ))}
                      </ul>
                    </div>
                  )}
                </li>
              ))}
              <li><Link href={h.priser.href} className={`${focus} flex h-10 items-center rounded-full px-3.5 transition-colors hover:text-white`}>{h.priser.tekst}</Link></li>
            </ul>
          </nav>
          <div className="ml-auto flex items-center gap-2.5 lg:ml-0">
            <Link href={h.login.href} className={`${focus} hidden h-10 items-center rounded-full px-5 text-[13px] font-bold text-white transition-colors hover:bg-white/10 sm:inline-flex`}>{h.login.tekst}</Link>
            <span className="hidden lg:inline-flex"><GrebBtn href={h.cta.href} onDark small>{h.cta.tekst}</GrebBtn></span>
            <button type="button" aria-label={mobil ? "Luk menu" : "Åbn menu"} aria-expanded={mobil} aria-controls="sk-mobil" onClick={() => setMobil((v) => !v)}
              className={`${focus} grid size-12 place-items-center rounded-full bg-white/10 text-white ring-1 ring-white/20 hover:bg-white/15 lg:hidden`}>
              <Icon name={mobil ? "close" : "menu"} size={20} />
            </button>
          </div>
        </div>
        {mobil && (
          <nav id="sk-mobil" aria-label="Menu" className="sk-pop max-h-[calc(100svh-80px)] overflow-y-auto border-t border-white/10 bg-[#201613] px-5 pb-6 pt-2 lg:hidden">
            <ul className="grid">
              {h.menu.map((g, i) => (
                <li key={g.titel} className="border-b border-white/10">
                  <button type="button" aria-expanded={mobilGruppe === i} onClick={() => setMobilGruppe(mobilGruppe === i ? null : i)}
                    className={`${focus} flex h-14 w-full items-center justify-between rounded text-[1.0625rem] font-medium text-white`}>
                    {g.titel}<Icon name="chevronDown" size={18} className={`transition-transform ${mobilGruppe === i ? "rotate-180" : ""}`} />
                  </button>
                  {mobilGruppe === i && (
                    <ul className="grid pb-3">
                      {g.punkter.map((p) => <li key={p.tekst}><Link href={p.href} onClick={() => setMobil(false)} className={`${focus} flex h-11 items-center rounded px-3 text-white/75 hover:text-white`}>{p.tekst}</Link></li>)}
                    </ul>
                  )}
                </li>
              ))}
              <li className="border-b border-white/10"><Link href={h.priser.href} onClick={() => setMobil(false)} className={`${focus} flex h-14 items-center rounded text-[1.0625rem] font-medium text-white`}>{h.priser.tekst}</Link></li>
              <li><Link href={h.login.href} className={`${focus} flex h-14 items-center rounded text-[1.0625rem] font-medium text-white`}>{h.login.tekst}</Link></li>
            </ul>
            <div className="mt-3"><GrebBtn href={h.cta.href} onDark className="greb-btn--full">{h.cta.tekst}</GrebBtn></div>
          </nav>
        )}
      </header>
    </>
  );
}

/* ───────────── 2 · Hero ───────────── */

function Hero() {
  const h = I.hero;
  return (
    <section id="top" aria-label="Hero" data-nr={2} data-dark className="relative overflow-hidden text-white" style={{ background: c.dark }}>
      {/* Background: a soft warm glow from the logo's orange. */}
      <div aria-hidden className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(60% 50% at 80% 10%, rgba(248,64,10,0.18), transparent 70%), radial-gradient(50% 45% at 0% 100%, rgba(251,151,10,0.10), transparent 70%)" }} />
      <span className="sk-nr absolute left-5 top-4 text-[11px] font-semibold uppercase tracking-[0.12em] text-white/35 sm:left-[3.5vw]">02 · Hero</span>
      <div className={`${wrap} relative grid grid-cols-[minmax(0,1fr)] items-center gap-12 pb-20 pt-16 lg:grid-cols-[1.05fr_1fr] lg:pb-28 lg:pt-24`}>
        <div className="flex flex-col gap-7">
          <Eyebrow dark>{h.eyebrow}</Eyebrow>
          <h1 className={`${display} text-[clamp(2.75rem,1.5rem+5vw,5.5rem)] text-balance [overflow-wrap:anywhere]`}>{h.overskrift}</h1>
          <p className="max-w-[52ch] text-[1.125rem] leading-relaxed text-white/75">{h.undertekst}</p>
          <Ctas cta={h.cta} cta2={h.cta2} dark />
          <p className="flex items-center gap-2 text-sm text-white/60"><Icon name="shield" size={18} />{h.tillid}</p>
        </div>
        <Media label={h.billede} dark ratio="aspect-[5/4]" />
      </div>
      <a href="#tillid" className={`${focus} absolute bottom-6 left-1/2 hidden -translate-x-1/2 rounded-full p-2 text-white/50 hover:text-white lg:block`} aria-label="Rul ned"><Icon name="chevronDown" size={22} className="sk-bob" /></a>
    </section>
  );
}

/* ───────────── 3 · Social proof ───────────── */

function Tillid() {
  const t = I.tillid;
  return (
    <section id="tillid" aria-label="Tillid" data-nr={3} className="relative border-b border-black/[0.06] bg-white py-14">
      <span className="sk-nr absolute left-5 top-4 text-[11px] font-semibold uppercase tracking-[0.12em] text-black/30 sm:left-[3.5vw]">03 · Social proof</span>
      <div className={`${wrap} flex flex-col gap-10`}>
        <p className="text-center text-[15px] font-medium text-[#5a4a44]">{t.udsagn}</p>
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {t.logoer.map((l, i) => <li key={i}><Placeholder tekst={l} /></li>)}
        </ul>
        <div className="flex flex-col items-center justify-between gap-6 border-t border-black/[0.06] pt-8 md:flex-row">
          <dl className="flex flex-wrap justify-center gap-x-12 gap-y-4">
            {t.tal.map((s) => <div key={s.tekst} className="flex items-baseline gap-2"><dt className="sr-only">{s.tekst}</dt><dd className={`${display} text-4xl tabular-nums`}>{s.tal}</dd><span className="text-sm text-[#5a4a44]">{s.tekst}</span></div>)}
          </dl>
          <ul className="flex gap-2">{t.maerker.map((m) => <li key={m} className="flex items-center gap-1.5 rounded-full bg-[#f7f2ee] px-3.5 py-1.5 text-[13px] font-semibold"><Icon name="shield" size={15} />{m}</li>)}</ul>
        </div>
      </div>
    </section>
  );
}

/* ───────────── 4 · Problem ───────────── */

function Problem() {
  const p = I.problem;
  const icons: IconName[] = ["clock", "doc", "lock", "chart"];
  return (
    <Section id="problem" n={4} navn="Problem" tone="cream">
      <div className="grid gap-14 lg:grid-cols-[1fr_1.1fr] lg:items-end">
        <Head eyebrow={p.eyebrow} title={p.overskrift} intro={p.intro} />
        <Media label={p.billede} ratio="aspect-[16/9]" icon="sparkle" />
      </div>
      <ul className="mt-16 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
        {p.punkter.map((x, i) => (
          <li key={i} className="flex flex-col gap-3 border-t border-black/15 pt-6">
            <Icon name={icons[i % icons.length]} size={26} />
            <h3 className="text-xl font-semibold">{x.titel}</h3>
            <p className="text-[#5a4a44]">{x.tekst}</p>
            <p className="mt-auto text-sm font-semibold text-[#d9480a]">{x.konsekvens}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}

/* ───────────── 5 · Løsningen ───────────── */

function Loesning() {
  const l = I.loesning;
  return (
    <Section id="loesning" n={5} navn="Løsningen" tone="dark">
      <div className="grid items-center gap-14 lg:grid-cols-2">
        <div className="flex flex-col gap-8">
          <Head eyebrow={l.eyebrow} title={l.overskrift} intro={l.tekst} dark />
          <ul className="grid gap-3">{l.fordele.map((f) => <li key={f} className="flex items-center gap-3 text-lg"><span className="grid size-7 place-items-center rounded-full bg-[#fb970a] text-[#201613]"><Icon name="check" size={16} /></span>{f}</li>)}</ul>
          <Ctas cta={l.cta} dark />
        </div>
        <Media label={l.billede} dark ratio="aspect-[4/3]" />
      </div>
    </Section>
  );
}

/* ───────────── 6 · Sådan virker det ───────────── */

function Trin() {
  const t = I.trin;
  return (
    <Section id="saadan" n={6} navn="Sådan virker det">
      <Head eyebrow={t.eyebrow} title={t.overskrift} />
      <ol className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {t.trin.map((s, i) => (
          <li key={i} className="flex flex-col gap-4">
            <Media label={`Visual til ${s.titel.toLowerCase()}`} ratio="aspect-square" icon="play" />
            <span className={`${display} text-5xl text-[#fb970a]`}>{i + 1}</span>
            <h3 className="text-xl font-semibold">{s.titel}</h3>
            <p className="text-[#5a4a44]">{s.tekst}</p>
          </li>
        ))}
      </ol>
      <div className="mt-12"><Ctas cta={t.cta} /></div>
    </Section>
  );
}

/* ───────────── 7 · Funktioner ───────────── */

function Funktioner() {
  const f = I.funktioner;
  const icons: IconName[] = ["chart", "mobile", "server", "doc", "lock", "form"];
  return (
    <Section id="funktioner" n={7} navn="Funktioner" tone="cream">
      <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
        <Head eyebrow={f.eyebrow} title={f.overskrift} />
        <Ctas cta={f.cta} />
      </div>
      <Media label={f.billede} ratio="aspect-[21/9]" className="mt-14" icon="sparkle" />
      <ul className="mt-14 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {f.punkter.map((x, i) => (
          <li key={i} className="flex gap-4 border-t border-black/15 pt-6">
            <span className="grid size-11 flex-none place-items-center rounded-full bg-white"><Icon name={icons[i % icons.length]} size={22} /></span>
            <div><h3 className="text-lg font-semibold">{x.titel}</h3><p className="mt-1 text-[#5a4a44]">{x.tekst}</p></div>
          </li>
        ))}
      </ul>
    </Section>
  );
}

/* ───────────── 8 · Interaktiv demo ───────────── */

function Demo() {
  const d = I.demo;
  const [tab, setTab] = useState(0);
  const [brugere, setBrugere] = useState(10);
  const id = useId();
  const pris = brugere >= 10 ? d.beregner.prisFra10 : d.beregner.pris;
  return (
    <Section id="demo" n={8} navn="Interaktiv demo">
      <Head eyebrow={d.eyebrow} title={d.overskrift} center />
      <div role="tablist" aria-label="Demo" className="mx-auto mt-10 flex w-fit flex-wrap justify-center gap-1 rounded-full bg-[#f7f2ee] p-1">
        {d.faner.map((f, i) => (
          <button key={f} type="button" role="tab" id={`${id}-t${i}`} aria-selected={tab === i} aria-controls={`${id}-p${i}`} onClick={() => setTab(i)}
            className={`${focus} h-10 rounded-full px-5 text-sm font-semibold transition-colors ${tab === i ? "bg-[#201613] text-white" : "text-[#5a4a44] hover:text-[#201613]"}`}>{f}</button>
        ))}
      </div>
      <div role="tabpanel" id={`${id}-p${tab}`} aria-labelledby={`${id}-t${tab}`} className="mt-8">
        {tab === 0 && <Media label={d.demo} ratio="aspect-[16/9]" icon="play" />}
        {tab === 1 && (
          <div className="grid gap-4 md:grid-cols-2">
            <div className="flex flex-col gap-3"><span className="text-sm font-semibold text-[#5a4a44]">{d.foer}</span><Media label={d.foer} ratio="aspect-[4/3]" icon="minus" /></div>
            <div className="flex flex-col gap-3"><span className="text-sm font-semibold text-[#d9480a]">{d.efter}</span><Media label={d.efter} ratio="aspect-[4/3]" icon="check" /></div>
          </div>
        )}
        {tab === 2 && (
          <div className="mx-auto grid max-w-[40rem] gap-8 rounded-[28px] bg-[#f7f2ee] p-8 sm:p-10">
            <label htmlFor="sk-brugere" className="flex items-center justify-between font-semibold">{d.beregner.label}<span className="tabular-nums">{brugere}</span></label>
            <input id="sk-brugere" type="range" min={1} max={200} value={brugere} onChange={(e) => setBrugere(Number(e.target.value))} className="w-full accent-[#f8400a]" />
            <p className="flex items-baseline gap-2"><span className={`${display} text-6xl tabular-nums`}>{(brugere * pris).toLocaleString("da-DK")}</span><span className="text-[#5a4a44]">{d.beregner.enhed}</span></p>
          </div>
        )}
      </div>
      <div className="mt-10 flex justify-center"><Ctas cta={d.cta} /></div>
    </Section>
  );
}

/* ───────────── 9 · Målgrupper ───────────── */

function Brancher() {
  const b = I.brancher;
  return (
    <Section id="brancher" n={9} navn="Målgrupper og brancher" tone="cream">
      <Head eyebrow={b.eyebrow} title={b.overskrift} />
      <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {b.grupper.map((g, i) => (
          <li key={i} className="flex flex-col gap-4 rounded-[28px] bg-white p-5">
            <Media label={g.titel} ratio="aspect-[16/10]" icon="user" className="!rounded-[20px]" />
            <div className="flex flex-1 flex-col gap-2 px-1 pb-1">
              <h3 className="text-xl font-semibold">{g.titel}</h3>
              <p className="text-[#5a4a44]">{g.tekst}</p>
              <div className="mt-auto pt-3"><TextLink href={g.link.href}>{g.link.tekst}</TextLink></div>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}

/* ───────────── 10 · Resultater ───────────── */

function Resultater() {
  const r = I.resultater;
  return (
    <Section id="resultater" n={10} navn="Resultater" tone="dark">
      <Head eyebrow={r.eyebrow} title={r.overskrift} dark />
      <dl className="mt-14 grid gap-8 border-y border-white/15 py-10 sm:grid-cols-3">
        {r.tal.map((s, i) => <div key={i} className="flex flex-col gap-2"><dd className={`${display} text-[clamp(4rem,3rem+3vw,6rem)] tabular-nums text-[#fb970a]`}>{s.tal}</dd><dt className="text-white/70">{s.tekst}</dt></div>)}
      </dl>
      <div className="mt-12 grid gap-4 md:grid-cols-2">
        <div className="rounded-[28px] bg-white/[0.05] p-8"><h3 className="text-sm font-semibold uppercase tracking-[0.12em] text-white/50">Før</h3><ul className="mt-4 grid gap-3">{r.foer.map((x) => <li key={x} className="flex items-center gap-3 text-white/70"><Icon name="minus" size={18} />{x}</li>)}</ul></div>
        <div className="rounded-[28px] bg-white/[0.1] p-8"><h3 className="text-sm font-semibold uppercase tracking-[0.12em] text-[#fb970a]">Efter</h3><ul className="mt-4 grid gap-3">{r.efter.map((x) => <li key={x} className="flex items-center gap-3"><Icon name="check" size={18} />{x}</li>)}</ul></div>
      </div>
      <div className="mt-10 flex flex-wrap items-center gap-6"><Ctas cta={r.cta} dark /><TextLink href={r.link.href} dark>{r.link.tekst}</TextLink></div>
    </Section>
  );
}

/* ───────────── 11 · Udtalelser ───────────── */

function Udtalelser() {
  const u = I.udtalelser;
  return (
    <Section id="udtalelser" n={11} navn="Udtalelser">
      <Head eyebrow={u.eyebrow} title={u.overskrift} />
      <ul className="mt-14 grid gap-4 lg:grid-cols-3">
        {u.citater.map((q, i) => (
          <li key={i}>
            <figure className="flex h-full flex-col gap-8 rounded-[28px] bg-[#f7f2ee] p-8">
              <blockquote className="text-xl font-medium leading-snug">“{q.citat}”</blockquote>
              <figcaption className="mt-auto flex items-center gap-4">
                <span className="grid size-14 flex-none place-items-center rounded-full bg-[#efe7e1] text-[#5a4a44]" role="img" aria-label="Foto"><Icon name="user" size={22} /></span>
                <span><span className="block font-semibold">{q.navn}</span><span className="block text-sm text-[#5a4a44]">{q.stilling}, {q.firma}</span></span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
      <div className="mt-12"><Ctas cta={u.cta} /></div>
    </Section>
  );
}

/* ───────────── 12 · Cases ───────────── */

function Cases() {
  const k = I.cases;
  const h = k.hoved;
  return (
    <Section id="cases" n={12} navn="Cases" tone="cream">
      <Head eyebrow={k.eyebrow} title={k.overskrift} />
      <article className="mt-14 grid overflow-hidden rounded-[32px] bg-white lg:grid-cols-[1fr_1.15fr]">
        <Media label={`Billede fra ${h.firma}`} ratio="aspect-[4/3] lg:aspect-auto lg:h-full" icon="user" className="!rounded-none" />
        <div className="flex flex-col gap-8 p-8 sm:p-12">
          <h3 className={`${display} text-5xl`}>{h.firma}</h3>
          <dl className="grid gap-5 sm:grid-cols-2">
            {([["Baggrund", h.baggrund], ["Udfordring", h.udfordring], ["Løsning", h.loesning], ["Resultat", h.resultat]] as const).map(([t, v]) => (
              <div key={t}><dt className="text-sm font-semibold uppercase tracking-[0.1em] text-[#5a4a44]">{t}</dt><dd className="mt-1">{v}</dd></div>
            ))}
          </dl>
          <div className="flex gap-10 border-y border-black/10 py-6">{h.tal.map((s, i) => <p key={i} className="flex flex-col"><span className={`${display} text-5xl tabular-nums text-[#d9480a]`}>{s.tal}</span><span className="text-sm text-[#5a4a44]">{s.tekst}</span></p>)}</div>
          <blockquote className="text-lg font-medium">“{h.citat}” <span className="block pt-2 text-sm font-normal text-[#5a4a44]">{h.navn}</span></blockquote>
          <TextLink href={h.link.href}>{h.link.tekst}</TextLink>
        </div>
      </article>
      <ul className="mt-4 grid gap-4 md:grid-cols-2">
        {k.flere.map((x) => (
          <li key={x.firma}><Link href={x.href} className={`${focus} group flex items-center justify-between gap-6 rounded-[28px] bg-white p-8 transition-shadow hover:shadow-[0_12px_32px_-16px_rgba(32,22,19,0.35)]`}>
            <span><span className="block text-xl font-semibold">{x.firma}</span><span className="block text-[#5a4a44]">{x.tekst}</span></span>
            <Icon name="arrowRight" size={22} className="transition-transform group-hover:translate-x-1" />
          </Link></li>
        ))}
      </ul>
    </Section>
  );
}

/* ───────────── 13 · Integrationer ───────────── */

function Integrationer() {
  const g = I.integrationer;
  return (
    <Section id="integrationer" n={13} navn="Integrationer">
      <div className="grid gap-14 lg:grid-cols-[1fr_1.4fr]">
        <div className="flex flex-col gap-8">
          <Head eyebrow={g.eyebrow} title={g.overskrift} intro={g.api} />
          <div className="flex flex-wrap items-center gap-6"><Ctas cta={g.cta} /><TextLink href={g.link.href}>{g.link.tekst}</TextLink></div>
        </div>
        <ul className="grid gap-x-8 gap-y-8 sm:grid-cols-2">
          {g.punkter.map((p) => (
            <li key={p.navn} className="flex items-center gap-4 border-t border-black/10 pt-6">
              <span className="grid size-14 flex-none place-items-center overflow-hidden rounded-2xl bg-[#f7f2ee]">
                {p.logo ? <Image src={p.logo} alt="" width={32} height={32} className="size-8 object-contain" /> : <Icon name="plus" size={20} className="text-[#5a4a44]" />}
              </span>
              <span><span className="block font-semibold">{p.navn}</span><span className="block text-sm text-[#5a4a44]">{p.tekst}</span></span>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

/* ───────────── 14 · Metode ───────────── */

function Metode() {
  const m = I.metode;
  return (
    <Section id="metode" n={14} navn="Metode" tone="cream">
      <div className="grid items-center gap-14 lg:grid-cols-2">
        <Media label={m.billede} ratio="aspect-square" icon="sparkle" />
        <div className="flex flex-col gap-10">
          <Head eyebrow={m.eyebrow} title={m.overskrift} intro={m.tekst} />
          <ol className="grid gap-6">
            {m.punkter.map((p, i) => (
              <li key={i} className="flex gap-5 border-t border-black/15 pt-5">
                <span className={`${display} text-3xl text-[#fb970a]`}>{i + 1}</span>
                <div><h3 className="text-lg font-semibold">{p.titel}</h3><p className="text-[#5a4a44]">{p.tekst}</p></div>
              </li>
            ))}
          </ol>
          <Ctas cta={m.cta} />
        </div>
      </div>
    </Section>
  );
}

/* ───────────── 15 · Sikkerhed ───────────── */

function Sikkerhed() {
  const s = I.sikkerhed;
  const icons: IconName[] = ["shield", "lock", "server", "doc", "check", "form"];
  return (
    <Section id="sikkerhed" n={15} navn="Sikkerhed og GDPR" tone="dark">
      <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
        <Head eyebrow={s.eyebrow} title={s.overskrift} dark />
        <div className="flex flex-wrap items-center gap-6"><Ctas cta={s.cta} dark /><TextLink href={s.link.href} dark>{s.link.tekst}</TextLink></div>
      </div>
      <ul className="mt-14 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {s.punkter.map((p, i) => (
          <li key={p.titel} className="flex flex-col gap-3 border-t border-white/15 pt-6">
            <Icon name={icons[i % icons.length]} size={26} className="text-[#fb970a]" />
            <h3 className="text-lg font-semibold">{p.titel}</h3>
            <p className="text-white/65">{p.tekst}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}

/* ───────────── 16 · Priser ───────────── */

function Priser() {
  const p = I.priser;
  return (
    <Section id="priser" n={16} navn="Priser" tone="cream">
      <Head eyebrow={p.eyebrow} title={p.overskrift} intro={p.forklaring} center />
      <ul className="mt-14 grid gap-4 lg:grid-cols-3">
        {p.pakker.map((k) => (
          <li key={k.navn} data-dark={k.fremhaevet || undefined} className={`relative flex flex-col gap-6 rounded-[32px] p-8 ${k.fremhaevet ? "bg-[#201613] text-white" : "bg-white"}`}>
            {k.fremhaevet && <span className="absolute right-6 top-6 rounded-full bg-[#fb970a] px-3 py-1 text-xs font-bold text-[#201613]">Mest valgt</span>}
            <div><h3 className="text-xl font-semibold">{k.navn}</h3><p className={k.fremhaevet ? "text-white/65" : "text-[#5a4a44]"}>{k.tekst}</p></div>
            <p className="flex items-baseline gap-2"><span className={`${display} text-7xl tabular-nums`}>{k.pris}</span><span className={k.fremhaevet ? "text-white/65" : "text-[#5a4a44]"}>{k.enhed}</span></p>
            <ul className="grid gap-2.5">{k.punkter.map((x, i) => <li key={i} className="flex items-center gap-2.5"><Icon name="check" size={18} className="text-[#fb970a]" />{x}</li>)}</ul>
            <div className="mt-auto pt-2">{k.fremhaevet ? <GrebBtn href="#kontakt" onDark className="greb-btn--full">{k.cta}</GrebBtn> : <GrebBtn href="#kontakt" className="greb-btn--full greb-btn--light">{k.cta}</GrebBtn>}</div>
          </li>
        ))}
      </ul>
      <p className="mt-6 text-center text-sm text-[#5a4a44]">{p.vilkaar}</p>

      <div className="mt-16 overflow-x-auto rounded-[28px] bg-white">
        <table className="w-full min-w-[36rem] text-left">
          <caption className="sr-only">Sammenligning af pakker</caption>
          <thead><tr className="border-b border-black/10"><th scope="col" className="p-5 font-semibold">Sammenlign</th>{p.pakker.map((k) => <th key={k.navn} scope="col" className="p-5 text-center font-semibold">{k.navn}</th>)}</tr></thead>
          <tbody>
            {p.sammenligning.raekker.map((r, i) => (
              <tr key={r} className="border-b border-black/[0.06] last:border-0"><th scope="row" className="p-5 font-normal text-[#5a4a44]">{r}</th>{p.sammenligning.vaerdier[i].map((v, j) => <td key={j} className="p-5 text-center"><Check on={v} /></td>)}</tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-12 grid gap-4 lg:grid-cols-[1fr_1.4fr]">
        <div className="flex flex-col items-start gap-5 rounded-[28px] bg-[#efe7e1] p-8"><Icon name="sparkle" size={26} /><p className="text-xl font-semibold">{p.proeve}</p><GrebBtn href="#kontakt">Book en demo</GrebBtn></div>
        <Accordion items={p.spoergsmaal} />
      </div>
    </Section>
  );
}

/* ───────────── 17 · Opstart ───────────── */

function Opstart() {
  const o = I.opstart;
  return (
    <Section id="opstart" n={17} navn="Opstart">
      <Head eyebrow={o.eyebrow} title={o.overskrift} />
      <ol className="relative mt-14 grid gap-8 md:grid-cols-4">
        <span aria-hidden className="absolute left-0 right-0 top-[7px] hidden h-px bg-black/15 md:block" />
        {o.forloeb.map((f) => (
          <li key={f.tid} className="relative flex flex-col gap-2">
            <span className="mb-3 size-[15px] rounded-full border-[3px] border-white bg-[#f8400a] shadow-[0_0_0_1px_rgba(32,22,19,0.15)]" />
            <span className="text-sm font-semibold uppercase tracking-[0.1em] text-[#d9480a]">{f.tid}</span>
            <h3 className="text-xl font-semibold">{f.titel}</h3>
            <p className="text-[#5a4a44]">{f.tekst}</p>
          </li>
        ))}
      </ol>
      <div className="mt-14 grid gap-4 md:grid-cols-3">
        <div className="rounded-[28px] bg-[#f7f2ee] p-8"><h3 className="font-semibold">Det skal I have klar</h3><ul className="mt-3 grid gap-2 text-[#5a4a44]">{o.krav.map((k) => <li key={k} className="flex items-center gap-2"><Icon name="check" size={16} />{k}</li>)}</ul></div>
        {o.stoette.map((s) => <div key={s.titel} className="rounded-[28px] bg-[#f7f2ee] p-8"><h3 className="font-semibold">{s.titel}</h3><p className="mt-3 text-[#5a4a44]">{s.tekst}</p></div>)}
      </div>
      <div className="mt-12"><Ctas cta={o.cta} /></div>
    </Section>
  );
}

/* ───────────── 18 · Hvorfor os ───────────── */

function Hvorfor() {
  const h = I.hvorfor;
  return (
    <Section id="hvorfor" n={18} navn="Hvorfor os" tone="dark">
      <div className="grid gap-14 lg:grid-cols-[1fr_1.3fr]">
        <div className="flex flex-col gap-8">
          <Head eyebrow={h.eyebrow} title={h.overskrift} dark />
          <ul className="grid gap-3">{h.usp.map((u) => <li key={u} className="flex items-center gap-3 text-lg"><span className="grid size-7 place-items-center rounded-full bg-[#fb970a] text-[#201613]"><Icon name="check" size={16} /></span>{u}</li>)}</ul>
          <Ctas cta={h.cta} dark />
        </div>
        <div className="overflow-x-auto rounded-[28px] bg-white/[0.05]">
          <table className="w-full min-w-[30rem] text-left">
            <caption className="sr-only">Sammenligning med alternativer</caption>
            <thead><tr className="border-b border-white/10"><td className="p-5" />{h.alternativer.map((a, i) => <th key={a} scope="col" className={`p-5 text-center font-semibold ${i === 0 ? "text-[#fb970a]" : "text-white/70"}`}>{a}</th>)}</tr></thead>
            <tbody>{h.raekker.map((r) => <tr key={r.titel} className="border-b border-white/[0.06] last:border-0"><th scope="row" className="p-5 font-normal text-white/80">{r.titel}</th>{r.vaerdier.map((v, j) => <td key={j} className="p-5 text-center"><Check on={v} dark /></td>)}</tr>)}</tbody>
          </table>
        </div>
      </div>
    </Section>
  );
}

/* ───────────── 19 · Ressourcer ───────────── */

function Ressourcer() {
  const r = I.ressourcer;
  return (
    <Section id="ressourcer" n={19} navn="Ressourcer" tone="cream">
      <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end"><Head eyebrow={r.eyebrow} title={r.overskrift} /><TextLink href={r.link.href}>{r.link.tekst}</TextLink></div>
      <div className="mt-14 grid gap-4 lg:grid-cols-[1.2fr_1fr]">
        <Link href={r.fremhaevet.href} className={`${focus} group flex flex-col gap-5 rounded-[32px] bg-white p-5`}>
          <Media label="Billede til artiklen" ratio="aspect-[16/9]" icon="doc" className="!rounded-[22px]" />
          <div className="flex flex-col gap-2 px-2 pb-3"><span className="text-sm font-semibold text-[#d9480a]">{r.fremhaevet.type}</span><h3 className="text-2xl font-semibold group-hover:underline group-hover:underline-offset-4">{r.fremhaevet.titel}</h3><p className="text-[#5a4a44]">{r.fremhaevet.tekst}</p></div>
        </Link>
        <ul className="grid gap-3 sm:grid-cols-2">
          {r.typer.map((t) => (
            <li key={t.type}><Link href={t.href} className={`${focus} group flex h-full flex-col justify-between gap-6 rounded-[24px] bg-white p-6 transition-shadow hover:shadow-[0_12px_32px_-16px_rgba(32,22,19,0.35)]`}>
              <span className="text-sm font-semibold text-[#5a4a44]">{t.type}</span>
              <span className="flex items-center justify-between font-semibold">{t.titel}<Icon name="arrowRight" size={18} className="transition-transform group-hover:translate-x-0.5" /></span>
            </Link></li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

/* ───────────── 20 · Nyheder ───────────── */

function Nyheder() {
  const n = I.nyheder;
  return (
    <Section id="nyheder" n={20} navn="Nyheder">
      <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end"><Head eyebrow={n.eyebrow} title={n.overskrift} /><TextLink href={n.link.href}>{n.link.tekst}</TextLink></div>
      <ul className="mt-12 border-t border-black/10">
        {n.punkter.map((x, i) => (
          <li key={i} className="border-b border-black/10"><Link href={x.href} className={`${focus} group grid items-center gap-2 py-6 sm:grid-cols-[10rem_8rem_1fr_auto] sm:gap-6`}>
            <time className="text-sm tabular-nums text-[#5a4a44]">{x.dato}</time>
            <span className="w-fit rounded-full bg-[#f7f2ee] px-3 py-1 text-xs font-semibold">{x.type}</span>
            <span className="text-lg font-semibold">{x.titel}</span>
            <Icon name="arrowRight" size={20} className="hidden transition-transform group-hover:translate-x-1 sm:block" />
          </Link></li>
        ))}
      </ul>
    </Section>
  );
}

/* ───────────── 21 · Om os ───────────── */

function OmOs() {
  const o = I.omOs;
  return (
    <Section id="om-os" n={21} navn="Team og virksomhed" tone="cream">
      <div className="grid gap-14 lg:grid-cols-2">
        <div className="flex flex-col gap-8">
          <Head eyebrow={o.eyebrow} title={o.overskrift} intro={o.om} />
          <dl className="grid gap-6 sm:grid-cols-2">
            <div className="border-t border-black/15 pt-5"><dt className="text-sm font-semibold uppercase tracking-[0.1em] text-[#5a4a44]">Mission</dt><dd className="mt-2 text-lg font-medium">{o.mission}</dd></div>
            <div className="border-t border-black/15 pt-5"><dt className="text-sm font-semibold uppercase tracking-[0.1em] text-[#5a4a44]">Vision</dt><dd className="mt-2 text-lg font-medium">{o.vision}</dd></div>
          </dl>
          <div><h3 className="text-sm font-semibold uppercase tracking-[0.1em] text-[#5a4a44]">Værdier</h3><ul className="mt-3 flex flex-wrap gap-2">{o.vaerdier.map((v) => <li key={v} className="rounded-full bg-white px-4 py-2 font-semibold">{v}</li>)}</ul></div>
        </div>
        <div className="flex flex-col gap-6 rounded-[32px] bg-white p-8">
          <Media label="Foto af stifteren" ratio="aspect-[16/10]" icon="user" className="!rounded-[22px]" />
          <h3 className="text-xl font-semibold">Stifterens historie</h3>
          <p className="text-[#5a4a44]">{o.historie}</p>
        </div>
      </div>
      <ul className="mt-16 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {o.team.map((t, i) => <li key={i} className="flex flex-col gap-3"><Media label="Foto" ratio="aspect-[4/5]" icon="user" /><span><span className="block font-semibold">{t.navn}</span><span className="block text-sm text-[#5a4a44]">{t.stilling}</span></span></li>)}
      </ul>
      <div className="mt-16 flex flex-col justify-between gap-8 border-t border-black/15 pt-8 md:flex-row md:items-center">
        <ol className="flex flex-wrap gap-x-12 gap-y-4">{o.tidslinje.map((t) => <li key={t.aar} className="flex items-baseline gap-3"><span className={`${display} text-3xl tabular-nums`}>{t.aar}</span><span className="text-[#5a4a44]">{t.tekst}</span></li>)}</ol>
        <TextLink href={o.job.href}>{o.job.tekst}</TextLink>
      </div>
    </Section>
  );
}

/* ───────────── 22 · Partnere ───────────── */

function Partnere() {
  const p = I.partnere;
  return (
    <Section id="partnere" n={22} navn="Partnere">
      <Head eyebrow={p.eyebrow} title={p.overskrift} intro={p.program} />
      <ul className="mt-14 grid gap-8 md:grid-cols-3">
        {p.typer.map((t) => (
          <li key={t.titel} className="flex flex-col gap-4 border-t border-black/10 pt-6">
            <h3 className="text-lg font-semibold">{t.titel}</h3><p className="text-[#5a4a44]">{t.tekst}</p>
            <div className="grid grid-cols-2 gap-2">{t.logoer.map((l, i) => <Placeholder key={i} tekst={l} />)}</div>
          </li>
        ))}
      </ul>
      <div className="mt-12 flex flex-col justify-between gap-8 rounded-[28px] bg-[#f7f2ee] p-8 md:flex-row md:items-center">
        <blockquote className="max-w-[48ch] text-xl font-medium">“{p.citat.citat}”<span className="block pt-2 text-sm font-normal text-[#5a4a44]">{p.citat.navn}</span></blockquote>
        <Ctas cta={p.cta} />
      </div>
    </Section>
  );
}

/* ───────────── 23 · Community ───────────── */

function Community() {
  const m = I.community;
  const icons: IconName[] = ["user", "bell", "sparkle", "globe"];
  return (
    <Section id="community" n={23} navn="Community" tone="cream">
      <div className="grid gap-14 lg:grid-cols-[1fr_1.3fr] lg:items-center">
        <div className="flex flex-col gap-8">
          <Head eyebrow={m.eyebrow} title={m.overskrift} />
          <ul className="flex flex-wrap gap-2">{m.sociale.map((s) => <li key={s.tekst}><Link href={s.href} className={`${focus} inline-flex h-10 items-center rounded-full bg-white px-4 text-sm font-semibold hover:bg-[#efe7e1]`}>{s.tekst}</Link></li>)}</ul>
          <Ctas cta={m.cta} />
        </div>
        <ul className="grid gap-4 sm:grid-cols-2">
          {m.punkter.map((x, i) => <li key={x.titel} className="flex flex-col gap-3 rounded-[24px] bg-white p-6"><Icon name={icons[i % icons.length]} size={24} /><h3 className="text-lg font-semibold">{x.titel}</h3><p className="text-[#5a4a44]">{x.tekst}</p></li>)}
        </ul>
      </div>
    </Section>
  );
}

/* ───────────── 24 · FAQ ───────────── */

function Accordion({ items, dark = false }: { items: { q: string; a: string }[]; dark?: boolean }) {
  const [open, setOpen] = useState<number | null>(0);
  const id = useId();
  return (
    <ul className={`rounded-[28px] ${dark ? "bg-white/[0.05]" : "bg-white"} px-6`}>
      {items.map((it, i) => (
        <li key={i} className={`border-b last:border-0 ${dark ? "border-white/10" : "border-black/[0.08]"}`}>
          <h3>
            <button type="button" id={`${id}-q${i}`} aria-expanded={open === i} aria-controls={`${id}-a${i}`} onClick={() => setOpen(open === i ? null : i)}
              className={`${focus} flex w-full items-center justify-between gap-6 rounded py-5 text-left text-lg font-semibold`}>
              {it.q}<Icon name={open === i ? "minus" : "plus"} size={20} />
            </button>
          </h3>
          <div id={`${id}-a${i}`} role="region" aria-labelledby={`${id}-q${i}`} hidden={open !== i} className={`pb-5 ${dark ? "text-white/70" : "text-[#5a4a44]"}`}>{it.a}</div>
        </li>
      ))}
    </ul>
  );
}

function Faq() {
  const f = I.faq;
  const [kat, setKat] = useState(0);
  return (
    <Section id="faq" n={24} navn="FAQ">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr]">
        <div className="flex flex-col gap-8">
          <Head eyebrow={f.eyebrow} title={f.overskrift} />
          <div role="tablist" aria-label="Kategorier" className="flex flex-wrap gap-2">
            {f.kategorier.map((k, i) => (
              <button key={k.navn} type="button" role="tab" aria-selected={kat === i} onClick={() => setKat(i)}
                className={`${focus} h-10 rounded-full px-4 text-sm font-semibold transition-colors ${kat === i ? "bg-[#201613] text-white" : "bg-[#f7f2ee] text-[#5a4a44] hover:text-[#201613]"}`}>{k.navn}</button>
            ))}
          </div>
        </div>
        <div role="tabpanel" className="rounded-[28px] bg-[#f7f2ee] p-2"><Accordion key={kat} items={f.kategorier[kat].spoergsmaal} /></div>
      </div>
    </Section>
  );
}

/* ───────────── 25 · Afsluttende CTA ───────────── */

function SlutCta() {
  const s = I.slutCta;
  return (
    <section id="kontakt" aria-label="Afsluttende handling" data-nr={25} className="relative scroll-mt-20 bg-white px-5 py-10 sm:px-[3.5vw]">
      <span className="sk-nr absolute left-5 top-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-black/30 sm:left-[3.5vw]">25 · Afsluttende CTA</span>
      <div data-dark className="relative overflow-hidden rounded-[36px] px-6 py-20 text-center text-white sm:px-12 lg:py-28" style={{ background: c.dark }}>
        <div aria-hidden className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(55% 70% at 50% 120%, rgba(248,64,10,0.35), transparent 70%)" }} />
        <div className="relative mx-auto flex max-w-[48rem] flex-col items-center gap-7">
          <h2 className={`${display} text-[clamp(3rem,2rem+3.5vw,5rem)] text-balance`}>{s.overskrift}</h2>
          <p className="max-w-[48ch] text-lg text-white/75">{s.tekst}</p>
          <Ctas cta={s.cta} cta2={s.cta2} dark center />
          <p className="flex items-center gap-2 text-sm text-white/60"><Icon name="shield" size={18} />{s.tillid}</p>
        </div>
      </div>
    </section>
  );
}

/* ───────────── 26 · Nyhedsbrev ───────────── */

function Nyhedsbrev() {
  const n = I.nyhedsbrev;
  const [mail, setMail] = useState("");
  const [state, setState] = useState<"idle" | "error" | "loading" | "done">("idle");
  // Preview only: shows the states (error, loading, success) without sending anything.
  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mail)) return setState("error");
    setState("loading");
    setTimeout(() => setState("done"), 700);
  }
  return (
    <Section id="nyhedsbrev" n={26} navn="Nyhedsbrev" tone="cream">
      <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
        <Head title={n.overskrift} intro={n.tekst} />
        {state === "done" ? (
          <p role="status" className="flex items-center gap-3 rounded-[24px] bg-white p-6 text-lg font-semibold"><span className="grid size-9 place-items-center rounded-full bg-[#fb970a] text-[#201613]"><Icon name="check" size={18} /></span>{n.tak}</p>
        ) : (
          <form onSubmit={submit} noValidate className="flex flex-col gap-3">
            <label htmlFor="sk-mail" className="sr-only">Din mail</label>
            <div className="flex flex-col gap-2 sm:flex-row">
              <input id="sk-mail" type="email" autoComplete="email" placeholder="Din mail" value={mail} onChange={(e) => { setMail(e.target.value); if (state === "error") setState("idle"); }}
                aria-invalid={state === "error"} aria-describedby="sk-mail-fejl sk-mail-note"
                className={`${focus} h-[52px] flex-1 rounded-full bg-white px-6 text-base ring-1 ${state === "error" ? "ring-[#c0392b]" : "ring-black/10"}`} />
              <GrebBtn disabled={state === "loading"}>{state === "loading" ? "Sender…" : n.knap}</GrebBtn>
            </div>
            <p id="sk-mail-fejl" role="alert" className="min-h-5 px-6 text-sm font-medium text-[#c0392b]">{state === "error" ? "Skriv en gyldig mail, fx navn@firma.dk." : ""}</p>
            <p id="sk-mail-note" className="px-6 text-sm text-[#5a4a44]">{n.privatliv}</p>
          </form>
        )}
      </div>
    </Section>
  );
}

/* ───────────── 27 · Footer ───────────── */

function Footer() {
  const f = I.footer;
  return (
    <footer data-nr={27} data-dark className="relative pt-20 text-white" style={{ background: c.dark }}>
      <span className="sk-nr absolute left-5 top-6 text-[11px] font-semibold uppercase tracking-[0.12em] text-white/35 sm:left-[3.5vw]">27 · Footer</span>
      <div className={`${wrap} grid gap-12 lg:grid-cols-[1.2fr_3fr]`}>
        <div className="flex flex-col gap-6">
          <MindforwardLogo size={30} />
          <p className="max-w-[32ch] text-white/65">{f.beskrivelse}</p>
          <address className="grid gap-1.5 not-italic text-white/80">
            <a href={`tel:${f.kontakt.telefon.replace(/\s/g, "")}`} className={`${focus} flex items-center gap-2 rounded hover:text-white`}><Icon name="phone" size={16} />{f.kontakt.telefon}</a>
            <a href={`mailto:${f.kontakt.mail}`} className={`${focus} flex items-center gap-2 rounded hover:text-white`}><Icon name="mail" size={16} />{f.kontakt.mail}</a>
            <span className="flex items-center gap-2"><Icon name="globe" size={16} />{f.kontakt.adresse}</span>
          </address>
          <ul className="flex gap-2">{f.sociale.map((s) => <li key={s.tekst}><Link href={s.href} className={`${focus} inline-flex h-9 items-center rounded-full bg-white/10 px-3.5 text-[13px] font-semibold hover:bg-white/15`}>{s.tekst}</Link></li>)}</ul>
        </div>
        <nav aria-label="Footer" className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:grid-cols-6">
          {f.kolonner.map((k) => (
            <div key={k.titel}><h2 className="text-sm font-semibold text-white">{k.titel}</h2><ul className="mt-4 grid gap-2.5">{k.links.map((l) => <li key={l.tekst}><Link href={l.href} className={`${focus} rounded text-[15px] text-white/60 transition-colors hover:text-white`}>{l.tekst}</Link></li>)}</ul></div>
          ))}
        </nav>
      </div>
      <div className={`${wrap} mt-16 flex flex-col items-start justify-between gap-4 border-t border-white/10 py-8 text-sm text-white/55 md:flex-row md:items-center`}>
        <p>© {f.aar} {f.firma} · {f.cvr}</p>
        <div className="flex items-center gap-3">
          <span className="inline-flex h-9 items-center gap-1.5 rounded-full px-3 ring-1 ring-white/15"><Icon name="globe" size={15} />Dansk</span>
          <a href="#top" className={`${focus} inline-flex h-9 items-center gap-1.5 rounded-full bg-white/10 px-3.5 font-semibold text-white hover:bg-white/15`}><Icon name="chevronDown" size={15} className="rotate-180" />Til toppen</a>
        </div>
      </div>
    </footer>
  );
}

/* ───────────── page ───────────── */

export function Skabelon() {
  const show = (k: keyof typeof I) => (I[k] as { vis?: boolean }).vis !== false;
  return (
    <div className="skabelon">
      <style>{`
        /* The site footer is replaced by the template's own footer (section 27). */
        body:has(.skabelon) > footer:not([data-nr]) { display: none !important; }
        /* Headings on brown surfaces stay white (the site's heading colour would make them brown on brown). */
        .skabelon [data-dark] :is(h1, h2, h3) { color: #fff !important; }
        .skabelon .sk-pop { animation: sk-in .2s cubic-bezier(.16,1,.3,1); }
        @keyframes sk-in { from { opacity: 0; transform: translateY(-4px); } }
        .skabelon .sk-bob { animation: sk-bob 2s ease-in-out infinite; }
        @keyframes sk-bob { 50% { transform: translateY(4px); } }
        @media (prefers-reduced-motion: reduce) { .skabelon .sk-pop, .skabelon .sk-bob { animation: none; } }
        html:has(.skabelon.uden-nr) .sk-nr { display: none; }
      `}</style>
      {show("header") && <Header />}
      {show("hero") && <Hero />}
      {show("tillid") && <Tillid />}
      {show("problem") && <Problem />}
      {show("loesning") && <Loesning />}
      {show("trin") && <Trin />}
      {show("funktioner") && <Funktioner />}
      {show("demo") && <Demo />}
      {show("brancher") && <Brancher />}
      {show("resultater") && <Resultater />}
      {show("udtalelser") && <Udtalelser />}
      {show("cases") && <Cases />}
      {show("integrationer") && <Integrationer />}
      {show("metode") && <Metode />}
      {show("sikkerhed") && <Sikkerhed />}
      {show("priser") && <Priser />}
      {show("opstart") && <Opstart />}
      {show("hvorfor") && <Hvorfor />}
      {show("ressourcer") && <Ressourcer />}
      {show("nyheder") && <Nyheder />}
      {show("omOs") && <OmOs />}
      {show("partnere") && <Partnere />}
      {show("community") && <Community />}
      {show("faq") && <Faq />}
      {show("slutCta") && <SlutCta />}
      {show("nyhedsbrev") && <Nyhedsbrev />}
      <Footer />
    </div>
  );
}
