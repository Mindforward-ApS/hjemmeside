import { Bebas_Neue, Google_Sans_Flex } from "next/font/google";
import { NyForside } from "@/components/lab/NyForside";
import { kritikCss } from "../kritik/css";
import { passCss, openCss, calmCss, pilotMobileCss } from "../versioner/css";

// Version B (Marco 2026-11-26). Fewer cards, calmer motion. Preview only.
const bebas = Bebas_Neue({ subsets: ["latin", "latin-ext"], weight: "400", variable: "--font-bebas", display: "swap" });
const geist = Google_Sans_Flex({ subsets: ["latin", "latin-ext"], variable: "--font-geist", display: "swap" });

export const metadata = { robots: { index: false } };

export default function Page() {
  return (
    <div className={`krit vB ${bebas.variable} ${geist.variable}`}>
      <style>{kritikCss + passCss + openCss + calmCss + pilotMobileCss}</style>
      <NyForside layout="ny" practice="b" pilot="a" sep={1} version="b" />
    </div>
  );
}
