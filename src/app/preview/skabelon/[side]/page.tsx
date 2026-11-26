import type { Metadata } from "next";
import { Bebas_Neue } from "next/font/google";
import { notFound } from "next/navigation";
import { Underside } from "../Underside";
import { sider } from "../sider";

// The template's subpages (platform, løsninger, priser, kunder, sikkerhed, om-os, kontakt). Text in ../sider.ts.
const bebas = Bebas_Neue({ subsets: ["latin", "latin-ext"], weight: "400", variable: "--font-bebas", display: "swap" });

// Preview pages: a blocking route is fine here (no instant-navigation check).
export const instant = false;

export function generateStaticParams() {
  return Object.keys(sider).map((side) => ({ side }));
}

export async function generateMetadata({ params }: { params: Promise<{ side: string }> }): Promise<Metadata> {
  const { side } = await params;
  return { title: sider[side]?.titel ?? "Side", robots: { index: false } };
}

export default async function Page({ params }: { params: Promise<{ side: string }> }) {
  const { side } = await params;
  const s = sider[side];
  if (!s) notFound();
  return (
    <div className={bebas.variable}>
      <Underside side={s} />
    </div>
  );
}
