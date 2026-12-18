import type { Metadata } from "next";
import { Bebas_Neue } from "next/font/google";
import { Udtalelsesside } from "./Udtalelsesside";

// Subpage with more testimonials (Marco 2026-11-26). Text lives in ../indhold.ts (udtalelserSide).
const bebas = Bebas_Neue({ subsets: ["latin", "latin-ext"], weight: "400", variable: "--font-bebas", display: "swap" });

export const metadata: Metadata = { title: "Udtalelser", robots: { index: false } };

export default function Page() {
  return (
    <div className={bebas.variable}>
      <Udtalelsesside />
    </div>
  );
}
