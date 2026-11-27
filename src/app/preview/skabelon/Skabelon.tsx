"use client";

// Empty template for the Mindforward front page (Marco 2026-11-26), in Mindforward's look: brown, cream and white
// surfaces, Bebas headings, the orange pill button, Phosphor icons. 11 parts on the front page (the order in
// indhold.ts) plus the parts the /udtalelser subpage reuses. All text comes from indhold.ts. Image spots are plain
// sand blocks with a label until real material arrives.

import Image from "next/image";
import Link from "next/link";
import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { GrebBtn } from "@/components/ui/GrebBtn";
import { FacebookLogoIcon, InstagramLogoIcon, LinkedinLogoIcon, StarIcon, TiktokLogoIcon, YoutubeLogoIcon } from "@phosphor-icons/react/dist/ssr";
import { Icon, type IconName } from "@/components/ui/Icon";
import { MindforwardLogo } from "@/components/ui/MindforwardLogo";
import { HeroStories } from "@/components/lab/HeroStories";
import { DemoLogo, demoLogos } from "@/components/night/DemoLogos";
import { indhold as I } from "./indhold";

const sociale = { linkedin: LinkedinLogoIcon, instagram: InstagramLogoIcon, facebook: FacebookLogoIcon, youtube: YoutubeLogoIcon, tiktok: TiktokLogoIcon };

const c = { dark: "#201613", dark2: "#2c1f1b", cream: "#f7f2ee", sand: "#efe7e1", ink: "#201613", muted: "#5a4a44" };
export const display = "font-[family-name:var(--font-bebas)] uppercase leading-[0.92] tracking-[0.005em]";
const h2 = `${display} text-[clamp(2.25rem,1.6rem+2.6vw,4rem)] text-balance [overflow-wrap:anywhere]`;
export const wrap = "w-full px-5 sm:px-[3.5vw]";
export const focus = "outline-none focus-visible:ring-2 focus-visible:ring-[#fb970a] focus-visible:ring-offset-2";

type Tone = "white" | "cream" | "dark";
const toneBg: Record<Tone, string> = { white: "#ffffff", cream: c.cream, dark: c.dark };

/* ───────────── building blocks ───────────── */

export function Section({ id, n, navn, tone = "white", utenNr = false, luft = "py-24 lg:py-32", children }: { id: string; n: number; navn: string; tone?: Tone; utenNr?: boolean; luft?: string; children: ReactNode }) {
  const dark = tone === "dark";
  return (
    <section id={id} aria-label={navn} data-nr={n} data-dark={dark || undefined} className={`relative scroll-mt-20 ${luft} ${dark ? "text-white" : ""}`} style={{ background: toneBg[tone], color: dark ? "#fff" : c.ink }}>
      {/* Section number from the structure list, so the template can be filled in point by point. */}
      {!utenNr && <span className={`sk-nr absolute left-5 top-6 text-[11px] font-semibold uppercase tracking-[0.12em] tabular-nums sm:left-[3.5vw] ${dark ? "text-white/35" : "text-black/30"}`}>{String(n).padStart(2, "0")} · {navn}</span>}
      <div className={wrap}>{children}</div>
    </section>
  );
}

