// Shared CSS layers for the two versions (Marco 2026-11-26: "lav 2 versioner"). Both sit on the critique fixes
// (kritikCss) and the Impeccable passes (passCss). A = today's cards with more motion; B = fewer cards, calmer.
const ink = "#201613";
const muted = "#6b625d";
const line = "rgba(32,22,19,0.14)";
const cream = "rgba(255,236,222,0.74)"; // 9.6:1 on #201613
const open = `background: transparent !important; box-shadow: none !important; border-color: transparent !important; border-radius: 0 !important;`;

// colorize, typeset, layout (no pills) from /preview/impeccable, plus round-2 fixes for both versions.
export const passCss = `
/* FAQ answers: 35 px leading on 18 px text was too loose. */
html.dp body .krit #faq details > p { line-height: 1.55 !important; }
/* The free-trial line sits on the card's left edge, like the button above it. */
html.dp body .krit #priser p.text-center.text-\\[0\\.8125rem\\] { text-align: left !important; }
/* One orange action: the course cards' "Se kurset" become the white secondary pill. */
html.dp body .krit a.greb-btn.greb-btn.greb-btn[href*="/forloeb/"] { background: #fff !important; color: #201613 !important; padding: 0 26px !important; height: 50px; justify-content: center; box-shadow: inset 0 0 0 1px rgba(32,22,19,.12), 0 1px 1px rgba(0,0,0,.06), 0 3px 6px -2px rgba(0,0,0,.08), 0 12px 20px -12px rgba(0,0,0,.16) !important; }
html.dp body .krit a.greb-btn.greb-btn.greb-btn[href*="/forloeb/"] .greb-btn__circle { display: none !important; }
html.dp body .krit a.greb-btn.greb-btn.greb-btn[href*="/forloeb/"] * { color: #201613 !important; }
/* Course stats never break mid-figure on phones. */
html.dp body .krit .grid.grid-cols-2.gap-6.pt-8 p { white-space: nowrap; }
@media (max-width: 420px) { html.dp body .krit .grid.grid-cols-2.gap-6.pt-8 { gap: 16px !important; } html.dp body .krit .grid.grid-cols-2.gap-6.pt-8 > .border-l { padding-left: 16px !important; } }
/* A disabled orange button reads as disabled, not as a faded orange one. */
html.dp body .krit .krit .greb-btn:disabled, html.dp body .krit button.greb-btn.greb-btn.greb-btn:disabled { opacity: 1 !important; background: #ece5dd !important; color: #8a7f79 !important; box-shadow: none !important; cursor: not-allowed; }
html.dp body .krit button.greb-btn.greb-btn.greb-btn:disabled .greb-btn__circle { background: #d9cfc6 !important; color: #fff !important; }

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

// B · fewer cards: Problemet, Funktioner, FAQ and Kontakt open on the background; the pilot picture edge to edge.
export const openCss = `
/* Problemet: two open columns. */
html.dp body .vB #problemet#problemet .mt-\\[60px\\] { align-items: start !important; }
html.dp body .vB #problemet#problemet .mt-\\[60px\\] > div, html.dp body .vB #problemet#problemet .mt-\\[60px\\] > .pris-glow > [data-brun] { ${open} padding: 0 !important; }
html.dp body .vB #problemet#problemet .pris-glow { animation: none !important; }
html.dp body .vB #problemet#problemet .pris-glow::before, html.dp body .vB #problemet#problemet .pris-glow::after { display: none !important; }
html.dp body .vB #problemet#problemet .pris-glow > p { display: none !important; }
html.dp body .vB #problemet#problemet [data-brun] :is(p, li, span) { color: ${ink} !important; }
html.dp body .vB #problemet#problemet [data-brun] p.mt-3 { color: ${muted} !important; }
html.dp body .vB #problemet#problemet [data-brun] ul { border-color: ${line} !important; }
html.dp body .vB #problemet#problemet .mt-\\[60px\\] ul { border-color: ${line} !important; }
@media (min-width: 768px) {
  html.dp body .vB #problemet#problemet .mt-\\[60px\\] { gap: 0 !important; }
  html.dp body .vB #problemet#problemet .mt-\\[60px\\] > div:first-child { padding-right: 4vw !important; }
  html.dp body .vB #problemet#problemet .mt-\\[60px\\] > .pris-glow { padding-left: 4vw !important; border-radius: 0 !important; }
}

/* FAQ: no cards at all. Questions divided by thin lines; Marco's note sits open on the background. */
html.dp body .vB #faq#faq details { ${open} border-bottom: 1px solid ${line} !important; }
html.dp body .vB #faq#faq details:first-of-type { border-top: 1px solid ${line} !important; }
html.dp body .vB #faq#faq details > summary { padding-left: 0 !important; padding-right: 0 !important; }
html.dp body .vB #faq#faq details > p { padding-left: 0 !important; padding-right: 48px !important; }
html.dp body .vB #faq#faq :has(> details) { gap: 0 !important; }
html.dp body .vB #faq#faq [data-brun] { ${open} padding: 0 !important; }
html.dp body .vB #faq#faq [data-brun] :is(h3, p, span) { color: ${ink} !important; }
html.dp body .vB #faq#faq [data-brun] p.mb-5 { color: ${muted} !important; }
html.dp body .vB #faq#faq [data-brun] blockquote { color: ${muted} !important; border-color: ${line} !important; }
html.dp body .vB #faq#faq [data-brun] blockquote footer { color: ${muted} !important; opacity: .8; }
html.dp body .vB #faq#faq [data-brun] .greb-btn--light, html.dp body .vB #faq#faq [data-brun] .greb-btn--light * { color: ${ink} !important; }

