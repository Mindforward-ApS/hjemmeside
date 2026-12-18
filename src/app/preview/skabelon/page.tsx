import type { Metadata } from "next";
import { Bebas_Neue } from "next/font/google";
import { Skabelon } from "./Skabelon";

// Empty template with all sections of the 38-point website structure (Marco 2026-11-26). Text lives in indhold.ts.
const bebas = Bebas_Neue({ subsets: ["latin", "latin-ext"], weight: "400", variable: "--font-bebas", display: "swap" });

export const metadata: Metadata = { title: "Skabelon", robots: { index: false } };

export default function Page() {
  return (
    <div className={bebas.variable}>
      <Skabelon />
    </div>
  );
}
