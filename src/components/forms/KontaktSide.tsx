"use client";

import { LiveMind } from "@/components/mind/LiveMind";
import { copy } from "@/lib/versionCopy";
import Image from "next/image";
import { CheckIcon } from "@phosphor-icons/react/dist/ssr";
import { useActionState } from "react";
import { contactAction, type FormState } from "@/lib/actions";
import { GrebBtn } from "@/components/ui/GrebBtn";

// Contact section on the front page and the /kontakt page (Marco 2026-11-23): heading and intro top left, three promises and Marco's card bottom left, the form
// in a soft panel on the right with topic checkboxes. Same type scale and container as the price section.
const ink = "#0f0d0c";
const muted = "#4a4440";
const topics = ["AI-kursus til holdet", "Pilotforløb", "Priser og tilbud", "Demo af platformen", "Enterprise-aftale", "Andet"];
const promises = ["Svar inden for 1 hverdag", "Data i EU med databehandleraftale", "Ingen binding, I kan stoppe, når I vil"];
// The section has a warm background with soft glows in the M logo's colours (Marco 2026-11-23, not plain white).
const input = "w-full rounded-[10px] border px-3.5 text-[0.9375rem] outline-none transition placeholder:text-[#6b625d] focus:border-[#f8400a] focus:ring-2 focus:ring-[#f8400a]/20";