/* Lad os tage en snak: no cards. The form sits straight in the section, Marco's quote is an open quote with a thin
   line. */
html.dp body .vB #kontakt#kontakt [data-mind="peek"] { ${open} padding: 0 !important; }
html.dp body .vB #kontakt#kontakt .kontakt-glow { display: none !important; }
html.dp body .vB #kontakt#kontakt figure { ${open} padding: 0 !important; margin-top: 48px !important; margin-bottom: 0 !important; }

/* Pilotforløb: the picture big and edge to edge, top to bottom, still half the section. */
@media (min-width: 1024px) {
  html.dp body .vB #virksomheder#virksomheder { padding-block: 0 !important; }
  html.dp body .vB #virksomheder#virksomheder > div.grid { grid-template-columns: 1fr 1fr !important; align-items: stretch !important; padding-left: 0 !important; }
  html.dp body .vB #virksomheder#virksomheder > div.grid > div:first-child { padding-block: 120px !important; }
  html.dp body .vB #virksomheder#virksomheder > div.grid > div:last-child { border-radius: 0 !important; }
  html.dp body .vB #virksomheder#virksomheder > div.grid > div:last-child > div.relative { aspect-ratio: auto !important; height: 100% !important; min-height: 760px; }
}

html.dp body .vB section:is([aria-labelledby="features-title"], #x#x) article:not(.pris-glow) { ${open} padding: 28px 0 0 !important; border-top: 1px solid ${line} !important; }
html.dp body .vB section:is([aria-labelledby="features-title"], #x#x) :has(> article) { column-gap: 40px !important; row-gap: 72px !important; }
`;

// B · pilot picture edge to edge on phones too, and the section ends with the photo; the still payment row wraps.
export const pilotMobileCss = `
@media (max-width: 1023px) {
  html.dp body .vB #virksomheder#virksomheder { padding-bottom: 0 !important; }
  body:has(.vB) .pay-track { flex-wrap: wrap; width: auto !important; }
  body:has(.vB) .pay-track > ul:not(:first-child) { display: none; }
  body:has(.vB) .pay-track > ul { flex-wrap: wrap; justify-content: center; }
  html.dp body .vB #virksomheder > div.grid > div:last-child { margin-inline: -20px; border-radius: 0 !important; }
}
`;

// B · calmer: the decorative loops stand still (running frames, hover glow ring, payment strip).
export const calmCss = `
html.dp body .vB :is(.pris-glow, .pris-glow::before, .eu-frame) { animation: none !important; }
html.dp body .vB .greb-btn::before, html.dp body .vB .greb-btn::after { display: none !important; }
body:has(.vB) .pay-track { animation: none !important; }
`;

// A · more motion. Scroll-linked, so it follows the reader and needs no script: headings unmask upwards as they enter,
// and the cards in each row (Funktioner, kurser, priser) rise in a short stagger. Content is visible without support
// and with reduced motion.
export const motionCss = `
@media (prefers-reduced-motion: no-preference) {
  @supports (animation-timeline: view()) {
    html.dp body .vA main section:not([data-hero]) h2 { animation: vA-unmask linear both; animation-timeline: view(); animation-range: entry 5% entry 70%; }
    html.dp body .vA :is(section[aria-labelledby="features-title"] article, #priser .lg\\:self-end, #problemet .mt-\\[60px\\] > div) { animation: vA-rise linear both; animation-timeline: view(); animation-range: entry 0% entry 55%; }
    html.dp body .vA :is(section[aria-labelledby="features-title"] article, #priser .lg\\:self-end, #problemet .mt-\\[60px\\] > div):nth-child(2) { animation-range: entry 8% entry 63%; }
    html.dp body .vA :is(section[aria-labelledby="features-title"] article, #priser .lg\\:self-end):nth-child(3) { animation-range: entry 16% entry 71%; }
    html.dp body .vA section[aria-labelledby="features-title"] article:nth-child(n+4) { animation-range: entry 4% entry 60%; }
    @keyframes vA-unmask { from { clip-path: inset(0 0 100% 0); transform: translateY(18px); } to { clip-path: inset(0 0 -10% 0); transform: none; } }
    @keyframes vA-rise { from { opacity: .35; transform: translateY(32px) scale(.985); } to { opacity: 1; transform: none; } }
    /* Phones: tall stacked cards would wait half-faded below the fold, so only the headings move there. */
    @media (max-width: 767px) { html.dp body .vA :is(section[aria-labelledby="features-title"] article, #priser .lg\\:self-end, #problemet .mt-\\[60px\\] > div) { animation: none !important; } }
  }
}
`;

// A · round 3: the two problem cards share their top and bottom; the intro paragraphs start on the column below them;
// the practice panel's list follows its text instead of sinking to the bottom.
export const alignCss = `
@media (min-width: 768px) { html.dp body .vA #problemet .mt-\\[60px\\] { align-items: stretch !important; } }
@media (min-width: 1024px) {
  html.dp body .vA #problemet .grid.lg\\:grid-cols-\\[1\\.1fr_0\\.9fr\\] { grid-template-columns: 1fr 1fr !important; column-gap: 16px !important; }
}
@media (min-width: 1280px) { html.dp body .vA #problemet .grid.lg\\:grid-cols-\\[1\\.1fr_0\\.9fr\\] { column-gap: 1.74vw !important; } }
html.dp body .vA #saadan ul.content-end { align-content: start !important; }
`;
