import { Bebas_Neue, Google_Sans_Flex } from "next/font/google";
import { NyForside } from "@/components/lab/NyForside";
import { kritikCss } from "../kritik/css";

// Impeccable passes in a row (Marco 2026-11-25: animate, colorize, typeset, layout, delight, overdrive), on top of the
// critique fixes, inside the same visual world. Preview only.
//  · animate: the øvemiljø score counts up when it comes into view (the "feedback med det samme" promise, seen).
//  · colorize: secondary text on the brown sections is a warm cream instead of grey white.
//  · typeset: balanced headings, no lone last words in paragraphs, tabular numbers on prices and scores.
//  · layout: no small label pills over the headings; the heading starts the section.
//  · delight: Miwa reacts with surprise at the score, and a sent message lands with Miwa.
const bebas = Bebas_Neue({ subsets: ["latin", "latin-ext"], weight: "400", variable: "--font-bebas", display: "swap" });
const geist = Google_Sans_Flex({ subsets: ["latin", "latin-ext"], variable: "--font-geist", display: "swap" });

const cream = "rgba(255,236,222,0.74)"; // 9.6:1 on #201613

const css = `
/* colorize */
html.dp body .krit :is(.text-white\\/55, .text-white\\/60, .text-white\\/65, .text-white\\/70) { color: ${cream} !important; }
/* typeset */
html.dp body .krit :is(h1, h2, h3) { text-wrap: balance; }
html.dp body .krit p { text-wrap: pretty; }
html.dp body .krit #priser :is(.text-\\[2\\.5rem\\], .tabular-nums) { font-variant-numeric: tabular-nums; }
/* layout: the pills go, the heading leads */
html.dp body .krit span.inline-flex.self-start.rounded-full.border, html.dp body .krit #priser span.self-start.rounded-full.border { display: none !important; }
html.dp body .krit span.self-start.rounded-full.border + h2, html.dp body .krit span.self-start.rounded-full.border + div > h2:first-child { margin-top: 0 !important; }
`;

export const metadata = { robots: { index: false } };

export default function Page() {
  return (
    <div className={`krit ${bebas.variable} ${geist.variable}`}>
      <style>{kritikCss + css}</style>
      <NyForside layout="ny" practice="b" pilot="a" sep={1} pass />
    </div>
  );
}
