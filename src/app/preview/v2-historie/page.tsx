import { Bebas_Neue, Google_Sans_Flex } from "next/font/google";
import { HistorieForside } from "@/components/lab/HistorieForside";
import { kritikCss } from "../kritik/css";
import { passCss } from "../versioner/css";

// Version 2 · Historien (2026-11-26). Preview only.
const bebas = Bebas_Neue({ subsets: ["latin", "latin-ext"], weight: "400", variable: "--font-bebas", display: "swap" });
const geist = Google_Sans_Flex({ subsets: ["latin", "latin-ext"], variable: "--font-geist", display: "swap" });

export const metadata = { robots: { index: false } };

export default function Page() {
  return (
    <div className={`krit ${bebas.variable} ${geist.variable}`}>
      <style>{kritikCss + passCss}</style>
      <HistorieForside />
    </div>
  );
}
