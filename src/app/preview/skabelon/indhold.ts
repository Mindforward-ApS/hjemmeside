// All text in the empty template (Marco 2026-11-26: "en tom template med alt det her, så putter jeg indhold
// bagefter"). One entry per section of the 38-point website structure. Replace the placeholder text here; the
// layout in Skabelon.tsx reads everything from this file. Set `vis: false` on a section to leave it out.

export type Link = { tekst: string; href: string };

export const indhold = {
  // 1 · Navigation og header
  header: {
    vis: true,
    nyhedsbar: { vis: true, tekst: "Kort nyhed, lancering eller tilbud", link: { tekst: "Læs mere", href: "#" } },
    menu: [
      { titel: "Produkt", punkter: [
        { tekst: "Platformen", beskrivelse: "Kort beskrivelse", href: "#loesning" },
        { tekst: "Øvemiljøet", beskrivelse: "Kort beskrivelse", href: "#demo" },
        { tekst: "Teamoverblik", beskrivelse: "Kort beskrivelse", href: "#funktioner" },
        { tekst: "Kursusbevis", beskrivelse: "Kort beskrivelse", href: "#funktioner" },
      ] },
      { titel: "Løsninger", punkter: [
        { tekst: "Branche 1", beskrivelse: "Kort beskrivelse", href: "#brancher" },
        { tekst: "Branche 2", beskrivelse: "Kort beskrivelse", href: "#brancher" },
        { tekst: "Branche 3", beskrivelse: "Kort beskrivelse", href: "#brancher" },
        { tekst: "Til ledere", beskrivelse: "Kort beskrivelse", href: "#brancher" },
      ] },
      { titel: "Ressourcer", punkter: [
        { tekst: "Blog", beskrivelse: "Kort beskrivelse", href: "#ressourcer" },
        { tekst: "Guides", beskrivelse: "Kort beskrivelse", href: "#ressourcer" },
        { tekst: "Webinarer", beskrivelse: "Kort beskrivelse", href: "#ressourcer" },
        { tekst: "Spørgsmål og svar", beskrivelse: "Kort beskrivelse", href: "#faq" },
      ] },
      { titel: "Om os", punkter: [
        { tekst: "Om Mindforward", beskrivelse: "Kort beskrivelse", href: "#om-os" },
        { tekst: "Partnere", beskrivelse: "Kort beskrivelse", href: "#partnere" },
        { tekst: "Job", beskrivelse: "Kort beskrivelse", href: "#om-os" },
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
    eyebrow: "Kategori",
    overskrift: "Hovedbudskab på højst to linjer",
    undertekst: "Én eller to sætninger, der forklarer hvad I tilbyder, og hvem det er til.",
    cta: { tekst: "Primær handling", href: "#kontakt" },
    cta2: { tekst: "Sekundær handling", href: "#demo" },
    tillid: "Kort tillidslinje, fx værktøjer eller kunder",
    billede: "Hero-billede, video eller produkt",
  },

  // 3 · Social proof
  tillid: {
    vis: true,
    udsagn: "Kort tillidsudsagn",
    logoer: ["Kunde 1", "Kunde 2", "Kunde 3", "Kunde 4", "Partner 1", "Partner 2"],
    tal: [{ tal: "000", tekst: "brugere" }, { tal: "00", tekst: "virksomheder" }, { tal: "0,0", tekst: "gennemsnitlig vurdering" }],
    maerker: ["Certificering", "Pris / award"],
  },

  // 4 · Problem
  problem: {
    vis: true,
    eyebrow: "Problemet",
    overskrift: "Overskrift, læseren kan genkende sig selv i",
    intro: "Kort indledning til problemet.",
    punkter: [
      { titel: "Smertepunkt 1", tekst: "Hvad sker der i dag.", konsekvens: "Konsekvens" },
      { titel: "Smertepunkt 2", tekst: "Hvad sker der i dag.", konsekvens: "Konsekvens" },
      { titel: "Smertepunkt 3", tekst: "Hvad sker der i dag.", konsekvens: "Konsekvens" },
      { titel: "Smertepunkt 4", tekst: "Hvad sker der i dag.", konsekvens: "Konsekvens" },
    ],
    billede: "Billede af problemet",
  },

  // 5 · Løsningen
  loesning: {
    vis: true,
    eyebrow: "Løsningen",
    overskrift: "Overskrift om løsningen",
    tekst: "Forklaring af produktet i to til tre sætninger.",
    fordele: ["Fordel 1", "Fordel 2", "Fordel 3"],
    cta: { tekst: "Handling", href: "#kontakt" },
    billede: "Produktbillede",
  },

  // 6 · Sådan virker det
  trin: {
    vis: true,
    eyebrow: "Sådan virker det",
    overskrift: "Fra start til resultat i fire trin",
    trin: [
      { titel: "Trin 1", tekst: "Hvad sker der." },
      { titel: "Trin 2", tekst: "Hvad sker der." },
      { titel: "Trin 3", tekst: "Hvad sker der." },
      { titel: "Trin 4", tekst: "Hvad sker der." },
    ],
    cta: { tekst: "Handling", href: "#kontakt" },
  },

  // 7 · Funktioner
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
      { titel: "Funktion 6", tekst: "Hvad den gør, og hvad man får ud af det." },
    ],
    billede: "Skærmbillede af produktet",
    cta: { tekst: "Handling", href: "#kontakt" },
  },

  // 8 · Interaktiv demo
  demo: {
    vis: true,
    eyebrow: "Prøv selv",
    overskrift: "Oplev produktet",
    faner: ["Demo", "Før og efter", "Prisberegner"],
    demo: "Interaktiv demo eller live preview",
    foer: "Før",
    efter: "Efter",
    beregner: { label: "Antal brugere", pris: 69, prisFra10: 55, enhed: "kr. pr. måned" },
    cta: { tekst: "Handling", href: "#kontakt" },
  },

  // 9 · Målgrupper og brancher
  brancher: {
    vis: true,
    eyebrow: "Til hvem",
    overskrift: "Lavet til jeres hverdag",
    grupper: [
      { titel: "Branche 1", tekst: "Fordel for netop denne gruppe.", link: { tekst: "Læs mere", href: "#" } },
      { titel: "Branche 2", tekst: "Fordel for netop denne gruppe.", link: { tekst: "Læs mere", href: "#" } },
      { titel: "Branche 3", tekst: "Fordel for netop denne gruppe.", link: { tekst: "Læs mere", href: "#" } },
      { titel: "Brugsscenarie 1", tekst: "Fordel for netop denne gruppe.", link: { tekst: "Læs mere", href: "#" } },
      { titel: "Brugsscenarie 2", tekst: "Fordel for netop denne gruppe.", link: { tekst: "Læs mere", href: "#" } },
      { titel: "Brugsscenarie 3", tekst: "Fordel for netop denne gruppe.", link: { tekst: "Læs mere", href: "#" } },
    ],
  },

  // 10 · Resultater
  resultater: {
    vis: true,
    eyebrow: "Resultater",
    overskrift: "Det ændrer sig, når I går i gang",
    tal: [{ tal: "00 %", tekst: "Nøgletal 1" }, { tal: "0 t", tekst: "Nøgletal 2" }, { tal: "0x", tekst: "Nøgletal 3" }],
    foer: ["Før 1", "Før 2", "Før 3"],
    efter: ["Efter 1", "Efter 2", "Efter 3"],
    link: { tekst: "Se cases", href: "#cases" },
    cta: { tekst: "Handling", href: "#kontakt" },
  },

  // 11 · Udtalelser
  udtalelser: {
    vis: true,
    eyebrow: "Udtalelser",
    overskrift: "Hvad kunderne siger",
    citater: [
      { citat: "Citat fra en kunde.", navn: "Navn", stilling: "Stilling", firma: "Virksomhed" },
      { citat: "Citat fra en kunde.", navn: "Navn", stilling: "Stilling", firma: "Virksomhed" },
      { citat: "Citat fra en kunde.", navn: "Navn", stilling: "Stilling", firma: "Virksomhed" },
    ],
    cta: { tekst: "Handling", href: "#kontakt" },
  },

  // 12 · Cases
  cases: {
    vis: true,
    eyebrow: "Cases",
    overskrift: "Sådan gjorde de",
    hoved: {
      firma: "Kundens navn",
      baggrund: "Kort om kunden.",
      udfordring: "Hvad var problemet.",
      loesning: "Hvad gjorde de.",
      resultat: "Hvad kom der ud af det.",
      tal: [{ tal: "00 %", tekst: "Nøgletal" }, { tal: "0", tekst: "Nøgletal" }],
      citat: "Citat fra kunden.",
      navn: "Navn, stilling",
      link: { tekst: "Læs hele casen", href: "#" },
    },
    flere: [
      { firma: "Kunde 2", tekst: "Kort resultat.", href: "#" },
      { firma: "Kunde 3", tekst: "Kort resultat.", href: "#" },
    ],
  },

  // 13 · Integrationer
  integrationer: {
    vis: true,
    eyebrow: "Integrationer",
    overskrift: "Virker med det, I allerede bruger",
    punkter: [
      { navn: "ChatGPT", logo: "/logos/chatgpt.png", tekst: "Kort beskrivelse." },
      { navn: "Copilot", logo: "/logos/copilot.png", tekst: "Kort beskrivelse." },
      { navn: "Claude", logo: "/logos/claude.png", tekst: "Kort beskrivelse." },
      { navn: "Integration 4", logo: "", tekst: "Kort beskrivelse." },
      { navn: "Integration 5", logo: "", tekst: "Kort beskrivelse." },
      { navn: "Integration 6", logo: "", tekst: "Kort beskrivelse." },
    ],
    api: "Kort om API og dokumentation.",
    link: { tekst: "Se dokumentation", href: "#" },
    cta: { tekst: "Handling", href: "#kontakt" },
  },

  // 14 · Metode
  metode: {
    vis: true,
    eyebrow: "Metoden",
    overskrift: "Derfor virker det",
    tekst: "Forklaring af teknologien og metoden bag.",
    punkter: [
      { titel: "Princip 1", tekst: "Kort forklaring." },
      { titel: "Princip 2", tekst: "Kort forklaring." },
      { titel: "Princip 3", tekst: "Kort forklaring." },
    ],
    billede: "Diagram over metoden",
    cta: { tekst: "Handling", href: "#kontakt" },
  },

  // 15 · Sikkerhed og GDPR
  sikkerhed: {
    vis: true,
    eyebrow: "Sikkerhed",
    overskrift: "Jeres data er i sikre hænder",
    punkter: [
      { titel: "Sikkerhed", tekst: "Kort forklaring." },
      { titel: "Privatliv", tekst: "Kort forklaring." },
      { titel: "Datahåndtering", tekst: "Kort forklaring." },
      { titel: "Compliance", tekst: "Kort forklaring." },
      { titel: "Certificeringer", tekst: "Kort forklaring." },
      { titel: "Databehandleraftale", tekst: "Kort forklaring." },
    ],
    link: { tekst: "Læs om sikkerhed", href: "/sikkerhed" },
    cta: { tekst: "Handling", href: "#kontakt" },
  },

  // 16 · Priser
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
    sammenligning: {
      raekker: ["Funktion 1", "Funktion 2", "Funktion 3", "Funktion 4", "Funktion 5"],
      // true = med, false = ikke med, tekst = vises som tekst
      vaerdier: [[true, true, true], [false, true, true], [false, true, true], [false, false, true], ["Basis", "Udvidet", "Fuld"]] as (boolean | string)[][],
    },
    vilkaar: "Betalingsvilkår, fx ingen binding og betaling pr. måned.",
    proeve: "Tilbud om prøve eller demo.",
    spoergsmaal: [
      { q: "Prisspørgsmål 1", a: "Svar." },
      { q: "Prisspørgsmål 2", a: "Svar." },
    ],
  },

  // 17 · Opstart
  opstart: {
    vis: true,
    eyebrow: "Opstart",
    overskrift: "Det sker der, når I har sagt ja",
    forloeb: [
      { tid: "Dag 1", titel: "Opsætning", tekst: "Hvad sker der." },
      { tid: "Uge 1", titel: "Træning", tekst: "Hvad sker der." },
      { tid: "Uge 2", titel: "I gang", tekst: "Hvad sker der." },
      { tid: "Løbende", titel: "Opfølgning", tekst: "Hvad sker der." },
    ],
    krav: ["Krav 1", "Krav 2"],
    stoette: [{ titel: "Support", tekst: "Kort." }, { titel: "Kundesucces", tekst: "Kort." }],
    cta: { tekst: "Handling", href: "#kontakt" },
  },

  // 18 · Hvorfor os
  hvorfor: {
    vis: true,
    eyebrow: "Hvorfor os",
    overskrift: "Forskellen på os og alternativerne",
    alternativer: ["Os", "Alternativ 1", "Alternativ 2"],
    raekker: [
      { titel: "Forskel 1", vaerdier: [true, false, false] },
      { titel: "Forskel 2", vaerdier: [true, true, false] },
      { titel: "Forskel 3", vaerdier: [true, false, true] },
      { titel: "Forskel 4", vaerdier: [true, false, false] },
    ],
    usp: ["Unikt salgsargument 1", "Unikt salgsargument 2", "Unikt salgsargument 3"],
    cta: { tekst: "Handling", href: "#kontakt" },
  },

  // 19 · Ressourcer
  ressourcer: {
    vis: true,
    eyebrow: "Ressourcer",
    overskrift: "Lær mere",
    fremhaevet: { type: "Artikel", titel: "Titel på fremhævet artikel", tekst: "Kort uddrag.", href: "#" },
    typer: [
      { type: "Blog", titel: "Titel", href: "/blog" },
      { type: "Guide", titel: "Titel", href: "#" },
      { type: "Whitepaper", titel: "Titel", href: "#" },
      { type: "Video", titel: "Titel", href: "#" },
      { type: "Tutorial", titel: "Titel", href: "#" },
      { type: "Webinar", titel: "Titel", href: "#" },
    ],
    link: { tekst: "Se alle ressourcer", href: "/blog" },
  },

  // 20 · Nyheder
  nyheder: {
    vis: true,
    eyebrow: "Nyheder",
    overskrift: "Seneste nyt",
    punkter: [
      { dato: "1. jan. 2027", type: "Produkt", titel: "Titel på nyhed", href: "#" },
      { dato: "1. jan. 2027", type: "Virksomhed", titel: "Titel på nyhed", href: "#" },
      { dato: "1. jan. 2027", type: "Event", titel: "Titel på nyhed", href: "#" },
    ],
    link: { tekst: "Alle nyheder", href: "#" },
  },

  // 21 · Team og virksomhed
  omOs: {
    vis: true,
    eyebrow: "Om os",
    overskrift: "Folkene bag",
    om: "Kort om virksomheden.",
    mission: "Missionen i én sætning.",
    vision: "Visionen i én sætning.",
    historie: "Stifterens historie i et par sætninger.",
    vaerdier: ["Værdi 1", "Værdi 2", "Værdi 3"],
    team: [
      { navn: "Navn", stilling: "Stilling" },
      { navn: "Navn", stilling: "Stilling" },
      { navn: "Navn", stilling: "Stilling" },
      { navn: "Navn", stilling: "Stilling" },
    ],
    tidslinje: [{ aar: "2025", tekst: "Milepæl" }, { aar: "2026", tekst: "Milepæl" }, { aar: "2027", tekst: "Milepæl" }],
    job: { tekst: "Se ledige stillinger", href: "#" },
  },

  // 22 · Partnere
  partnere: {
    vis: true,
    eyebrow: "Partnere",
    overskrift: "Vores netværk",
    typer: [
      { titel: "Strategiske partnere", tekst: "Kort.", logoer: ["Partner", "Partner"] },
      { titel: "Teknologipartnere", tekst: "Kort.", logoer: ["Partner", "Partner"] },
      { titel: "Forhandlere", tekst: "Kort.", logoer: ["Partner", "Partner"] },
    ],
    program: "Kort om partnerprogrammet.",
    citat: { citat: "Citat fra en partner.", navn: "Navn, virksomhed" },
    cta: { tekst: "Bliv partner", href: "#kontakt" },
  },

  // 23 · Community
  community: {
    vis: true,
    eyebrow: "Community",
    overskrift: "Mød andre, der lærer AI",
    punkter: [
      { titel: "Community", tekst: "Kort." },
      { titel: "Events", tekst: "Kort." },
      { titel: "Medlemskab", tekst: "Kort." },
      { titel: "Brugergrupper", tekst: "Kort." },
    ],
    sociale: [{ tekst: "LinkedIn", href: "#" }, { tekst: "Instagram", href: "#" }, { tekst: "YouTube", href: "#" }],
    cta: { tekst: "Bliv en del af det", href: "#" },
  },

  // 24 · FAQ
  faq: {
    vis: true,
    eyebrow: "Spørgsmål og svar",
    overskrift: "Spørgsmål, vi ofte får",
    kategorier: [
      { navn: "Generelt", spoergsmaal: [{ q: "Spørgsmål", a: "Svar." }, { q: "Spørgsmål", a: "Svar." }] },
      { navn: "Produkt", spoergsmaal: [{ q: "Spørgsmål", a: "Svar." }] },
      { navn: "Priser", spoergsmaal: [{ q: "Spørgsmål", a: "Svar." }] },
      { navn: "Teknik", spoergsmaal: [{ q: "Spørgsmål", a: "Svar." }] },
      { navn: "Sikkerhed", spoergsmaal: [{ q: "Spørgsmål", a: "Svar." }] },
      { navn: "Opstart", spoergsmaal: [{ q: "Spørgsmål", a: "Svar." }] },
      { navn: "Support", spoergsmaal: [{ q: "Spørgsmål", a: "Svar." }] },
      { navn: "Opsigelse", spoergsmaal: [{ q: "Spørgsmål", a: "Svar." }] },
    ],
  },

  // 25 · Afsluttende CTA
  slutCta: {
    vis: true,
    overskrift: "Stærk afsluttende overskrift",
    tekst: "Én sætning, der giver lyst til at gå i gang.",
    cta: { tekst: "Primær handling", href: "#kontakt" },
    cta2: { tekst: "Sekundær handling", href: "#demo" },
    tillid: "Kort tillidslinje",
  },

  // 26 · Nyhedsbrev
  nyhedsbrev: {
    vis: true,
    overskrift: "Tilmeld dig nyhedsbrevet",
    tekst: "Hvad får man, og hvor tit.",
    knap: "Tilmeld",
    privatliv: "Vi bruger kun din mail til nyhedsbrevet. Afmeld når som helst.",
    tak: "Tak. Tjek din indbakke.",
  },

  // 27 · Footer
  footer: {
    beskrivelse: "Kort beskrivelse af virksomheden.",
    kolonner: [
      { titel: "Virksomhed", links: [{ tekst: "Om os", href: "#om-os" }, { tekst: "Job", href: "#" }, { tekst: "Partnere", href: "#partnere" }] },
      { titel: "Produkt", links: [{ tekst: "Platformen", href: "#loesning" }, { tekst: "Funktioner", href: "#funktioner" }, { tekst: "Priser", href: "#priser" }] },
      { titel: "Løsninger", links: [{ tekst: "Branche 1", href: "#brancher" }, { tekst: "Branche 2", href: "#brancher" }, { tekst: "Branche 3", href: "#brancher" }] },
      { titel: "Ressourcer", links: [{ tekst: "Blog", href: "/blog" }, { tekst: "Guides", href: "#" }, { tekst: "Webinarer", href: "#" }] },
      { titel: "Support", links: [{ tekst: "Hjælp", href: "#" }, { tekst: "Spørgsmål og svar", href: "#faq" }, { tekst: "Kontakt", href: "#kontakt" }] },
      { titel: "Juridisk", links: [{ tekst: "Privatliv", href: "/privatliv" }, { tekst: "Vilkår", href: "/vilkaar" }, { tekst: "Cookies", href: "#" }, { tekst: "Tilgængelighed", href: "#" }] },
    ],
    kontakt: { telefon: "30 12 70 10", mail: "kontakt@mindforward.dk", adresse: "Adresse" },
    sociale: [{ tekst: "LinkedIn", href: "#" }, { tekst: "Instagram", href: "#" }, { tekst: "YouTube", href: "#" }],
    firma: "Mindforward ApS",
    aar: "2026",
    cvr: "CVR 00000000",
  },
};
