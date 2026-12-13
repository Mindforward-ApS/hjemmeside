import type { Metadata } from "next";
import { Bebas_Neue, Google_Sans_Flex } from "next/font/google";
import { NyHjemmeside } from "@/components/forside-ny/NyHjemmeside";

const bebas = Bebas_Neue({ subsets: ["latin", "latin-ext"], weight: "400", variable: "--font-bebas", display: "swap" });
const geist = Google_Sans_Flex({ subsets: ["latin", "latin-ext"], variable: "--font-geist", display: "swap" });

export const metadata: Metadata = { title: "Ny hjemmeside (preview)", robots: { index: false, follow: false } };

// Preview of a new front page (Marco 2026-12-13): the live "/" is untouched.
export default function Page() {
  return (
    <div className={`${bebas.variable} ${geist.variable}`}>
      <NyHjemmeside />
    </div>
  );
}