export function Eyebrow({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return <span className={`inline-flex self-start rounded-full border px-3.5 py-1 text-[13px] font-semibold ${dark ? "border-white/20 text-white/80" : "border-black/15 text-[#5a4a44]"}`}>{children}</span>;
}

export function Head({ eyebrow, title, intro, dark = false, center = false }: { eyebrow?: string; title: string; intro?: string; dark?: boolean; center?: boolean }) {
  return (
    <div className={`flex max-w-[52rem] flex-col gap-5 ${center ? "mx-auto items-center text-center" : ""}`}>
      {eyebrow && <span className={center ? "self-center" : "self-start"}><Eyebrow dark={dark}>{eyebrow}</Eyebrow></span>}
      <h2 className={`${h2} whitespace-pre-line`}>{title}</h2>
      {intro && <p className={`max-w-[60ch] text-[1.0625rem] leading-relaxed ${dark ? "text-white/70" : "text-[#5a4a44]"}`}>{intro}</p>}
    </div>
  );
}

// Image / video spot: a calm sand block with a label (no dashed wireframe look).
// With `src` the real picture is shown (label = alt text); without it a placeholder block.
export function Media({ label, src, video, poster, ratio = "aspect-[4/3]", dark = false, icon = "play", className = "" }: { label: string; src?: string; video?: string; poster?: string; ratio?: string; dark?: boolean; icon?: IconName; className?: string }) {
  // A short silent video loops like a moving picture (reduced motion: only the still frame).
  if (video) {
    return (
      <div className={`${ratio} relative w-full overflow-hidden rounded-[28px] ${className}`}>
        <video src={video} poster={poster} autoPlay muted loop playsInline aria-label={label} className="absolute inset-0 h-full w-full object-cover motion-reduce:hidden" />
        {poster && <Image src={poster} alt={label} fill sizes="(min-width: 1024px) 50vw, 100vw" className="hidden object-cover motion-reduce:block" />}
      </div>
    );
  }
  if (src) {
    return (
      <div className={`${ratio} relative w-full overflow-hidden rounded-[28px] ${className}`}>
        <Image src={src} alt={label} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
      </div>
    );
  }
  return (
    <div role="img" aria-label={label} className={`${ratio} relative grid w-full place-items-center overflow-hidden rounded-[28px] ${dark ? "bg-white/[0.06] text-white/55" : "bg-[#efe7e1] text-[#5a4a44]"} ${className}`}>
      <span className="flex flex-col items-center gap-2 px-4 text-center text-sm font-medium"><Icon name={icon} size={26} />{label}</span>
    </div>
  );
}

export function Secondary({ href, children, dark = false }: { href: string; children: ReactNode; dark?: boolean }) {
  return (
    <Link href={href} className={`${focus} inline-flex h-[44px] items-center rounded-full px-6 text-[15px] font-bold tracking-[-0.015em] transition-colors ${dark ? "bg-white/10 text-white ring-1 ring-white/25 hover:bg-white/15" : "bg-white text-[#201613] ring-1 ring-black/15 hover:bg-[#f7f2ee]"}`}>
      {children}
    </Link>
  );
}

export function TextLink({ href, children, dark = false }: { href: string; children: ReactNode; dark?: boolean }) {
  return (
    <Link href={href} className={`${focus} group inline-flex items-center gap-1.5 rounded text-[15px] font-semibold ${dark ? "text-white" : "text-[#201613]"}`}>
      <span className="underline decoration-current/30 underline-offset-4 transition-colors group-hover:decoration-current">{children}</span>
      <Icon name="arrowRight" size={16} className="transition-transform group-hover:translate-x-0.5" />
    </Link>
  );
}

export function Ctas({ cta, cta2, dark = false, center = false }: { cta?: { tekst: string; href: string }; cta2?: { tekst: string; href: string }; dark?: boolean; center?: boolean }) {
  if (!cta && !cta2) return null;
  return (
    <div className={`flex flex-wrap items-center gap-3 ${center ? "justify-center" : ""}`}>
      {cta && <GrebBtn href={cta.href} onDark={dark}>{cta.tekst}</GrebBtn>}
      {cta2 && <Secondary href={cta2.href} dark={dark}>{cta2.tekst}</Secondary>}
    </div>
  );
}

/* ───────────── 1 · Header ───────────── */


// On a subpage, in-page links (#priser) point back to the front page.
const til = (href: string, base: string) => (base && href.startsWith("#") ? `${base}${href}` : href);

// Small section number in the corner, so the template can be filled in point by point.
function Nr({ n, navn, dark = false }: { n: number; navn: string; dark?: boolean }) {
  return <span className={`sk-nr absolute left-5 top-4 text-[11px] font-semibold uppercase tracking-[0.12em] tabular-nums sm:left-[3.5vw] ${dark ? "text-white/35" : "text-black/30"}`}>{String(n).padStart(2, "0")} · {navn}</span>;
}

export function Header({ base = "" }: { base?: string }) {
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
          <Link href={til(h.nyhedsbar.link.href, base)} className={`${focus} rounded font-semibold text-white underline underline-offset-4`}>{h.nyhedsbar.link.tekst}</Link>
          <button type="button" aria-label="Luk nyhed" onClick={() => setBar(false)} className={`${focus} absolute right-3 grid size-8 place-items-center rounded-full text-white/60 hover:bg-white/10 hover:text-white`}><Icon name="close" size={16} /></button>
        </div>
      )}
      <header className={`sticky top-0 z-40 transition-[background-color,box-shadow] duration-300 ${scrolled ? "bg-[#201613]/95 shadow-[0_1px_0_rgba(255,255,255,0.08)] backdrop-blur" : "bg-[#201613]"}`}>
        <div className={`${wrap} flex h-20 items-center gap-6`}>
          <Link href={base || "#top"} aria-label="Mindforward forside" className={`${focus} rounded`}><MindforwardLogo size={30} /></Link>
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
                          <li key={p.tekst}><Link href={til(p.href, base)} onClick={() => setOpen(null)} className={`${focus} block rounded-2xl px-4 py-3 transition-colors hover:bg-[#f7f2ee]`}>
                            <span className="block font-semibold">{p.tekst}</span><span className="block text-sm text-[#5a4a44]">{p.beskrivelse}</span>
                          </Link></li>
                        ))}
                      </ul>
                    </div>
                  )}
                </li>
              ))}
              <li><Link href={til(h.priser.href, base)} className={`${focus} flex h-10 items-center rounded-full px-3.5 transition-colors hover:text-white`}>{h.priser.tekst}</Link></li>
            </ul>
          </nav>
          <div className="ml-auto flex items-center gap-2.5 lg:ml-0">
            <Link href={h.login.href} className={`${focus} hidden h-10 items-center rounded-full px-5 text-[13px] font-bold text-white transition-colors hover:bg-white/10 sm:inline-flex`}>{h.login.tekst}</Link>
            {/* Marco 2026-11-26: the header button is a plain white pill with dark, centred text (no arrow circle). */}
            <Link href={til(h.cta.href, base)} className={`${focus} hidden h-10 items-center justify-center rounded-full bg-white px-5 text-center text-[15px] font-bold tracking-[-0.015em] !text-[#201613] transition-colors hover:bg-[#f7f2ee] lg:inline-flex`}>{h.cta.tekst}</Link>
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
                      {g.punkter.map((p) => <li key={p.tekst}><Link href={til(p.href, base)} onClick={() => setMobil(false)} className={`${focus} flex h-11 items-center rounded px-3 text-white/75 hover:text-white`}>{p.tekst}</Link></li>)}
                    </ul>
                  )}
                </li>
              ))}
              <li className="border-b border-white/10"><Link href={til(h.priser.href, base)} onClick={() => setMobil(false)} className={`${focus} flex h-14 items-center rounded text-[1.0625rem] font-medium text-white`}>{h.priser.tekst}</Link></li>
              <li><Link href={h.login.href} className={`${focus} flex h-14 items-center rounded text-[1.0625rem] font-medium text-white`}>{h.login.tekst}</Link></li>
            </ul>
            <div className="mt-3"><GrebBtn href={til(h.cta.href, base)} onDark className="greb-btn--full">{h.cta.tekst}</GrebBtn></div>
          </nav>
        )}
      </header>
    </>
  );
}