export function KontaktSide({ heading: H = "h1", id, stjerne = false, glad = false }: { heading?: "h1" | "h2"; id?: string; stjerne?: boolean; glad?: boolean } = {}) {
  const [state, action, pending] = useActionState<FormState, FormData>(contactAction, { ok: false });
  const e = state.errors ?? {};
  const err = (n: "name" | "email" | "message") => e[n] && <p id={`k-${n}-err`} className="mt-1.5 text-[0.8125rem]" style={{ color: "#b8452c" }}>{e[n]}</p>;
  return (
    <section id={id} className="py-[100px]" style={{ backgroundColor: "#fbf1e8", backgroundImage: "radial-gradient(55% 65% at 88% 18%, rgba(251,151,10,0.22), transparent 70%), radial-gradient(45% 55% at 8% 92%, rgba(248,64,10,0.12), transparent 70%)" }}>
      <div className="grid w-full grid-cols-1 gap-12 px-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] lg:gap-x-20 sm:px-[3.5vw]">
        <div className="flex min-w-0 flex-col">
          <H className="font-semibold leading-[1.05] tracking-[-0.03em] text-[clamp(2.25rem,1.6rem+1.8vw,3rem)]" style={{ color: ink }}>Lad os tage en snak</H>
          <p className="mt-4 max-w-[26rem] text-[1rem] leading-6" style={{ color: muted }}>Fortæl lidt om jeres hold, og hvad I gerne vil blive bedre til med AI. Så vender jeg tilbage.</p>
          {/* Marco 2026-11-23: the promises sit right under the intro; Marco's card stays at the bottom. */}
          <ul className="mt-8 grid gap-3">
              {promises.map((t) => (
                <li key={t} className="flex items-center gap-3 text-[1rem]" style={{ color: muted }}>
                  <CheckIcon size={16} weight="bold" aria-hidden className="shrink-0" style={{ color: "#f8400a" }} />
                  {t}
                </li>
              ))}
          </ul>
          {/* Marco 2026-11-23 ("mere indbydende"): a bigger photo and a short greeting, so it feels like writing to a person. */}
          <figure className="mt-10 max-w-[28rem] rounded-[18px] border p-6 lg:mt-auto lg:mb-6" style={{ borderColor: "rgba(31,22,17,0.06)", background: "#fff", boxShadow: "0 18px 40px -28px rgba(31,22,17,0.35)" }}>
            <blockquote className="text-[1.125rem] leading-[1.5]" style={{ color: ink }}>„Jeg læser selv alle beskeder og svarer inden for en hverdag. Skriv bare løs, også hvis I kun er nysgerrige.“</blockquote>
            <figcaption className="mt-5 flex items-center gap-4">
              <Image src="/img/marco-2.jpg" alt="Marco Nielsen" width={72} height={72} className="size-[72px] rounded-full object-cover ring-1 ring-[#0f0d0c]" />
              <div>
                <p className="text-[1.0625rem] font-medium" style={{ color: ink }}>Marco Nielsen</p>
                <p className="text-[0.9375rem]" style={{ color: muted }}>{copy("kontakt.titel", "Founder og Succes Manager", stjerne)}</p>
              </div>
            </figcaption>
          </figure>
        </div>

        <div className="relative min-w-0">
        {/* Soft orange glow behind the form, in the M logo's colours (same family as the featured price card). */}
        <div aria-hidden className="kontakt-glow pointer-events-none absolute -inset-3 -z-0 rounded-[28px]" />
        {/* Marco 2026-11-24: MIND peeks well up over the form's top-left corner. */}
        <div data-mind="peek" data-mind-x="0.1" data-mind-rise="0.8" data-mind-react="hello" className="relative rounded-[16px] p-6 sm:p-7" style={{ background: "#fff", boxShadow: "0 1px 0 rgba(31,22,17,0.04), 0 24px 48px -28px rgba(31,22,17,0.35)" }}>
          {state.ok ? (
            glad ? (
              // Preview 2026-11-25 (/impeccable delight): the message lands with Miwa, the one who said hello over the form.
              <div role="status" className="flex min-h-[320px] flex-col items-center justify-center gap-5 text-center">
                <LiveMind size={72} className="drop-shadow-[0_3px_4px_rgba(120,30,0,0.3)]" />
                <p className="max-w-[26rem] text-[1.125rem] font-medium leading-snug" style={{ color: ink }}>{state.message}</p>
              </div>
            ) : <p role="status" className="flex min-h-[320px] items-center justify-center text-center text-[1.125rem] font-medium" style={{ color: ink }}>{state.message}</p>
          ) : (
            <form action={action} noValidate className="grid gap-5">
              <input className="hidden" name="company_website" tabIndex={-1} autoComplete="off" aria-hidden />
              <div>
                <label htmlFor="k-name" className="sr-only">Navn</label>
                <input id="k-name" name="name" autoComplete="name" required placeholder="Navn *" defaultValue={state.values?.name} aria-invalid={!!e.name} aria-describedby={e.name ? "k-name-err" : undefined} className={`${input} h-11`} style={{ borderColor: "#e3ddd8", color: ink, background: "#fbf9f7" }} />
                {err("name")}
              </div>
              <div>
                <label htmlFor="k-email" className="sr-only">Mail</label>
                <input id="k-email" name="email" type="email" inputMode="email" autoComplete="email" required placeholder="Mail *" defaultValue={state.values?.email} aria-invalid={!!e.email} aria-describedby={e.email ? "k-email-err" : undefined} className={`${input} h-11`} style={{ borderColor: "#e3ddd8", color: ink, background: "#fbf9f7" }} />
                {err("email")}
              </div>
              <div>
                <label htmlFor="k-message" className="sr-only">Fortæl os om jeres hold</label>
                <textarea id="k-message" name="message" required rows={3} placeholder={stjerne ? "Fortæl os lidt om jeres hold *" : "Fortæl os lidt om jeres hold"} defaultValue={state.values?.message} aria-invalid={!!e.message} aria-describedby={e.message ? "k-message-err" : undefined} className={`${input} resize-y py-3`} style={{ borderColor: "#e3ddd8", color: ink, background: "#fbf9f7" }} />
                {err("message")}
              </div>
              <fieldset className="mt-1">
                <legend className="text-[0.9375rem] font-medium" style={{ color: ink }}>Hvad kan vi hjælpe med?</legend>
                <div className="mt-3 grid gap-x-6 gap-y-3 sm:grid-cols-2">
                  {topics.map((t) => (
                    <label key={t} className="flex cursor-pointer items-center gap-3 text-[0.9375rem]" style={{ color: ink }}>
                      <input type="checkbox" name="topics" value={t} className="size-[18px] shrink-0 cursor-pointer rounded-[5px] border accent-[#f8400a]" style={{ borderColor: "#d8d2cd" }} />
                      {t}
                    </label>
                  ))}
                </div>
              </fieldset>
              {/* Marco 2026-11-23: normal width, not stretched across the form; the mail line sits next to it. */}
              <div className="mt-1 flex flex-wrap items-center gap-x-5 gap-y-3">
                <GrebBtn disabled={pending}>{pending ? "Sender …" : "Send besked"}</GrebBtn>
                <p className="text-[0.9375rem]" style={{ color: muted }}>Hellere skrive direkte? <a href="mailto:kontakt@mindforward.dk" className="font-medium underline underline-offset-4" style={{ color: ink }}>kontakt@mindforward.dk</a></p>
              </div>
              {state.message && !state.ok && <p role="alert" className="text-[0.875rem]" style={{ color: "#b8452c" }}>{state.message}</p>}
            </form>
          )}
        </div>
        </div>
      </div>
    </section>
  );
}
