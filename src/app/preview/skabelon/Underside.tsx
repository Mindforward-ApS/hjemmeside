"use client";

// One frame for every subpage of the template: the template's header, a dark top with the page's headline, the
// page's blocks (from sider.ts), the final CTA and the footer. In-page links point back to the front page.

import { useState, type ReactNode } from "react";
import { Icon, type IconName } from "@/components/ui/Icon";
import { GrebBtn } from "@/components/ui/GrebBtn";
import { CitatKort, Ctas, Footer, Head, Header, Media, Priser, Ramme, Section, SlutCta, display, focus, wrap, Accordion } from "./Skabelon";
import { indhold as I } from "./indhold";
import type { Blok, Side } from "./sider";

const base = "/preview/skabelon";

export function SideTop({ eyebrow, overskrift, intro, cta = false }: { eyebrow: string; overskrift: string; intro: string; cta?: boolean }) {
  return (
    <section data-dark aria-label={eyebrow} className="relative overflow-hidden bg-[#201613] text-white">
      <div aria-hidden className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(60% 60% at 85% 0%, rgba(248,64,10,0.16), transparent 70%)" }} />
      <div className={`${wrap} relative flex flex-col gap-6 pb-20 pt-16 lg:pb-24 lg:pt-24`}>
        <span className="inline-flex self-start rounded-full border border-white/20 px-3.5 py-1 text-[13px] font-semibold text-white/80">{eyebrow}</span>
        <h1 className={`${display} whitespace-pre-line text-[clamp(2.5rem,1.5rem+4vw,4.75rem)] !font-bold !leading-[1] !tracking-[-0.01em]`}>{overskrift}</h1>
        <p className="max-w-[56ch] text-balance text-[1.125rem] leading-relaxed text-white/80 lg:text-[1.25rem]">{intro}</p>
        {cta && <div className="pt-2"><Ctas cta={I.hero.cta} cta2={I.hero.cta2} dark /></div>}
      </div>
    </section>
  );
}

function Check({ on }: { on: boolean | string }) {
  if (typeof on === "string") return <span className="text-sm font-medium">{on}</span>;
  return on
    ? <span className="inline-grid size-7 place-items-center rounded-full bg-[#fb970a]/15 text-[#d9480a]"><Icon name="check" size={16} label="Med" /></span>
    : <span className="inline-grid size-7 place-items-center text-black/25"><Icon name="minus" size={16} label="Ikke med" /></span>;
}

function Kontaktform() {
  const [state, setState] = useState<"idle" | "error" | "loading" | "done">("idle");
  // Preview only: shows the states without sending anything.
  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    if (!String(f.get("navn")).trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(f.get("mail")))) return setState("error");
    setState("loading");
    setTimeout(() => setState("done"), 700);
  }
  const felt = `${focus} h-[52px] w-full rounded-2xl bg-white px-5 text-base ring-1 ring-black/10`;
  if (state === "done") return <p role="status" className="flex items-center gap-3 rounded-[28px] bg-white p-8 text-lg font-semibold"><span className="grid size-9 place-items-center rounded-full bg-[#fb970a] text-[#201613]"><Icon name="check" size={18} /></span>Tak. Vi vender tilbage inden for én hverdag.</p>;
  return (
    <form onSubmit={submit} noValidate className="grid gap-4 rounded-[28px] bg-[#f7f2ee] p-6 sm:p-8">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-1.5 text-sm font-semibold">Navn<input name="navn" id="k-navn" autoComplete="name" className={felt} /></label>
        <label className="grid gap-1.5 text-sm font-semibold">Arbejdsmail<input name="mail" id="k-mail" type="email" autoComplete="email" className={felt} /></label>
        <label className="grid gap-1.5 text-sm font-semibold">Virksomhed<input name="firma" id="k-firma" autoComplete="organization" className={felt} /></label>
        <label className="grid gap-1.5 text-sm font-semibold">Antal medarbejdere
          <select name="antal" id="k-antal" className={felt} defaultValue="">
            <option value="" disabled>Vælg</option><option>1–9</option><option>10–49</option><option>50–249</option><option>250–999</option><option>1.000+</option>
          </select>
        </label>
      </div>
      <label className="grid gap-1.5 text-sm font-semibold">Hvad vil I gerne have hjælp til?<textarea name="besked" id="k-besked" rows={4} className={`${felt} h-auto py-3`} /></label>
      <p role="alert" className="min-h-5 text-sm font-medium text-[#c0392b]">{state === "error" ? "Skriv dit navn og en gyldig mail, fx navn@firma.dk." : ""}</p>
      <div><GrebBtn disabled={state === "loading"}>{state === "loading" ? "Sender…" : "Book en demo"}</GrebBtn></div>
    </form>
  );
}