/* ───────────── 2 · Hero ───────────── */

const orangeTekst = "bg-[linear-gradient(90deg,#fb970a,#f8400a)] bg-clip-text !text-transparent";

// Marco 2026-11-26: the headline lines must be equally wide. Every line is scaled to the width of the first one
// (measured after the font has loaded), so the three lines stand as one block. `orange` = the line number in the
// buttons' orange gradient. A line with {ord} gets a rotating word in the orange: the size is fixed by the first
// word, longer words simply run a little further right.
function StakOverskrift({ tekst, className, orange, ord = [] }: { tekst: string; className: string; orange?: number; ord?: string[] }) {
  const ref = useRef<HTMLHeadingElement>(null);
  const linjer = tekst.split("\n");
  useEffect(() => {
    const h = ref.current;
    if (!h) return;
    const fit = () => {
      const spans = [...h.querySelectorAll<HTMLElement>("[data-linje]")];
      spans.forEach((s) => (s.style.fontSize = ""));
      const w = spans.map((s) => s.getBoundingClientRect().width);
      spans.forEach((s, i) => { if (w[i]) s.style.fontSize = `${w[0] / w[i]}em`; });
    };
    fit();
    void document.fonts?.ready.then(fit);
    addEventListener("resize", fit);
    return () => removeEventListener("resize", fit);
  }, [tekst]);
  return (
    <h1 ref={ref} aria-label={linjer.join(" ").replace("{ord}", ord[0] ?? "")} className={className}>
      {linjer.map((l, i) => {
        const [for_, efter] = l.split("{ord}");
        return (
          <span key={i} data-linje aria-hidden className={`block w-fit whitespace-nowrap ${i + 1 === orange ? orangeTekst : ""}`}>
            {for_}
            {efter !== undefined && <SkiftendeOrd ord={ord} />}
            {efter}
          </span>
        );
      })}
    </h1>
  );
}

// The rotating word: the next slides up from below every 2.5 s. Its box keeps the first word's width, so the line
// never changes size. Reduced motion: the first word stays.
function SkiftendeOrd({ ord }: { ord: string[] }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (ord.length < 2 || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setN((x) => (x + 1) % ord.length), 2500);
    return () => clearInterval(t);
  }, [ord.length]);
  return (
    <span className="relative inline-block align-bottom [clip-path:inset(-0.05em_-100vw_-0.25em_-0.1em)]">
      <span className="invisible">{ord[0]}</span>
      {ord.map((o, i) => {
        const pos = i === n ? "translate-y-0 opacity-100" : i === (n - 1 + ord.length) % ord.length ? "-translate-y-full opacity-0" : "translate-y-full opacity-0";
        return <span key={o} className={`absolute left-0 top-0 ${orangeTekst} transition-[transform,opacity] duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)] motion-reduce:transition-none ${pos}`}>{o}</span>;
      })}
    </span>
  );
}

