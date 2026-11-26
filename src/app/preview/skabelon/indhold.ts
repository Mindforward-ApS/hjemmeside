// All text in the template (Marco 2026-11-26). The front page has 11 parts in this order: header, hero, trust strip,
// problem, solution + how it works, testimonials, features, demo, prices, FAQ, final CTA + footer (with the
// newsletter). The testimonials also get their own subpage (udtalelserSide). Replace the placeholder text here; the
// layout in Skabelon.tsx reads everything from this file. Set `vis: false` on a section to leave it out.
// The earlier 27-section version is in git (commit ec6d371).

const side = "/preview/skabelon";

export const indhold = {
  // 1 · Header
  header: {
    nyhedsbar: { vis: true, tekst: "Nyt: Prøv Mindforward gratis i 7 dage", link: { tekst: "Kom i gang", href: "#kontakt" } },
    menu: [
      { titel: "Produkt", punkter: [
        { tekst: "Sådan virker det", beskrivelse: "Fra opstart til hverdag i tre trin", href: "#loesning" },
        { tekst: "Se en opgave", beskrivelse: "Prøv, hvordan træningen ser ud", href: "#demo" },
        { tekst: "Funktioner", beskrivelse: "Alt det, holdet skal bruge", href: "#funktioner" },
        { tekst: "Platformen", beskrivelse: "Hele vejen rundt om platformen", href: `${side}/platform` },
      ] },
      { titel: "Løsninger", punkter: [
        { tekst: "Til jeres branche", beskrivelse: "Opgaver fra jeres egen hverdag", href: `${side}/loesninger` },
        { tekst: "Til ledere", beskrivelse: "Overblik og skub til holdet", href: `${side}/loesninger#ledere` },
        { tekst: "Til HR og udvikling", beskrivelse: "Kompetenceløft for alle", href: `${side}/loesninger#hr` },
        { tekst: "Til medarbejdere", beskrivelse: "Lær AI i dit eget job", href: `${side}/loesninger#medarbejdere` },
      ] },
      { titel: "Kunder", punkter: [
        { tekst: "Udtalelser", beskrivelse: "Hvad brugerne siger", href: `${side}/udtalelser` },
        { tekst: "Cases", beskrivelse: "Sådan gjorde de", href: `${side}/kunder` },
      ] },
      { titel: "Om os", punkter: [
        { tekst: "Om Mindforward", beskrivelse: "Hvorfor vi gør det her", href: `${side}/om-os` },
        { tekst: "Sikkerhed", beskrivelse: "Jeres data i EU", href: `${side}/sikkerhed` },
        { tekst: "Blog", beskrivelse: "Nyt om AI på arbejdet", href: `${side}/blog` },
        { tekst: "Kontakt", beskrivelse: "Tal med os", href: `${side}/kontakt` },
      ] },
    ],
    priser: { tekst: "Priser", href: `${side}/priser` },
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
    overskrift: "Ét sted, hvor\nAI-læringen bare kører",
    tekst: "Mindforward samler det hele i én læringsplatform. Indholdet tilpasser sig jeres branche og stillinger, og hele holdet træner lidt hver dag på opgaver fra deres eget arbejde.",
    trin: [
      { titel: "Fortæl, hvem I er", tekst: "Vælg branche og stillinger. Platformen bygger et forløb, der passer til hver medarbejder." },
      { titel: "Træn på rigtige opgaver", tekst: "Medarbejderne løser opgaver fra deres egen hverdag og skal bestå for at komme videre." },
      { titel: "Bliv ved med at blive bedre", tekst: "Nyt indhold kommer løbende, når AI ændrer sig. Lederen kan se, hvem der kommer bagud, og skubbe til dem." },
    ],
    billede: "Produktbillede eller video af platformen",
    cta: { tekst: "Prøv 7 dage gratis", href: "#kontakt" },
  },

  // 6 · Udtalelser (de 3 stærkeste; resten på undersiden). Pladsholdere, indtil de første 10 kunder har sagt noget.
  udtalelser: {
    vis: true,
    eyebrow: "Udtalelser",
    overskrift: "Hvad kunderne siger",
    citater: [
      { citat: "Her kommer citatet fra en af de første fem virksomheder.", navn: "Navn", stilling: "Stilling", firma: "Virksomhed" },
      { citat: "Her kommer citatet fra en af de første fem privatpersoner.", navn: "Navn", stilling: "Stilling", firma: "Virksomhed" },
      { citat: "Her kommer citatet fra en leder, der har haft hele holdet med.", navn: "Navn", stilling: "Stilling", firma: "Virksomhed" },
    ],
    link: { tekst: "Se flere udtalelser", href: `${side}/udtalelser` },
  },

  // 7 · Funktioner (højst 6)
  funktioner: {
    vis: true,
    eyebrow: "Platformen",
    overskrift: "Alt det, holdet skal bruge, ét sted",
    punkter: [
      { titel: "Tilpasset branche og stilling", tekst: "Opgaverne ligner dem, medarbejderne møder i deres eget job, uanset om de sidder i økonomi, salg eller på lageret." },
      { titel: "Træning på rigtige opgaver", tekst: "Man lærer ved at gøre det. Hver lektion slutter med en opgave, man selv skal løse." },
      { titel: "Bestå for at komme videre", tekst: "Hvert niveau skal bestås, så I ved, at kompetencerne faktisk er der." },
      { titel: "Overblik til lederen", tekst: "Se, hvem der er i gang, og hvem der er kommet bagud, og skub til dem direkte i platformen." },
      { titel: "Altid opdateret", tekst: "Når AI-værktøjerne ændrer sig, kommer der nyt indhold. Uden en ny kursusdag i kalenderen." },
      { titel: "Lidt hver dag", tekst: "Korte forløb, der passer ind i en travl arbejdsdag, også på telefonen." },
    ],
  },

  // 8 · Demo / øvemiljø
  demo: {
    vis: true,
    eyebrow: "Prøv selv",
    overskrift: "Se, hvordan en opgave ser ud",
    faner: ["Demo", "Før og efter"],
    demo: "Interaktiv demo af en opgave",
    foer: "Før: et generelt AI-kursus",
    efter: "Efter: en opgave fra jeres egen branche",
    cta: { tekst: "Prøv 7 dage gratis", href: "#kontakt" },
  },

  // 9 · Priser (kun pakkerne; detaljer på priser-undersiden). PRISERNE SKAL BEKRÆFTES af Marco.
  priser: {
    vis: true,
    eyebrow: "Priser",
    overskrift: "Én pris pr. medarbejder",
    forklaring: "Betal pr. bruger pr. måned. Prøv gratis i 7 dage, og stop når som helst.",
    pakker: [
      { navn: "Privat", pris: "69", enhed: "kr. / md.", tekst: "Til dig, der vil lære AI til dit eget arbejde.", punkter: ["Hele platformen", "Tilpasset din stilling", "Nyt indhold hver måned"], cta: "Prøv 7 dage gratis", fremhaevet: false },
      { navn: "Virksomhed", pris: "69", enhed: "kr. / bruger / md.", tekst: "Til teams. 55 kr. pr. bruger fra 10 brugere.", punkter: ["Alt i Privat", "Tilpasset jeres branche", "Overblik til lederen", "Skub til dem, der er bagud"], cta: "Prøv 7 dage gratis", fremhaevet: true },
      { navn: "Stor virksomhed", pris: "Aftale", enhed: "", tekst: "Til organisationer med mange afdelinger.", punkter: ["Alt i Virksomhed", "Forløb pr. afdeling", "Fast kontaktperson", "Hjælp til opstart"], cta: "Book en demo", fremhaevet: false },
    ],
    vilkaar: "Alle priser er ekskl. moms for virksomheder. Ingen binding.",
    link: { tekst: "Se alle detaljer om priser", href: `${side}/priser` },
  },

  // 10 · Spørgsmål og svar (5–6)
  faq: {
    vis: true,
    eyebrow: "Spørgsmål og svar",
    overskrift: "Spørgsmål, vi ofte får",
    spoergsmaal: [
      { q: "Hvad er Mindforward?", a: "En læringsplatform, hvor hele holdet træner AI på opgaver fra deres eget arbejde. Indholdet tilpasser sig jeres branche, stillinger og behov." },
      { q: "Hvordan kan det passe til lige netop vores branche?", a: "Når I starter, vælger I branche og stillinger. Opgaverne bygges ud fra det, så en bogholder og en sælger træner på hver deres hverdag." },
      { q: "Hvor lang tid skal medarbejderne bruge?", a: "Lidt hver dag. Forløbene er korte, så de kan passes ind mellem møder og opgaver." },
      { q: "Hvad sker der efter de 7 gratis dage?", a: "I vælger selv, om I vil fortsætte. Der er ingen binding, og I betaler pr. bruger pr. måned." },
      { q: "Er vores data sikre?", a: "Platformen er hostet i EU, og I får en databehandleraftale fra start." },
      { q: "Hvad hvis nogen kommer bagud?", a: "Lederen kan se, hvem der er i gang, og skubbe til dem, der er kommet bagud, direkte i platformen." },
    ],
  },

  // 11 · Afsluttende CTA
  slutCta: {
    vis: true,
    overskrift: "Giv hele holdet en reel chance for at lære AI",
    tekst: "Prøv Mindforward gratis i 7 dage, og se selv, hvordan det passer til jeres hverdag.",
    cta: { tekst: "Prøv 7 dage gratis", href: "#kontakt" },
    cta2: { tekst: "Book en demo", href: `${side}/kontakt` },
    tillid: "Ingen binding. Data i EU.",
  },

  // 12 · Footer (med nyhedsbrevet). Sociale links mangler rigtige adresser (href "#").
  footer: {
    nyhedsbrev: {
      overskrift: "Nyt om AI på arbejdet",
      tekst: "Nye værktøjer, gode eksempler og nyt fra platformen. Afmeld når som helst.",
      knap: "Tilmeld",
      privatliv: "Vi bruger kun din mail til nyhedsbrevet. Afmeld når som helst.",
      tak: "Tak. Tjek din indbakke.",
    },
    beskrivelse: "Læringsplatformen, der tilpasser AI-træning til jeres branche, stillinger og behov.",
    kolonner: [
      { titel: "Platformen", links: [{ tekst: "Sådan virker det", href: `${side}/platform` }, { tekst: "Løsninger", href: `${side}/loesninger` }, { tekst: "Priser", href: `${side}/priser` }, { tekst: "Sikkerhed", href: `${side}/sikkerhed` }] },
      { titel: "Kunder", links: [{ tekst: "Udtalelser", href: `${side}/udtalelser` }, { tekst: "Cases", href: `${side}/kunder` }] },
      { titel: "Ressourcer", links: [{ tekst: "Blog", href: `${side}/blog` }, { tekst: "Spørgsmål og svar", href: "#faq" }] },
      { titel: "Virksomhed", links: [{ tekst: "Om os", href: `${side}/om-os` }, { tekst: "Kontakt", href: `${side}/kontakt` }] },
      { titel: "Juridisk", links: [{ tekst: "Privatliv", href: "/privatliv" }, { tekst: "Handelsbetingelser", href: "/vilkaar" }, { tekst: "Cookies", href: "/privatliv#cookies" }] },
    ],
    kontakt: { telefon: "30 12 70 10", mail: "kontakt@mindforward.dk", adresse: "[Adresse]" },
    sociale: [
      { tekst: "LinkedIn", href: "#", ikon: "linkedin" },
      { tekst: "Instagram", href: "#", ikon: "instagram" },
      { tekst: "Facebook", href: "#", ikon: "facebook" },
      { tekst: "YouTube", href: "#", ikon: "youtube" },
      { tekst: "TikTok", href: "#", ikon: "tiktok" },
    ],
    firma: "Mindforward ApS",
    cvr: "CVR [00000000]",
    aar: "2026",
  },

  // Underside: /udtalelser
  udtalelserSide: {
    eyebrow: "Udtalelser",
    overskrift: "Hvad brugerne\nsiger",
    intro: "De første fem virksomheder og fem privatpersoner tester Mindforward nu. Her kan du se og læse, hvad de har fået ud af det, med deres egne ord.",
    videoer: [
      { navn: "Navn", stilling: "Stilling", firma: "Virksomhed", label: "Video-udtalelse 1" },
      { navn: "Navn", stilling: "Stilling", firma: "Virksomhed", label: "Video-udtalelse 2" },
    ],
    citater: Array.from({ length: 9 }, (_, i) => ({ citat: `Citat fra kunde ${i + 1}.`, navn: "Navn", stilling: "Stilling", firma: "Virksomhed" })),
  },
};
