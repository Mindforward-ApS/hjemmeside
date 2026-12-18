import { Bebas_Neue, Google_Sans_Flex } from "next/font/google";
import { NyForside } from "@/components/lab/NyForside";
import { kritikCss as css } from "./css";

// Fixes from the critique of 2026-11-25 (Marco: "hold vores tråd", AI videos stay while we test with users). The live
// home with two things changed: the launch offer and the free trial shown on the price cards, and readable contrast
// (orange buttons a little deeper so white text reads, small grey texts larger and lighter). Preview only.
const bebas = Bebas_Neue({ subsets: ["latin", "latin-ext"], weight: "400", variable: "--font-bebas", display: "swap" });
const geist = Google_Sans_Flex({ subsets: ["latin", "latin-ext"], variable: "--font-geist", display: "swap" });

// White on #d1440a is 4.6:1 and on #c2410c 5.2:1 (the old #fb970a end was 2.2:1).


export const metadata = { robots: { index: false } };

export default function Page() {
  return (
    <div className={`krit ${bebas.variable} ${geist.variable}`}>
      <style>{css}</style>
      <NyForside layout="ny" practice="b" pilot="a" sep={1} kritik />
    </div>
  );
}