function Hero() {
  const h = I.hero;
  const t = I.tillid;
  const ref = useRef<HTMLElement>(null);
  // Marco 2026-11-26: at the very top only the news bar, the header and the hero are visible. The hero fills the
  // rest of the screen; its offset is measured so it also fits after the news bar is closed.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const set = () => el.style.setProperty("--sk-top", `${el.offsetTop}px`);
    set();
    const ro = new ResizeObserver(set);
    if (el.parentElement) ro.observe(el.parentElement);
    addEventListener("resize", set);
    return () => { ro.disconnect(); removeEventListener("resize", set); };
  }, []);
  // Layout (Marco's reference, 2026-11-26): a very large headline that runs over the picture, text and buttons below
  // it, then reviews and three figures. The picture fills the right half out to the screen edge. The logo strip sits
  // across the bottom of the hero (phone: under the text, above the picture).
  return (
    <section ref={ref} id="top" aria-label="Hero" data-dark className="relative flex flex-col overflow-hidden text-white lg:min-h-[calc(100svh-var(--sk-top,120px))]" style={{ background: c.dark }}>
      {/* Marco 2026-11-27: the same background as the live mindforward.dk hero: the home photo, heavily blurred, under
          a brown veil, with a faint orange haze on the left. */}
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden lg:bottom-auto lg:aspect-[2752/1536] lg:[mask-image:linear-gradient(180deg,black_72%,transparent)]">
        <Image src="/img/hero-hjem.jpg" alt="" fill priority sizes="100vw" className="scale-[1.03] object-cover object-[72%_40%] lg:object-[50%_40%]" />
        <div className="absolute inset-0" style={{ backdropFilter: "blur(40px)", WebkitBackdropFilter: "blur(40px)" }} />
      </div>
      <div aria-hidden className="pointer-events-none absolute inset-0" style={{ background: "rgba(32,22,19,0.92)" }} />
      <div aria-hidden className="pointer-events-none absolute inset-0" style={{ background: "linear-gradient(90deg, rgba(232,102,74,0.075) 0%, rgba(232,102,74,0.06) 30%, rgba(232,102,74,0.025) 48%, transparent 58%)" }} />
      {/* Marco 2026-11-26: our testimonial carousel sits where the hero picture was. */}
      <div className="order-3 overflow-hidden px-5 pb-12 pt-4 lg:absolute lg:bottom-[132px] lg:left-[47%] lg:right-0 lg:top-8 lg:grid lg:place-items-center lg:p-0 lg:pr-12 lg:[container-type:size]">
        {/* Marco 2026-11-26: the carousel about 10 % bigger here (on trial; revert this commit to go back). The shared
            component is untouched; only this wrapper widens it. */}
        <div className="sk-historier contents"><HeroStories /></div>
        <style>{`@media (min-width: 1024px) { .sk-historier > div { max-width: min(420px, calc((100cqh - 120px) * 0.682)) !important; } } .sk-historier [aria-hidden="true"] > .opacity-50 { opacity: 1 !important; filter: blur(1.5px) !important; }`}</style>
      </div>
      <div className={`${wrap} relative z-10 order-1 flex flex-1 flex-col justify-center gap-5 pb-6 pt-8 lg:gap-5 lg:pb-6 lg:pt-8`}>
        <StakOverskrift tekst={h.overskrift} orange={h.orangeLinje} ord={h.ord} className={`${display} text-[clamp(2.25rem,1rem+3.2vw,3.875rem)] !font-bold !leading-[1] !tracking-[-0.01em]`} />
        <p className="max-w-[44ch] text-[1.125rem] leading-relaxed text-white/80 text-balance lg:max-w-[46%] lg:text-[1.375rem]">{h.undertekst}</p>
        <Ctas cta={h.cta} cta2={h.cta2} dark />
        {t.vis && (
          <div id="tillid" aria-label="Tillid" className="mt-1 flex flex-col gap-5 lg:mt-4 lg:gap-5">
            <div className="flex items-center gap-4">
              <ul className="flex">
                {t.billeder.map((b, i) => (
                  <li key={i} className={i ? "-ml-3" : ""}>
                    {b.startsWith("/") ? (
                      <span className="relative block size-14 overflow-hidden rounded-full bg-[#4a3a34] ring-[3px] ring-[#201613]">
                        <Image src={b} alt="" fill sizes="56px" className="scale-[1.8] object-cover object-[50%_18%]" style={{ transformOrigin: "50% 22%" }} />
                      </span>
                    ) : (
                      <span role="img" aria-label={b} className="grid size-14 place-items-center rounded-full bg-[#4a3a34] text-white/60 ring-[3px] ring-[#201613]"><Icon name="user" size={22} /></span>
                    )}
                  </li>
                ))}
              </ul>
              <div>
                {/* Stars are orange outlines until real reviews exist; `stjerner` in indhold.ts fills them (Marco 2026-11-26). */}
                <span className="flex gap-1 text-[#fb970a]" role="img" aria-label={t.stjerner ? `${t.stjerner} ud af 5 stjerner` : "Ingen anmeldelser endnu"}>{Array.from({ length: 5 }, (_, i) => <StarIcon key={i} size={18} weight={i < Math.round(t.stjerner) ? "fill" : "bold"} />)}</span>
                <p className="mt-1 text-[1.0625rem] text-white/80">{t.anmeldelser}</p>
              </div>
            </div>
            <dl className="flex gap-y-4">
              {t.tal.map((x, i) => (
                <div key={i} className={`flex flex-col pr-5 lg:pr-8 ${i ? "border-l border-white/20 pl-5 lg:pl-8" : ""}`}>
                  <dd className={`${display} order-first text-[clamp(2.25rem,1.6rem+2vw,3.5rem)] tabular-nums`}>{x.tal}</dd>
                  <dt className="text-[15px] text-white/65">{x.tekst}</dt>
                </div>
              ))}
            </dl>
          </div>
        )}
      </div>
      {t.logoer.length > 0 && (
        <div className={`${wrap} relative z-10 order-2 flex flex-col gap-2 pb-6 lg:gap-3 lg:pb-8 lg:pt-4`}>
          {/* Same build as the logo strip on mindforward.dk: small caps label, a grey line out to the edge. */}
          {t.overskrift && (
            <div className="flex items-center gap-4">
              <p className="shrink-0 text-[0.75rem] font-medium uppercase tracking-[0.12em] text-white/55">{t.overskrift}</p>
              <span aria-hidden className="h-px flex-1 bg-white/10" />
            </div>
          )}
          {/* Marco 2026-11-26: logos stand free, no pills. Real company logos are TEMPORARY in the preview (from Simple
              Icons, public/logos/midlertidig) and must be removed before anything goes live. */}
          {/* Marco 2026-11-26: logos close together, running in an endless loop (the list twice, moved by half its width).
              Hover pauses it; reduced motion keeps it still. */}
          <div aria-label="Kunder" role="region" className="sk-logobaand overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_6%,#000_94%,transparent)]">
            <div className="sk-logospor flex w-max items-center">
              {[0, 1].map((kopi) => (
                <ul key={kopi} aria-hidden={kopi === 1 || undefined} className="flex shrink-0 items-center gap-x-10 pr-10 lg:gap-x-12 lg:pr-12">
                  {t.logoer.map((l) => {
                    const demo = demoLogos.find((d) => d.name === l.navn);
                    return (
                      <li key={l.navn} className="flex h-9 shrink-0 items-center text-white [--bg:#201613] max-lg:[zoom:0.8] lg:h-10">
                        {l.src ? (
                          <span className="flex items-center gap-2">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src={l.src} alt={kopi ? "" : l.navn} style={{ height: l.h, width: l.b ?? l.h }} className="object-cover [filter:brightness(0)_invert(1)]" />
                            {l.medNavn && <span className="text-[15px] font-bold tracking-[-0.01em] lg:text-[17px]">{l.navn}</span>}
                          </span>
                        ) : demo ? <DemoLogo logo={demo} className="!text-[13px] sm:!text-[1.0625rem]" /> : <span className="text-[13px] font-semibold">{l.navn}</span>}
                      </li>
                    );
                  })}
                </ul>
              ))}
            </div>
            <style>{`.sk-logospor { animation: sk-logoer 28s linear infinite; } .sk-logobaand:hover .sk-logospor { animation-play-state: paused; } @keyframes sk-logoer { to { transform: translateX(-50%); } } @media (prefers-reduced-motion: reduce) { .sk-logospor { animation: none; } }`}</style>
          </div>
        </div>
      )}
    </section>
  );
}

