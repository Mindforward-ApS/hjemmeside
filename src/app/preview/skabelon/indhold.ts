// All text in the template (Marco 2026-11-26). The front page has 11 parts in this order: header, hero, trust strip,
// problem, solution + how it works, testimonials, features, demo, prices, FAQ, final CTA + footer (with the
// newsletter). The testimonials also get their own subpage (udtalelserSide). Replace the placeholder text here; the
// layout in Skabelon.tsx reads everything from this file. Set `vis: false` on a section to leave it out.
// The earlier 27-section version is in git (commit ec6d371).

const side = "/preview/skabelon";

export const indhold = {
  // 1 · Header
  header: {
    nyhedsbar: { vis: true, tekst: "Kort nyhed, lancering eller tilbud", link: { tekst: "Læs mere", href: "#" } },
    menu: [
      { titel: "Produkt", punkter: [
        { tekst: "Sådan virker det", beskrivelse: "Kort beskrivelse", href: "#loesning" },
        { tekst: "Øvemiljøet", beskrivelse: "Kort beskrivelse", href: "#demo" },
        { tekst: "Funktioner", beskrivelse: "Kort beskrivelse", href: "#funktioner" },
        { tekst: "Platformen", beskrivelse: "Kort beskrivelse", href: "/platform" },
      ] },
      { titel: "Løsninger", punkter: [
        { tekst: "Branche 1", beskrivelse: "Kort beskrivelse", href: "/loesninger" },
        { tekst: "Branche 2", beskrivelse: "Kort beskrivelse", href: "/loesninger" },
        { tekst: "Branche 3", beskrivelse: "Kort beskrivelse", href: "/loesninger" },
        { tekst: "Til ledere", beskrivelse: "Kort beskrivelse", href: "/loesninger" },
      ] },
      { titel: "Kunder", punkter: [
        { tekst: "Udtalelser", beskrivelse: "Kort beskrivelse", href: `${side}/udtalelser` },
        { tekst: "Cases", beskrivelse: "Kort beskrivelse", href: "/kunder" },
      ] },
      { titel: "Om os", punkter: [
        { tekst: "Om Mindforward", beskrivelse: "Kort beskrivelse", href: "/om-os" },
        { tekst: "Sikkerhed", beskrivelse: "Kort beskrivelse", href: "/sikkerhed" },
        { tekst: "Blog", beskrivelse: "Kort beskrivelse", href: "/blog" },
        { tekst: "Kontakt", beskrivelse: "Kort beskrivelse", href: "#kontakt" },
      ] },
    ],
    priser: { tekst: "Priser", href: "#priser" },
    login: { tekst: "Log ind", href: "#" },
    cta: { tekst: "Tilmeld jer", href: "#kontakt" },
  },

  // 2 · Hero
  hero: {
    vis: true,
    // \n = linjeskift. {ord} = det skiftende ord i knappernes orange; det første ord bestemmer størrelsen.
    overskrift: "AI-træning\ntilpasset\njeres {ord}",
    ord: ["behov", "branche", "tempo", "hverdag", "opgaver", "stillinger"],
    orangeLinje: 0, // hel linje i orange (0 = ingen)
    undertekst: "Mindforward er en læringsplatform, som tilpasser sig selv ud fra jeres branche, stillinger og behov, så I altid bliver trænet i det, I selv arbejder med i dagligdagen.",
    cta: { tekst: "Prøv 7 dage gratis", href: "#kontakt" },
    cta2: { tekst: "Test det, før I beslutter", href: "#demo" },
  },

  // 3 · Tillid i heroen: billeder af kunder, stjerner, antal anmeldelser, tre nøgletal og logostriben i bunden.
  tillid: {
    vis: true,
    overskrift: "Betroet af virksomheder som",
    // MIDLERTIDIGT: rigtige firmalogoer kun til preview. Skal fjernes, før noget går live (de er ikke kunder).
    // Uden src vises et fiktivt demo-logo med samme navn (components/night/DemoLogos.tsx).
    logoer: [
      { navn: "IKEA", src: "/logos/midlertidig/ikea.svg", h: 30, b: 84 },
      { navn: "Spotify", src: "/logos/midlertidig/spotify.svg", h: 26, medNavn: true },
      { navn: "Volvo", src: "/logos/midlertidig/volvo.svg", h: 34 },
      { navn: "Ericsson", src: "/logos/midlertidig/ericsson.svg", h: 24, medNavn: true },
      { navn: "DHL", src: "/logos/midlertidig/dhl.svg", h: 22, b: 104 },
      { navn: "Siemens", src: "/logos/midlertidig/siemens.svg", h: 18, b: 112 },
      { navn: "Nokia", src: "/logos/midlertidig/nokia.svg", h: 16, b: 96 },
      { navn: "SAP", src: "/logos/midlertidig/sap.svg", h: 30, b: 58 },
      { navn: "Bosch", src: "/logos/midlertidig/bosch.svg", h: 28, medNavn: true },
      { navn: "Scania", src: "/logos/midlertidig/scania.svg", h: 30, medNavn: true },
      { navn: "Telenor", src: "/logos/midlertidig/telenor.svg", h: 26, medNavn: true },
      { navn: "ABB", src: "/logos/midlertidig/abb.svg", h: 24, b: 62 },
      { navn: "Klarna", src: "/logos/midlertidig/klarna.svg", h: 24, medNavn: true },
    ] as { navn: string; src?: string; h?: number; b?: number; medNavn?: boolean }[], // h/b = højde/bredde i px
    // Ansigter fra videoerne (AI-avatarer) som pladsholdere; skiftes til rigtige kunder. Tekst i stedet for sti = tom cirkel.
    billeder: ["/stories/historie-01.jpg", "/stories/historie-02.jpg", "/stories/historie-04.jpg"],
    stjerner: 0, // antal fyldte stjerner (0 = kun orange omrids, indtil der er rigtige anmeldelser)
    anmeldelser: "000+ anmeldelser",
    // Fakta om produktet indtil der er målte resultater fra piloterne. "3 AI-værktøjer" og "0 binding" skal bekræftes.
    tal: [{ tal: "7", tekst: "dage gratis" }, { tal: "3", tekst: "AI-værktøjer" }, { tal: "0", tekst: "binding" }],
  },

  // 4 · Problem
  problem: {
    vis: true,
    eyebrow: "Problemet",
    overskrift: "AI-læring\nfindes overalt.\nBare ikke ét sted.", // \n = linjeskift
    intro: "Mulighederne er næsten uendelige: kurser, webinarer, YouTube, guides og konsulenter. Men hver gang er det noget nyt, I skal finde, tilmelde jer og betale for. Og bagefter står medarbejderne alene med det i hverdagen.",
    punkter: [
      { titel: "Kursusdagen", tekst: "I tager en dag ud af kalenderen, og ugen efter er det meste glemt.", konsekvens: "Pengene er brugt, vanerne er de samme." },
      { titel: "Webinarer og videoer", tekst: "Masser af gratis indhold, men det er generelt og spredt over hundrede steder.", konsekvens: "Tiden går med at lede, ikke med at lære." },
      { titel: "Konsulenterne", tekst: "Dyrt, og når de går, går viden med dem.", konsekvens: "I starter forfra, hver gang AI ændrer sig." },
    ],
    billede: "En medarbejder står med hænderne i håret, omgivet af regninger, kursusdage, webinarer og konsulenter.",
    billedeSrc: "/skabelon/problem.jpg",
    // Video vises i stedet for billedet, når den er sat (5 sek., uden lyd, kører i loop).
    video: "/skabelon/problem.mp4",
    videoPoster: "/skabelon/problem-poster.jpg",
  },

  // 5 · Løsningen + sådan virker det (3 trin)
  loesning: {
    vis: true,
    eyebrow: "Løsningen",
    overskrift: "Overskrift om løsningen",
    tekst: "Hvad er det, i to til tre sætninger.",
    trin: [
      { titel: "Trin 1", tekst: "Hvad sker der." },
      { titel: "Trin 2", tekst: "Hvad sker der." },
      { titel: "Trin 3", tekst: "Hvad sker der." },
    ],
    billede: "Produktbillede eller video",
    cta: { tekst: "Handling", href: "#kontakt" },
  },

  // 6 · Udtalelser (de 3 stærkeste; resten på undersiden)
  udtalelser: {
    vis: true,
    eyebrow: "Udtalelser",
    overskrift: "Hvad kunderne siger",
    citater: [
      { citat: "Citat fra en kunde.", navn: "Navn", stilling: "Stilling", firma: "Virksomhed" },
      { citat: "Citat fra en kunde.", navn: "Navn", stilling: "Stilling", firma: "Virksomhed" },
      { citat: "Citat fra en kunde.", navn: "Navn", stilling: "Stilling", firma: "Virksomhed" },
    ],
    link: { tekst: "Se flere udtalelser", href: `${side}/udtalelser` },
  },

  // 7 · Funktioner (højst 6)
  funktioner: {
    vis: true,
    eyebrow: "Funktioner",
    overskrift: "Hvad produktet kan",
    punkter: [
      { titel: "Funktion 1", tekst: "Hvad den gør, og hvad man får ud af det." },
      { titel: "Funktion 2", tekst: "Hvad den gør, og hvad man får ud af det." },
      { titel: "Funktion 3", tekst: "Hvad den gør, og hvad man får ud af det." },
      { titel: "Funktion 4", tekst: "Hvad den gør, og hvad man får ud af det." },
      { titel: "Funktion 5", tekst: "Hvad den gør, og hvad man får ud af det." },
      { titel: "Data i EU", tekst: "Hvad den gør, og hvad man får ud af det." },
    ],
  },

  // 8 · Demo / øvemiljø
  demo: {
    vis: true,
    eyebrow: "Prøv selv",
    overskrift: "Oplev produktet",
    faner: ["Demo", "Før og efter"],
    demo: "Interaktiv demo eller live preview",
    foer: "Før",
    efter: "Efter",
    cta: { tekst: "Handling", href: "#kontakt" },
  },

  // 9 · Priser (kun pakkerne; detaljer og sammenligning på /priser)
  priser: {
    vis: true,
    eyebrow: "Priser",
    overskrift: "Overskrift om priser",
    forklaring: "Kort forklaring af prismodellen.",
    pakker: [
      { navn: "Pakke 1", pris: "00", enhed: "kr. / md.", tekst: "Til hvem.", punkter: ["Punkt", "Punkt", "Punkt"], cta: "Vælg", fremhaevet: false },
      { navn: "Pakke 2", pris: "00", enhed: "kr. / md.", tekst: "Til hvem.", punkter: ["Punkt", "Punkt", "Punkt", "Punkt"], cta: "Vælg", fremhaevet: true },
      { navn: "Pakke 3", pris: "00", enhed: "kr. / md.", tekst: "Til hvem.", punkter: ["Punkt", "Punkt", "Punkt", "Punkt", "Punkt"], cta: "Kontakt os", fremhaevet: false },
    ],
    vilkaar: "Betalingsvilkår, fx ingen binding og betaling pr. måned.",
    link: { tekst: "Se alle detaljer om priser", href: "/priser" },
  },

  // 10 · Spørgsmål og svar (5–6)
  faq: {
    vis: true,
    eyebrow: "Spørgsmål og svar",
    overskrift: "Spørgsmål, vi ofte får",
    spoergsmaal: [
      { q: "Spørgsmål 1", a: "Svar." },
      { q: "Spørgsmål 2", a: "Svar." },
      { q: "Spørgsmål 3", a: "Svar." },
      { q: "Spørgsmål 4", a: "Svar." },
      { q: "Spørgsmål 5", a: "Svar." },
      { q: "Spørgsmål 6", a: "Svar." },
    ],
  },

  // 11 · Afsluttende CTA
  slutCta: {
    vis: true,
    overskrift: "Stærk afsluttende overskrift",
    tekst: "Én sætning, der giver lyst til at gå i gang.",
    cta: { tekst: "Primær handling", href: "#kontakt" },
    cta2: { tekst: "Sekundær handling", href: "#demo" },
    tillid: "Kort tillidslinje",
  },

  // 12 · Footer (med nyhedsbrevet)
  footer: {
    nyhedsbrev: {
      overskrift: "Tilmeld dig nyhedsbrevet",
      tekst: "Hvad får man, og hvor tit.",
      knap: "Tilmeld",
      privatliv: "Vi bruger kun din mail til nyhedsbrevet. Afmeld når som helst.",
      tak: "Tak. Tjek din indbakke.",
    },
    beskrivelse: "Kort beskrivelse af virksomheden.",
    kolonner: [
      { titel: "Produkt", links: [{ tekst: "Sådan virker det", href: "#loesning" }, { tekst: "Funktioner", href: "#funktioner" }, { tekst: "Priser", href: "/priser" }, { tekst: "Platformen", href: "/platform" }] },
      { titel: "Løsninger", links: [{ tekst: "Branche 1", href: "/loesninger" }, { tekst: "Branche 2", href: "/loesninger" }, { tekst: "Branche 3", href: "/loesninger" }] },
      { titel: "Kunder", links: [{ tekst: "Udtalelser", href: `${side}/udtalelser` }, { tekst: "Cases", href: "/kunder" }] },
      { titel: "Virksomhed", links: [{ tekst: "Om os", href: "/om-os" }, { tekst: "Sikkerhed", href: "/sikkerhed" }, { tekst: "Blog", href: "/blog" }] },
      { titel: "Support", links: [{ tekst: "Hjælp", href: "#" }, { tekst: "Spørgsmål og svar", href: "#faq" }, { tekst: "Kontakt", href: "#kontakt" }] },
      { titel: "Juridisk", links: [{ tekst: "Privatliv", href: "/privatliv" }, { tekst: "Vilkår", href: "/vilkaar" }, { tekst: "Cookies", href: "#" }] },
    ],
    kontakt: { telefon: "30 12 70 10", mail: "kontakt@mindforward.dk", adresse: "Adresse" },
    sociale: [{ tekst: "LinkedIn", href: "#" }, { tekst: "Instagram", href: "#" }, { tekst: "YouTube", href: "#" }],
    firma: "Mindforward ApS",
    cvr: "CVR 00000000",
    aar: "2026",
  },

  // Underside: /udtalelser
  udtalelserSide: {
    eyebrow: "Udtalelser",
    overskrift: "Overskrift om kunderne",
    intro: "Kort indledning, fx hvor mange der har brugt det.",
    videoer: [
      { navn: "Navn", stilling: "Stilling", firma: "Virksomhed", label: "Video-udtalelse 1" },
      { navn: "Navn", stilling: "Stilling", firma: "Virksomhed", label: "Video-udtalelse 2" },
    ],
    citater: Array.from({ length: 9 }, (_, i) => ({ citat: `Citat fra kunde ${i + 1}.`, navn: "Navn", stilling: "Stilling", firma: "Virksomhed" })),
  },
};