function BlokVisning({ b, n }: { b: Blok; n: number }) {
  switch (b.type) {
    case "tekst": {
      const dark = b.tone === "dark";
      return (
        <Section id={b.id ?? `blok-${n}`} n={n} navn={b.eyebrow ?? ""} tone={b.tone} utenNr>
          <div className="grid items-center gap-14 lg:grid-cols-2">
            <div className="flex flex-col gap-8">
              <Head eyebrow={b.eyebrow} title={b.overskrift} intro={b.tekst} dark={dark} />
              {b.punkter && <ul className="grid gap-3">{b.punkter.map((x) => <li key={x} className="flex items-center gap-3 text-lg"><span className="grid size-7 place-items-center rounded-full bg-[#fb970a] text-[#201613]"><Icon name="check" size={16} /></span>{x}</li>)}</ul>}
            </div>
            {b.billede && <Media label={b.billede} dark={dark} icon="sparkle" ratio="aspect-[4/3]" />}
          </div>
        </Section>
      );
    }
    case "punkter":
      return (
        <Section id={b.id ?? `blok-${n}`} n={n} navn={b.eyebrow ?? ""} tone={b.tone} utenNr>
          <Head eyebrow={b.eyebrow} title={b.overskrift} intro={b.intro} />
          <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {b.punkter.map((x) => (
              <li key={x.titel} className={`flex flex-col gap-4 rounded-[28px] p-7 ${b.tone === "cream" ? "bg-white" : "bg-[#f7f2ee]"}`}>
                <span className={`grid size-12 place-items-center rounded-full ${b.tone === "cream" ? "bg-[#f7f2ee]" : "bg-white"}`}><Icon name={(x.ikon ?? "sparkle") as IconName} size={22} /></span>
                <h3 className="mt-2 text-xl font-semibold">{x.titel}</h3>
                <p className="text-[#5a4a44]">{x.tekst}</p>
              </li>
            ))}
          </ul>
        </Section>
      );
    case "trin":
      return (
        <Section id={b.id ?? `blok-${n}`} n={n} navn={b.eyebrow ?? ""} tone={b.tone} utenNr>
          <Head eyebrow={b.eyebrow} title={b.overskrift} />
          <ol className="mt-14 grid gap-8 md:grid-cols-3">
            {b.trin.map((t, i) => (
              <li key={t.titel} className="flex flex-col gap-3 border-t border-black/15 pt-6">
                <span className={`${display} text-5xl text-[#fb970a]`}>{i + 1}</span>
                <h3 className="text-xl font-semibold">{t.titel}</h3>
                <p className="text-[#5a4a44]">{t.tekst}</p>
              </li>
            ))}
          </ol>
        </Section>
      );
    case "faq":
      return (
        <Section id={b.id ?? `blok-${n}`} n={n} navn="FAQ" tone={b.tone} utenNr>
          <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr]">
            <Head eyebrow={b.eyebrow} title={b.overskrift} />
            <div className="rounded-[28px] bg-[#f7f2ee] p-2"><Accordion items={b.spoergsmaal} /></div>
          </div>
        </Section>
      );
    case "priser":
      return <Priser />;
    case "sammenligning":
      return (
        <Section id={`blok-${n}`} n={n} navn="Sammenligning" utenNr>
          <Head title={b.overskrift} />
          <div className="mt-10 overflow-x-auto rounded-[28px] bg-[#f7f2ee]">
            <table className="w-full min-w-[36rem] text-left">
              <thead><tr className="border-b border-black/10"><th scope="col" className="p-5 font-semibold">Med i pakken</th>{b.kolonner.map((k) => <th key={k} scope="col" className="p-5 text-center font-semibold">{k}</th>)}</tr></thead>
              <tbody>{b.raekker.map((r) => <tr key={r.titel} className="border-b border-black/[0.06] last:border-0"><th scope="row" className="p-5 font-normal text-[#5a4a44]">{r.titel}</th>{r.vaerdier.map((v, j) => <td key={j} className="p-5 text-center"><Check on={v} /></td>)}</tr>)}</tbody>
            </table>
          </div>
        </Section>
      );
    case "kontakt": {
      const k = I.footer.kontakt;
      return (
        <Section id="kontaktform" n={n} navn="Kontakt" utenNr>
          <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
            <div className="flex flex-col gap-6">
              <Head title={"Book en demo\neller skriv til os"} intro="Fortæl lidt om jer, så viser vi, hvordan Mindforward ser ud for jeres branche." />
              <dl className="grid gap-4 text-lg">
                <div><dt className="text-sm font-semibold uppercase tracking-[0.1em] text-[#5a4a44]">Telefon</dt><dd className="font-semibold">{k.telefon}</dd></div>
                <div><dt className="text-sm font-semibold uppercase tracking-[0.1em] text-[#5a4a44]">Mail</dt><dd className="font-semibold">{k.mail}</dd></div>
              </dl>
            </div>
            <Kontaktform />
          </div>
        </Section>
      );
    }
    case "udtalelser":
      return (
        <Section id="udtalelser" n={n} navn="Udtalelser" tone="cream" utenNr>
          <Head eyebrow="Udtalelser" title={I.udtalelser.overskrift} />
          <ul className="mt-14 grid gap-4 lg:grid-cols-3">{I.udtalelser.citater.map((q, i) => <li key={i}><CitatKort q={q} /></li>)}</ul>
        </Section>
      );
  }
}

export function Underside({ side, children }: { side: Side; children?: ReactNode }) {
  return (
    <Ramme>
      <Header base={base} />
      <SideTop eyebrow={side.eyebrow} overskrift={side.overskrift} intro={side.intro} cta={side.cta} />
      {side.blokke.map((b, i) => <BlokVisning key={i} b={b} n={i + 1} />)}
      {children}
      <SlutCta base={base} />
      <Footer base={base} />
    </Ramme>
  );
}
