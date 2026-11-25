import { Bebas_Neue, Google_Sans_Flex } from "next/font/google";
import { NyForside } from "@/components/lab/NyForside";

// Fixes from the critique of 2026-11-25 (Marco: "hold vores tråd", AI videos stay while we test with users). The live
// home with two things changed: the launch offer and the free trial shown on the price cards, and readable contrast
// (orange buttons a little deeper so white text reads, small grey texts larger and lighter). Preview only.
const bebas = Bebas_Neue({ subsets: ["latin", "latin-ext"], weight: "400", variable: "--font-bebas", display: "swap" });
const geist = Google_Sans_Flex({ subsets: ["latin", "latin-ext"], variable: "--font-geist", display: "swap" });

// White on #d1440a is 4.6:1 and on #c2410c 5.2:1 (the old #fb970a end was 2.2:1).
const deep = "linear-gradient(90deg, #d1440a, #c2410c)";

const css = `
/* Orange buttons: same shape and white text, a deeper orange so the text passes 4.5:1. */
html.dp body .krit :is(.greb-btn:not(.greb-btn--light), .nf-press.h-11.text-white), html.dp body .krit a[href="/venteliste"] { background: ${deep} !important; }
/* Strip labels on the running orange frames ("Med Mindforward", "Med i alle pakker", the price tab): dark text, which
   reads on every colour the frame turns (11:1 on the yellow, 4.8:1 on the orange). */
html.dp body .krit .pris-glow > p { color: #201613 !important; text-shadow: none !important; }
/* The price badge: darker orange text on the peach (4.9:1). */
html.brun body .krit #priser span[style*="#ffeadb"] { color: #b93a0a !important; }
/* Small grey texts: at least 12-13 px and 72 % white. */
html.dp body .krit .eu-frame p.text-\\[0\\.625rem\\] { font-size: 12px !important; color: rgba(255,255,255,0.75) !important; }
html.dp body .krit p.text-\\[0\\.75rem\\].text-white\\/45 { font-size: 13px !important; color: rgba(255,255,255,0.72) !important; }
html.dp body .krit span.text-white\\/55 { color: rgba(255,255,255,0.75) !important; }
/* Footer: the chat bubble (64 px, fixed bottom right) no longer covers "Cookies", and the links get a 44 px tap area
   on phones without moving anything (padding with an equal negative margin). */
@media (min-width: 768px) { body:has(.krit) footer > div.border-t > div { padding-right: calc(3.5vw + 92px) !important; } }
@media (max-width: 767px) {
  body:has(.krit) footer > div.border-t > div { padding-bottom: 104px !important; }
  body:has(.krit) footer li > a { display: inline-block; padding-block: 12px; margin-block: -12px; }
}
`;

export const metadata = { robots: { index: false } };

export default function Page() {
  return (
    <div className={`krit ${bebas.variable} ${geist.variable}`}>
      <style>{css}</style>
      <NyForside layout="ny" practice="b" pilot="a" sep={1} kritik />
    </div>
  );
}
