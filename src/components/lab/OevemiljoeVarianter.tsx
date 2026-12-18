"use client";

// Øvemiljøet, three versions (Marco 2026-11-10: "virkelig grim … 3 versioner … placeholders i boksene … leg med
// venstre højre placering"). Same approved copy in all three; screenshots of the øvemiljø are placeholders for now.
// A · Billede venstre: dark band, big screenshot box left, label + heading + text + three steps right.
// B · Tekst venstre, kort højre: light, heading and steps left, a tall card right with screenshot, score and feedback.
// C · Delt i tre: light, centred heading, then step cards left and right of a big screenshot in the middle.
import { useEffect, useRef, useState } from "react";
import { ArrowUpIcon } from "@phosphor-icons/react";
import { GrebBtn } from "@/components/ui/GrebBtn";
import { copy } from "@/lib/versionCopy";
import { appLinks } from "@/lib/app";
import { Icon } from "@/components/ui/Icon";
import { Ph } from "@/components/lab/Forside2";
import { OevemiljoeSkaerm } from "@/components/lab/Oevelse";
import { SectionLabel } from "@/components/ui/SectionLabel";

const c = { ink: "#201613", cta: "linear-gradient(90deg, #fb970a, #f8400a)" /* M logo gradient, Marco 2026-11-23 */, muted: "#6b625d", coral: "#e8664a", coralText: "#b8452c", page: "#f5f2ef", dark: "#201613", line: "rgba(32,22,19,0.1)" };
const wrap = "w-full px-5 sm:px-[3.5vw]";
const head = "font-[family-name:var(--font-geist)] !font-semibold tracking-[-0.045em]";
const h2 = `${head} text-[clamp(2.25rem,1.4rem+2.6vw,3.5rem)] leading-[1.143]`;
const HEAD = "Øv på dine egne opgaver";
const PARA = "Du lærer ikke AI ved at se video. Derfor slutter hver lektion med en opgave i øvemiljøet, hvor du skriver prompten selv og får feedback med det samme.";
const steps = [
  { n: "01", icon: "mail" as const, t: "En opgave fra din hverdag", d: "Mails, referater og tilbud, som dem du laver i forvejen." },
  { n: "02", icon: "form" as const, t: "Du skriver prompten selv", d: "Du lærer ved at gøre det, ikke ved at se på." },
  { n: "03", icon: "chart" as const, t: "Score og feedback med det samme", d: "Du ser, hvad der virkede, og hvad du kan gøre bedre." },
];

