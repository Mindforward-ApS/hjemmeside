// Sharper copy for the two preview versions (Marco 2026-11-26: "copywriting … smæk på"). Only wording; no new claims,
// numbers or customers. Components pass \`skarp\` and fall back to today's text, so the live page is unchanged.
const texts = {
  "loesning.h2": "Ti minutter om dagen, øvet på jeres egne opgaver",
  "funktioner.intro": "Lektioner, øvelser, kursusbevis og lederens overblik på én platform.",
  "oev.h2": "Øv på jeres egne opgaver",
  "kontakt.titel": "Stifter",
} as const;

export function copy(key: keyof typeof texts, fallback: string, skarp?: boolean) {
  return skarp ? texts[key] : fallback;
}
