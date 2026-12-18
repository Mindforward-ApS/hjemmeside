import { Bebas_Neue, Google_Sans_Flex } from "next/font/google";
import { NyForside } from "@/components/lab/NyForside";

// Løsningen without cards (Marco 2026-11-26: "Video skal være flad der må ikke være kort"). The live home with one
// section changed: the video sits flat in the section (no rounded frame, no shadow), and the figures, text and button
// stand open on the brown background instead of in a white card. Preview only.
const bebas = Bebas_Neue({ subsets: ["latin", "latin-ext"], weight: "400", variable: "--font-bebas", display: "swap" });
const geist = Google_Sans_Flex({ subsets: ["latin", "latin-ext"], variable: "--font-geist", display: "swap" });

const S = "html.dp body .flad #kurser#kurser";
const cream = "rgba(255,236,222,0.74)"; // 9.6:1 on the brown
const css = `
/* No pill: the heading starts the section. */
${S} span.inline-flex.self-start.rounded-full.border { display: none !important; }
${S} span.inline-flex.self-start.rounded-full.border + h2 { margin-top: 0 !important; }
/* The figures: open on the brown, white numbers, cream labels, hairlines in white. */
${S} .rounded-\\[32px\\].bg-white { background: transparent !important; box-shadow: none !important; border-radius: 0 !important; padding: 0 !important; }
${S} .rounded-\\[32px\\].bg-white p { color: ${cream} !important; }
${S} .rounded-\\[32px\\].bg-white p.flex { color: #fff !important; }
${S} .rounded-\\[32px\\].bg-white > div { border-color: rgba(255,255,255,0.14) !important; }
/* The video: flat in the section, no frame, no shadow. */
${S} .aspect-video.rounded-\\[32px\\] { border-radius: 0 !important; box-shadow: none !important; }

/* Logo (Marco 2026-11-26): no icon, just the name "Mindforward" with the M in our orange. Header and footer. The
   word is drawn from CSS here so the live lockup stays untouched until this is approved. */
body:has(.flad) :is(header, footer) [data-mind-spot], body:has(.flad) :is(header, footer) span.flex.items-center.gap-2.text-white > span.relative.inline-block { display: none !important; }
body:has(.flad) :is(header, footer) span.flex.items-center.gap-2.text-white > span.whitespace-nowrap { font-size: 0 !important; max-width: none !important; opacity: 1 !important; margin-left: 0 !important; display: inline-block !important; }
body:has(.flad) header span.flex.items-center.gap-2.text-white > span.whitespace-nowrap::before,
body:has(.flad) header span.flex.items-center.gap-2.text-white > span.whitespace-nowrap::after { font-size: 26px; }
body:has(.flad) footer span.flex.items-center.gap-2.text-white > span.whitespace-nowrap::before,
body:has(.flad) footer span.flex.items-center.gap-2.text-white > span.whitespace-nowrap::after { font-size: 24px; }
body:has(.flad) :is(header, footer) span.flex.items-center.gap-2.text-white > span.whitespace-nowrap::before { content: "M"; background: linear-gradient(90deg, #fb970a, #f8400a); -webkit-background-clip: text; background-clip: text; color: transparent; } /* Marco 2026-11-26: the M in the buttons' orange gradient */
body:has(.flad) :is(header, footer) span.flex.items-center.gap-2.text-white > span.whitespace-nowrap::after { content: "indforward"; color: #fff; }
`;

export const metadata = { robots: { index: false } };

export default function Page() {
  return (
    <div className={`flad ${bebas.variable} ${geist.variable}`}>
      <style>{css}</style>
      <NyForside layout="ny" practice="b" pilot="a" sep={1} />
    </div>
  );
}