function Label({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return <SectionLabel light={light}>{children}</SectionLabel>;
}
function Pill({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <GrebBtn href={href} onDark>{children}</GrebBtn>
  );
}
function Score({ dark = false, live = false }: { dark?: boolean; live?: boolean }) {
  // live (preview 2026-11-25, /impeccable animate): the score counts up from 0 when the card comes into view, so the
  // "feedback med det samme" promise is seen happening. Reduced motion and no-JS show 86 straight away.
  const ref = useRef<HTMLParagraphElement>(null);
  const [n, setN] = useState(86);
  useEffect(() => {
    const el = ref.current;
    if (!live || !el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setN(0);
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now(), dur = 1100;
      const step = (t: number) => { const k = Math.min(1, (t - t0) / dur); setN(Math.round(86 * (1 - Math.pow(1 - k, 3)))); if (k < 1) raf = requestAnimationFrame(step); };
      raf = requestAnimationFrame(step);
    }, { threshold: 0.6 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [live]);
  return (
    <div className={`rounded-[16px] p-5 ${dark ? "bg-white/[0.06]" : "bg-white"}`}>
      <p className={`text-[0.875rem] ${dark ? "text-white/60" : ""}`} style={dark ? undefined : { color: c.muted }}>Din score</p>
      <p ref={ref} className="mt-1 flex items-baseline gap-1"><span className={`${head} text-[3rem] leading-none tabular-nums`} style={{ color: dark ? "#fff" : c.ink }} aria-label="86">{n}</span><span className={`text-[0.875rem] ${dark ? "text-white/60" : ""}`} style={dark ? undefined : { color: c.muted }}>/ 100</span></p>
      <p className={`mt-3 flex items-start gap-2 text-[0.875rem] leading-snug ${dark ? "text-white/80" : ""}`} style={dark ? undefined : { color: c.ink }}>{live ? <ArrowUpIcon size={14} weight="bold" aria-hidden className="mt-[3px] shrink-0" style={{ color: c.coral }} /> : <span style={{ color: c.coral }}>↑</span>}Sig også, hvorfor leveringen er forsinket.</p>
    </div>
  );
}

/* A · Billede venstre (dark) */
export function A() {
  return (
    <section id="saadan" className="py-[120px]" style={{ background: c.dark }}>
      <div className={`${wrap} grid items-center gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-[6vw]`}>
        <div className="relative overflow-hidden rounded-[32px]">
          <Ph label="Skærmbillede: øvemiljøet med en opgave og en prompt" size="1600 × 1200 px" className="aspect-[4/3] w-full" />
          <div className="absolute bottom-5 left-5 w-[15rem] max-w-[calc(100%-2.5rem)]"><Score /></div>
        </div>
        <div>
          <Label light>Øvemiljøet</Label>
          <h2 className={`${h2} mt-4 max-w-[12ch] text-white`}>{HEAD}</h2>
          <p className="mt-6 max-w-[30rem] text-[1rem] leading-6 text-white/70">{PARA}</p>
          <ol className="mt-10 grid gap-6">
            {steps.map((s) => (
              <li key={s.n} className="grid grid-cols-[2.5rem_1fr] gap-4 border-t pt-6" style={{ borderColor: "rgba(255,255,255,0.12)" }}>
                <span className="text-[0.875rem] font-semibold" style={{ color: c.coral }}>{s.n}</span>
                <div><p className="text-[1.125rem] font-semibold text-white">{s.t}</p><p className="mt-1 text-[0.9375rem] leading-6 text-white/60">{s.d}</p></div>
              </li>
            ))}
          </ol>
          <div className="mt-10"><Pill href={appLinks.startBusiness}>Prøv øvemiljøet</Pill></div>
        </div>
      </div>
    </section>
  );
}

/* B · Tekst venstre, kort højre (light) */
export function B({ cta = "Prøv øvemiljøet", liv = false, skarp = false }: { cta?: string; liv?: boolean; skarp?: boolean } = {}) {
  return (
    <section id="saadan" className="py-[120px]">
      <div className={`${wrap} grid items-stretch gap-6 lg:grid-cols-[1fr_1.2fr]`}>
        <div className="flex flex-col rounded-[32px] p-8 sm:p-10" style={{ background: c.dark }}>
          <Label light>Øvemiljøet</Label>
          <h2 className={`${h2} mt-4 max-w-[12ch] text-white`}>{copy("oev.h2", HEAD, skarp)}</h2>
          <p className="mt-6 max-w-[28rem] text-[1rem] leading-6 text-white/70">{PARA}</p>
          {/* Marco 2026-11-24: the steps follow the text and fill the card, instead of leaving a hole in the middle. */}
          <ul className="mt-10 grid flex-1 content-end gap-3">
            {steps.map((s) => (
              <li key={s.n} className="flex items-start gap-4 rounded-[16px] bg-white/[0.06] p-5">
                <span className="grid size-10 shrink-0 place-items-center rounded-full" style={{ background: c.cta, color: "#fff" }}><Icon name={s.icon} size={16} /></span>
                <span>
                  <span className="block text-[1rem] font-semibold text-white">{s.t}</span>
                  <span className="mt-1 block text-[0.9375rem] leading-6 text-white/60">{s.d}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
        <div className="grid gap-6">
          <div data-mind="peek" data-mind-react={liv ? "surprise" : undefined} className="overflow-hidden rounded-[32px] p-3" style={{ background: "#ece4df" }}>
            {/* The øvemiljø screen (task, the learner's prompt, the AI's answer); the score sits in its own card below. */}
            <OevemiljoeSkaerm n={999} step={1} className="rounded-[20px]" />
          </div>
          <div className="grid gap-6 sm:grid-cols-2">
            <Score live={liv} />
            <div className="flex flex-col justify-between rounded-[16px] bg-white p-5">
              <p className="text-[0.875rem]" style={{ color: c.muted }}>Øv i det værktøj, I bruger</p>
              <div className="mt-4 flex gap-2">
                {["ChatGPT", "Copilot", "Claude"].map((t) => <span key={t} className="rounded-full px-3 py-1.5 text-[0.8125rem] font-semibold" style={{ background: c.page, color: c.ink }}>{t}</span>)}
              </div>
              <div className="mt-6"><Pill href={appLinks.startBusiness}>{cta}</Pill></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* C · Delt i tre (light): centred heading; steps left and right of a big screenshot */
export function C() {
  const card = (s: (typeof steps)[number]) => (
    <li key={s.n} className="flex flex-col rounded-[24px] bg-white p-7">
      <span className="grid size-11 place-items-center rounded-full" style={{ background: c.page, color: c.ink }}><Icon name={s.icon} size={17} /></span>
      <p className={`${head} mt-10 text-[1.375rem] leading-7 tracking-[-0.5px]`} style={{ color: c.ink }}>{s.t}</p>
      <p className="mt-2 text-[0.9375rem] leading-6" style={{ color: c.muted }}>{s.d}</p>
    </li>
  );
  return (
    <section id="saadan" className="py-[120px]">
      <div className={wrap}>
        <div className="flex flex-col items-center text-center">
          <Label>Øvemiljøet</Label>
          <h2 className={`${h2} mt-4 max-w-[14ch]`} style={{ color: c.ink }}>{HEAD}</h2>
          <p className="mt-5 max-w-[34rem] text-[1rem] leading-6" style={{ color: c.muted }}>{PARA}</p>
        </div>
        <div className="mt-14 grid gap-5 lg:grid-cols-[1fr_2fr_1fr]">
          <ul className="grid gap-5">{card(steps[0])}{card(steps[1])}</ul>
          <div className="relative overflow-hidden rounded-[32px]">
            <Ph label="Skærmbillede: øvemiljøet i ChatGPT, Copilot eller Claude" size="1600 × 1100 px" className="h-full min-h-[22rem] w-full" />
            <div className="absolute right-5 top-5 w-[15rem]"><Score /></div>
          </div>
          <ul className="grid gap-5">
            {card(steps[2])}
            <li className="flex flex-col justify-between rounded-[24px] p-7" style={{ background: c.dark }}>
              <p className={`${head} text-[1.375rem] leading-7 tracking-[-0.5px] text-white`}>Prøv en opgave selv</p>
              <div className="mt-8"><Pill href={appLinks.startBusiness}>Kom i gang</Pill></div>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
