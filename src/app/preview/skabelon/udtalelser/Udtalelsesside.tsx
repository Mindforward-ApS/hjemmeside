"use client";

// The /udtalelser subpage: an intro, two video testimonials and a grid of quotes, with the template's header, final
// CTA and footer. In-page links in the header and footer point back to the front page.

import { CitatKort, Footer, Header, Ramme, SlutCta } from "../Skabelon";
import { Icon } from "@/components/ui/Icon";
import { indhold as I } from "../indhold";
import { SideTop } from "../Underside";

const base = "/preview/skabelon";
const wrap = "w-full px-5 sm:px-[3.5vw]";

export function Udtalelsesside() {
  const u = I.udtalelserSide;
  return (
    <Ramme>
      <Header base={base} />
      <SideTop eyebrow={u.eyebrow} overskrift={u.overskrift} intro={u.intro} />

      <section aria-label="Video-udtalelser" className="bg-white pt-20 lg:pt-28">
        <ul className={`${wrap} grid gap-4 md:grid-cols-2`}>
          {u.videoer.map((v) => (
            <li key={v.label} className="flex flex-col gap-4">
              <div role="img" aria-label={v.label} className="grid aspect-video w-full place-items-center rounded-[28px] bg-[#efe7e1] text-[#5a4a44]">
                <span className="flex flex-col items-center gap-2 text-sm font-medium"><span className="grid size-14 place-items-center rounded-full bg-white text-[#201613]"><Icon name="play" size={22} /></span>{v.label}</span>
              </div>
              <p><span className="font-semibold">{v.navn}</span> <span className="text-[#5a4a44]">· {v.stilling}, {v.firma}</span></p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-label="Flere udtalelser" className="bg-white py-20 lg:py-28">
        <ul className={`${wrap} columns-1 gap-4 md:columns-2 lg:columns-3`}>
          {u.citater.map((q, i) => <li key={i} className="mb-4 break-inside-avoid"><CitatKort q={q} /></li>)}
        </ul>
      </section>

      <SlutCta base={base} />
      <Footer base={base} />
    </Ramme>
  );
}