/* ───────────── 4 · Problem ───────────── */

function Problem() {
  const p = I.problem;
  const icons: IconName[] = ["clock", "play", "user"]; // kursusdag, videoer, konsulenter
  return (
    <Section id="problem" n={4} navn="Problem" tone="cream" utenNr luft="py-20 lg:py-14">
      {/* Marco 2026-11-26: the heading sits at the top, flush with the top of the picture (the pill above it). */}
      <div className="grid gap-14 lg:grid-cols-[1fr_1.1fr] lg:items-start">
        <Head eyebrow={p.eyebrow} title={p.overskrift} intro={p.intro} />
        <Media label={p.billede} src={p.billedeSrc} video={p.video} poster={p.videoPoster} ratio="aspect-[16/9]" icon="sparkle" className="lg:mt-[var(--sk-pille,52px)]" />
      </div>
      {/* Marco 2026-11-26: the pain points in white cards. */}
      <ul className="mt-12 grid gap-4 sm:grid-cols-3 lg:mt-8">
        {p.punkter.map((x, i) => (
          <li key={i} className="flex flex-col gap-4 rounded-[28px] bg-white p-7 lg:p-8">
            <span className="grid size-12 place-items-center rounded-full bg-[#f7f2ee]"><Icon name={icons[i % icons.length]} size={22} /></span>
            <h3 className="mt-2 text-xl font-semibold">{x.titel}</h3>
            <p className="text-[#5a4a44]">{x.tekst}</p>
            <p className="mt-auto border-t border-black/[0.08] pt-4 text-[15px] font-semibold text-[#d9480a]">{x.konsekvens}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}

/* ───────────── 5 · Løsningen + sådan virker det ───────────── */

function Loesning() {
  const l = I.loesning;
  return (
    <Section id="loesning" n={5} navn="Løsningen + sådan virker det" tone="dark">
      <div className="grid items-center gap-14 lg:grid-cols-2">
        <div className="flex flex-col gap-10">
          <Head eyebrow={l.eyebrow} title={l.overskrift} intro={l.tekst} dark />
          <ol className="grid gap-6">
            {l.trin.map((s, i) => (
              <li key={i} className="flex gap-5 border-t border-white/15 pt-5">
                <span className={`${display} w-8 flex-none text-4xl text-[#fb970a]`}>{i + 1}</span>
                <div><h3 className="text-lg font-semibold">{s.titel}</h3><p className="text-white/65">{s.tekst}</p></div>
              </li>
            ))}
          </ol>
          <Ctas cta={l.cta} dark />
        </div>
        <Media label={l.billede} dark ratio="aspect-[4/5] lg:aspect-[4/5]" />
      </div>
    </Section>
  );
}

/* ───────────── 6 · Udtalelser ───────────── */

export type Citat = { citat: string; navn: string; stilling: string; firma: string };

export function CitatKort({ q }: { q: Citat }) {
  return (
    <figure className="flex h-full flex-col gap-8 rounded-[28px] bg-[#f7f2ee] p-8">
      <blockquote className="text-xl font-medium leading-snug">“{q.citat}”</blockquote>
      <figcaption className="mt-auto flex items-center gap-4">
        <span className="grid size-14 flex-none place-items-center rounded-full bg-[#efe7e1] text-[#5a4a44]" role="img" aria-label="Foto"><Icon name="user" size={22} /></span>
        <span><span className="block font-semibold">{q.navn}</span><span className="block text-sm text-[#5a4a44]">{q.stilling}, {q.firma}</span></span>
      </figcaption>
    </figure>
  );
}

function Udtalelser() {
  const u = I.udtalelser;
  return (
    <Section id="udtalelser" n={6} navn="Udtalelser">
      <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
        <Head eyebrow={u.eyebrow} title={u.overskrift} />
        <TextLink href={u.link.href}>{u.link.tekst}</TextLink>
      </div>
      <ul className="mt-14 grid gap-4 lg:grid-cols-3">
        {u.citater.map((q, i) => <li key={i}><CitatKort q={q} /></li>)}
      </ul>
    </Section>
  );
}

/* ───────────── 7 · Funktioner ───────────── */

function Funktioner() {
  const f = I.funktioner;
  const icons: IconName[] = ["user", "form", "check", "chart", "bell", "mobile"]; // matcher punkterne i indhold.ts
  return (
    <Section id="funktioner" n={7} navn="Funktioner" tone="cream">
      <Head eyebrow={f.eyebrow} title={f.overskrift} />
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

/* ───────────── 8 · Demo / øvemiljø ───────────── */

function Demo() {
  const d = I.demo;
  const [tab, setTab] = useState(0);
  const id = useId();
  return (
    <Section id="demo" n={8} navn="Demo / øvemiljø">
      <Head eyebrow={d.eyebrow} title={d.overskrift} center />
      <div role="tablist" aria-label="Demo" className="mx-auto mt-10 flex w-fit flex-wrap justify-center gap-1 rounded-full bg-[#f7f2ee] p-1">
        {d.faner.map((f, i) => (
          <button key={f} type="button" role="tab" id={`${id}-t${i}`} aria-selected={tab === i} aria-controls={`${id}-p`} onClick={() => setTab(i)}
            className={`${focus} h-10 rounded-full px-5 text-sm font-semibold transition-colors ${tab === i ? "bg-[#201613] text-white" : "text-[#5a4a44] hover:text-[#201613]"}`}>{f}</button>
        ))}
      </div>
      <div role="tabpanel" id={`${id}-p`} aria-labelledby={`${id}-t${tab}`} className="mt-8">
        {tab === 0 ? <Media label={d.demo} ratio="aspect-[16/9]" icon="play" /> : (
          <div className="grid gap-4 md:grid-cols-2">
            <div className="flex flex-col gap-3"><span className="text-sm font-semibold text-[#5a4a44]">{d.foer}</span><Media label={d.foer} ratio="aspect-[4/3]" icon="minus" /></div>
            <div className="flex flex-col gap-3"><span className="text-sm font-semibold text-[#d9480a]">{d.efter}</span><Media label={d.efter} ratio="aspect-[4/3]" icon="check" /></div>
          </div>
        )}
      </div>
      <div className="mt-10 flex justify-center"><Ctas cta={d.cta} /></div>
    </Section>
  );
}

/* ───────────── 9 · Priser ───────────── */

export function Priser() {
  const p = I.priser;
  return (
    <Section id="priser" n={9} navn="Priser" tone="cream">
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
      <div className="mt-8 flex flex-col items-center gap-3 text-center">
        <p className="text-sm text-[#5a4a44]">{p.vilkaar}</p>
        <TextLink href={p.link.href}>{p.link.tekst}</TextLink>
      </div>
    </Section>
  );
}

/* ───────────── 10 · Spørgsmål og svar ───────────── */

export function Accordion({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);
  const id = useId();
  return (
    <ul className="rounded-[28px] bg-white px-6">
      {items.map((it, i) => (
        <li key={i} className="border-b border-black/[0.08] last:border-0">
          <h3>
            <button type="button" id={`${id}-q${i}`} aria-expanded={open === i} aria-controls={`${id}-a${i}`} onClick={() => setOpen(open === i ? null : i)}
              className={`${focus} flex w-full items-center justify-between gap-6 rounded py-5 text-left text-lg font-semibold`}>
              {it.q}<Icon name={open === i ? "minus" : "plus"} size={20} />
            </button>
          </h3>
          <div id={`${id}-a${i}`} role="region" aria-labelledby={`${id}-q${i}`} hidden={open !== i} className="pb-5 text-[#5a4a44]">{it.a}</div>
        </li>
      ))}
    </ul>
  );
}

function Faq() {
  const f = I.faq;
  return (
    <Section id="faq" n={10} navn="Spørgsmål og svar">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr]">
        <Head eyebrow={f.eyebrow} title={f.overskrift} />
        <div className="rounded-[28px] bg-[#f7f2ee] p-2"><Accordion items={f.spoergsmaal} /></div>
      </div>
    </Section>
  );
}

/* ───────────── 11 · Afsluttende CTA ───────────── */

export function SlutCta({ base = "" }: { base?: string }) {
  const s = I.slutCta;
  return (
    <section id="kontakt" aria-label="Afsluttende handling" className="relative scroll-mt-20 bg-white px-5 pb-10 pt-12 sm:px-[3.5vw]">
      <Nr n={11} navn="Afsluttende CTA" />
      <div data-dark className="relative overflow-hidden rounded-[36px] px-6 py-20 text-center text-white sm:px-12 lg:py-28" style={{ background: c.dark }}>
        <div aria-hidden className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(55% 70% at 50% 120%, rgba(248,64,10,0.35), transparent 70%)" }} />
        <div className="relative mx-auto flex max-w-[48rem] flex-col items-center gap-7">
          <h2 className={`${display} text-[clamp(2.5rem,1.6rem+3.5vw,5rem)] text-balance`}>{s.overskrift}</h2>
          <p className="max-w-[48ch] text-lg text-white/75">{s.tekst}</p>
          <Ctas cta={s.cta} cta2={{ ...s.cta2, href: til(s.cta2.href, base) }} dark center />
          <p className="flex items-center gap-2 text-sm text-white/60"><Icon name="shield" size={18} />{s.tillid}</p>
        </div>
      </div>
    </section>
  );
}

/* ───────────── 12 · Footer med nyhedsbrev ───────────── */

function NyhedsbrevForm() {
  const n = I.footer.nyhedsbrev;
  const [mail, setMail] = useState("");
  const [state, setState] = useState<"idle" | "error" | "loading" | "done">("idle");
  // Preview only: shows the states (error, loading, success) without sending anything.
  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mail)) return setState("error");
    setState("loading");
    setTimeout(() => setState("done"), 700);
  }
  if (state === "done") return <p role="status" className="flex items-center gap-3 text-lg font-semibold"><span className="grid size-9 place-items-center rounded-full bg-[#fb970a] text-[#201613]"><Icon name="check" size={18} /></span>{n.tak}</p>;
  return (
    <form onSubmit={submit} noValidate className="flex flex-col gap-2">
      <label htmlFor="sk-mail" className="sr-only">Din mail</label>
      <div className="flex flex-col gap-2 sm:flex-row">
        <input id="sk-mail" type="email" autoComplete="email" placeholder="Din mail" value={mail} onChange={(e) => { setMail(e.target.value); if (state === "error") setState("idle"); }}
          aria-invalid={state === "error"} aria-describedby="sk-mail-fejl sk-mail-note"
          className={`${focus} h-[52px] min-w-0 flex-1 rounded-full bg-white/10 px-6 text-base text-white placeholder:text-white/45 ring-1 ${state === "error" ? "ring-[#ff8a70]" : "ring-white/15"}`} />
        <GrebBtn disabled={state === "loading"} onDark>{state === "loading" ? "Sender…" : n.knap}</GrebBtn>
      </div>
      <p id="sk-mail-fejl" role="alert" className="min-h-5 px-6 text-sm font-medium text-[#ff8a70]">{state === "error" ? "Skriv en gyldig mail, fx navn@firma.dk." : ""}</p>
      <p id="sk-mail-note" className="px-6 text-sm text-white/50">{n.privatliv}</p>
    </form>
  );
}

export function Footer({ base = "" }: { base?: string }) {
  const f = I.footer;
  return (
    <footer data-nr="footer" data-dark className="relative pt-16 text-white" style={{ background: c.dark }}>
      <Nr n={12} navn="Footer med nyhedsbrev" dark />
      <div className={`${wrap} grid gap-8 border-b border-white/10 pb-14 lg:grid-cols-2 lg:items-center`}>
        <div><h2 className="text-2xl font-semibold">{f.nyhedsbrev.overskrift}</h2><p className="mt-1 text-white/65">{f.nyhedsbrev.tekst}</p></div>
        <NyhedsbrevForm />
      </div>
      <div className={`${wrap} grid gap-12 pt-14 lg:grid-cols-[1.2fr_3fr]`}>
        <div className="flex flex-col gap-6">
          <MindforwardLogo size={30} />
          <p className="max-w-[32ch] text-white/65">{f.beskrivelse}</p>
          <address className="grid gap-1.5 not-italic text-white/80">
            <a href={`tel:${f.kontakt.telefon.replace(/\s/g, "")}`} className={`${focus} flex items-center gap-2 rounded hover:text-white`}><Icon name="phone" size={16} />{f.kontakt.telefon}</a>
            <a href={`mailto:${f.kontakt.mail}`} className={`${focus} flex items-center gap-2 rounded hover:text-white`}><Icon name="mail" size={16} />{f.kontakt.mail}</a>
            <span className="flex items-center gap-2"><Icon name="globe" size={16} />{f.kontakt.adresse}</span>
          </address>
          <ul className="flex gap-2">
            {f.sociale.map((s) => {
              const Ikon = sociale[s.ikon as keyof typeof sociale];
              return <li key={s.tekst}><Link href={s.href} aria-label={s.tekst} className={`${focus} grid size-10 place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20`}>{Ikon ? <Ikon size={18} weight="fill" /> : s.tekst}</Link></li>;
            })}
          </ul>
        </div>
        <nav aria-label="Footer" className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:grid-cols-6">
          {f.kolonner.map((k) => (
            <div key={k.titel}><h2 className="text-sm font-semibold text-white">{k.titel}</h2><ul className="mt-4 grid gap-2.5">{k.links.map((l) => <li key={l.tekst}><Link href={til(l.href, base)} className={`${focus} rounded text-[15px] text-white/60 transition-colors hover:text-white`}>{l.tekst}</Link></li>)}</ul></div>
          ))}
        </nav>
      </div>
      <div className={`${wrap} mt-16 flex flex-col items-start justify-between gap-4 border-t border-white/10 py-8 text-sm text-white/55 md:flex-row md:items-center`}>
        <p>© {f.aar} {f.firma} · {f.cvr}</p>
        <a href="#" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }); }}
          className={`${focus} inline-flex h-9 items-center gap-1.5 rounded-full bg-white/10 px-3.5 font-semibold text-white hover:bg-white/15`}><Icon name="chevronDown" size={15} className="rotate-180" />Til toppen</a>
      </div>
    </footer>
  );
}

