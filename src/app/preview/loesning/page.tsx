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