/* ───────────── shared page frame ───────────── */

export function Ramme({ children }: { children: ReactNode }) {
  return (
    <div className="skabelon">
      <style>{`
        /* The site footer is replaced by the template's own footer. */
        body:has(.skabelon) > footer:not([data-nr]) { display: none !important; }
        /* Headings on brown surfaces stay white (the site's heading colour would make them brown on brown). */
        .skabelon [data-dark] :is(h1, h2, h3) { color: #fff !important; }
        .skabelon .sk-pop { animation: sk-in .2s cubic-bezier(.16,1,.3,1); }
        @keyframes sk-in { from { opacity: 0; transform: translateY(-4px); } }
        @media (prefers-reduced-motion: reduce) { .skabelon .sk-pop { animation: none; } }
      `}</style>
      {children}
    </div>
  );
}

/* ───────────── front page ───────────── */

export function Skabelon() {
  return (
    <Ramme>
      <Header />
      {I.hero.vis && <Hero />}
      {I.problem.vis && <Problem />}
      {I.loesning.vis && <Loesning />}
      {I.udtalelser.vis && <Udtalelser />}
      {I.funktioner.vis && <Funktioner />}
      {I.demo.vis && <Demo />}
      {I.priser.vis && <Priser />}
      {I.faq.vis && <Faq />}
      {I.slutCta.vis && <SlutCta />}
      <Footer />
    </Ramme>
  );
}

