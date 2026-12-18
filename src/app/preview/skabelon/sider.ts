// Text for the template's subpages (Marco 2026-11-26: "lav resten af siden færdig, som du tror vi ville have det").
// Written from the copy brief in tekster/copy-brief.md. Anything not yet confirmed is marked [i firkantede klammer]
// or with a comment. Every page uses the same frame: header, a dark top, blocks, the final CTA and the footer.

import type { IconName } from "@/components/ui/Icon";

export type Blok =
  | { type: "tekst"; id?: string; eyebrow?: string; overskrift: string; tekst: string; punkter?: string[]; billede?: string; tone?: "white" | "cream" | "dark" }
  | { type: "punkter"; id?: string; eyebrow?: string; overskrift: string; intro?: string; punkter: { titel: string; tekst: string; ikon?: IconName }[]; tone?: "white" | "cream" | "dark" }
  | { type: "trin"; id?: string; eyebrow?: string; overskrift: string; trin: { titel: string; tekst: string }[]; tone?: "white" | "cream" | "dark" }
  | { type: "faq"; id?: string; eyebrow?: string; overskrift: string; spoergsmaal: { q: string; a: string }[]; tone?: "white" | "cream" | "dark" }
  | { type: "priser" }
  | { type: "sammenligning"; overskrift: string; kolonner: string[]; raekker: { titel: string; vaerdier: (boolean | string)[] }[] }
  | { type: "kontakt" }
  | { type: "udtalelser" };

export type Side = { titel: string; eyebrow: string; overskrift: string; intro: string; cta?: boolean; blokke: Blok[] };

export const sider: Record<string, Side> = {
  platform: {
    titel: "Platformen",
    eyebrow: "Platformen",
    overskrift: "Sådan virker\nMindforward",
    intro: "En læringsplatform, der tilpasser sig jeres branche, stillinger og behov. Hele holdet træner lidt hver dag på opgaver fra deres eget arbejde, og lederen kan følge med hele vejen.",
    cta: true,
    blokke: [
      {
        type: "trin",
        eyebrow: "Fra start til hverdag",
        overskrift: "Tre trin, så kører det",
        trin: [
          { titel: "Fortæl, hvem I er", tekst: "Vælg branche og stillinger. Platformen bygger et forløb, der passer til hver enkelt medarbejder." },
          { titel: "Træn på rigtige opgaver", tekst: "Medarbejderne løser opgaver, der ligner dem fra deres egen hverdag. Hvert niveau skal bestås for at komme videre." },
          { titel: "Bliv ved med at blive bedre", tekst: "Nyt indhold kommer løbende, når AI-værktøjerne ændrer sig. Lederen ser, hvem der kommer bagud, og kan skubbe til dem." },
        ],
      },
      {
        type: "tekst",
        tone: "cream",
        eyebrow: "Tilpasset",
        overskrift: "Opgaver fra\njeres egen hverdag",
        tekst: "En bogholder og en sælger har ikke brug for den samme AI-træning. Derfor bygges opgaverne ud fra jeres branche og den enkeltes stilling, så det, de lærer, kan bruges i morgen.",
        punkter: ["Tilpasset branche", "Tilpasset stilling", "Tilpasset jeres behov"],
        billede: "Eksempel på en opgave tilpasset en stilling",
      },
      {
        type: "tekst",
        tone: "dark",
        id: "leder",
        eyebrow: "Til lederen",
        overskrift: "Overblik over\nhele holdet",
        tekst: "Se, hvem der er i gang, hvor langt de er nået, og hvem der er kommet bagud. Skub til dem direkte i platformen, uden at skulle jagte nogen på mail.",
        punkter: ["Status for hver medarbejder", "Skub til dem, der er bagud", "Se fremskridt over tid"],
        billede: "Skærmbillede af lederoverblikket",
      },
      {
        type: "punkter",
        eyebrow: "Funktioner",
        overskrift: "Alt det, holdet skal bruge",
        punkter: [
          { titel: "Bestå for at komme videre", tekst: "Hvert niveau skal bestås, så I ved, at kompetencerne er der.", ikon: "check" },
          { titel: "Altid opdateret", tekst: "Nyt indhold, når AI-værktøjerne ændrer sig.", ikon: "sparkle" },
          { titel: "Lidt hver dag", tekst: "Korte forløb, der passer ind mellem møder og opgaver.", ikon: "clock" },
          { titel: "På telefonen", tekst: "Træn, hvor det passer, også på farten.", ikon: "mobile" },
          { titel: "Data i EU", tekst: "Platformen er hostet i EU, med databehandleraftale fra start.", ikon: "shield" },
          { titel: "Kursusbevis", tekst: "Et bevis på det, medarbejderen har lært. [Bekræftes]", ikon: "doc" },
        ],
      },
    ],
  },

  loesninger: {
    titel: "Løsninger",
    eyebrow: "Løsninger",
    overskrift: "AI-træning til\njeres branche",
    intro: "Uanset om I er 10 eller 4.000, og uanset hvad I laver, tilpasser Mindforward sig jeres hverdag. Her er nogle eksempler på, hvordan det ser ud.",
    cta: true,
    blokke: [
      {
        type: "punkter",
        eyebrow: "Eksempler",
        overskrift: "Samme platform, forskellige hverdage",
        intro: "Eksempler på opgaver, medarbejderne kan træne på. Opgaverne bygges ud fra jeres branche og stillinger.",
        punkter: [
          { titel: "Økonomi og revision", tekst: "Gennemgå bilag, skriv notater til kunder og find fejl i lange regneark.", ikon: "chart" },
          { titel: "Salg og kundeservice", tekst: "Forbered møder, svar hurtigere på mails og skriv tilbud, der lyder som jer.", ikon: "mail" },
          { titel: "HR", tekst: "Skriv jobopslag, lav onboarding-planer og saml svar fra medarbejderundersøgelser.", ikon: "user" },
          { titel: "Marketing", tekst: "Lav udkast til opslag, nyhedsbreve og kampagner i jeres egen tone.", ikon: "sparkle" },
          { titel: "Produktion og logistik", tekst: "Skriv instrukser, opsummer rapporter og planlæg vagter og leverancer.", ikon: "server" },
          { titel: "Ledelse", tekst: "Forbered beslutninger, opsummer lange dokumenter og planlæg møder.", ikon: "form" },
        ],
      },
      {
        type: "tekst",
        id: "ledere",
        tone: "dark",
        eyebrow: "Til ledere",
        overskrift: "Få hele holdet med,\nikke kun de nysgerrige",
        tekst: "Mindforward giver alle en reel chance for at lære AI. Du kan se, hvem der er i gang, og skubbe til dem, der kommer bagud, så investeringen ikke ender som endnu en glemt kursusdag.",
        billede: "Lederoverblik",
      },
      {
        type: "tekst",
        id: "hr",
        tone: "cream",
        eyebrow: "Til HR og udvikling",
        overskrift: "Kompetenceløft,\nder holder",
        tekst: "Et løbende forløb i stedet for enkeltstående kurser. Indholdet følger med, når AI udvikler sig, og I kan se, at kompetencerne faktisk er på plads.",
        billede: "Fremskridt for en afdeling",
      },
      {
        type: "tekst",
        id: "medarbejdere",
        eyebrow: "Til medarbejdere",
        overskrift: "Lær AI i dit\neget job",
        tekst: "Ingen lange videoer om ting, du aldrig skal bruge. Du træner på opgaver, der ligner dem, du sidder med, lidt hver dag, i dit eget tempo.",
        billede: "En opgave på telefonen",
      },
    ],
  },

  priser: {
    titel: "Priser",
    eyebrow: "Priser",
    overskrift: "Enkel pris.\nIngen binding.",
    intro: "Betal pr. bruger pr. måned. Prøv gratis i 7 dage, og se selv, om det passer til jer. [Priserne bekræftes af Marco.]",
    blokke: [
      { type: "priser" },
      {
        type: "sammenligning",
        overskrift: "Sammenlign pakkerne",
        kolonner: ["Privat", "Virksomhed", "Stor virksomhed"],
        raekker: [
          { titel: "Hele platformen", vaerdier: [true, true, true] },
          { titel: "Tilpasset stilling", vaerdier: [true, true, true] },
          { titel: "Tilpasset branche", vaerdier: [false, true, true] },
          { titel: "Overblik til lederen", vaerdier: [false, true, true] },
          { titel: "Forløb pr. afdeling", vaerdier: [false, false, true] },
          { titel: "Fast kontaktperson", vaerdier: [false, false, true] },
        ],
      },
      {
        type: "faq",
        eyebrow: "Spørgsmål om priser",
        overskrift: "Det, folk spørger om",
        spoergsmaal: [
          { q: "Hvad sker der efter de 7 gratis dage?", a: "I vælger selv, om I vil fortsætte. Der er ingen binding." },
          { q: "Kan vi stoppe igen?", a: "Ja. I betaler pr. bruger pr. måned og kan stoppe, når I vil." },
          { q: "Kan vi tilføje flere brugere senere?", a: "Ja. I kan tilføje og fjerne brugere hen ad vejen og betaler kun for dem, der er med." },
          { q: "Hvordan betaler vi?", a: "[Betalingsmåde bekræftes: kort eller faktura.]" },
        ],
      },
    ],
  },

  kunder: {
    titel: "Kunder",
    eyebrow: "Kunder",
    overskrift: "Sådan bruger\nde Mindforward",
    intro: "Vores første kunder er ved at komme i gang. Her viser vi, hvad de har fået ud af det, med deres egne ord og tal.",
    cta: true,
    blokke: [
      {
        type: "punkter",
        eyebrow: "Cases",
        overskrift: "Cases på vej",
        intro: "De første fem virksomheder og fem privatpersoner tester platformen nu. Deres historier kommer her.",
        punkter: [
          { titel: "[Virksomhed 1]", tekst: "Branche, antal brugere og hvad de har fået ud af det.", ikon: "chart" },
          { titel: "[Virksomhed 2]", tekst: "Branche, antal brugere og hvad de har fået ud af det.", ikon: "chart" },
          { titel: "[Virksomhed 3]", tekst: "Branche, antal brugere og hvad de har fået ud af det.", ikon: "chart" },
        ],
      },
      { type: "udtalelser" },
    ],
  },

  sikkerhed: {
    titel: "Sikkerhed",
    eyebrow: "Sikkerhed",
    overskrift: "Jeres data\ner i sikre hænder",
    intro: "AI-træning må aldrig blive en sikkerhedsrisiko. Her er, hvordan vi passer på jeres data.",
    blokke: [
      {
        type: "punkter",
        tone: "cream",
        overskrift: "Det kan I regne med",
        punkter: [
          { titel: "Data i EU", tekst: "Platformen er hostet i EU.", ikon: "server" },
          { titel: "Databehandleraftale", tekst: "I får en databehandleraftale fra start.", ikon: "doc" },
          { titel: "GDPR", tekst: "Vi behandler kun de data, der skal til for at platformen virker.", ikon: "shield" },
          { titel: "Adgang", tekst: "[Hvem kan se hvad, fx at lederen ikke ser medarbejdernes tekst. Bekræftes.]", ikon: "lock" },
        ],
      },
      {
        type: "faq",
        overskrift: "Spørgsmål om sikkerhed",
        spoergsmaal: [
          { q: "Hvor ligger vores data?", a: "I EU." },
          { q: "Får vi en databehandleraftale?", a: "Ja, fra start." },
          { q: "Bliver vores data brugt til at træne AI-modeller?", a: "[Svar bekræftes af Marco.]" },
        ],
      },
    ],
  },

  "om-os": {
    titel: "Om os",
    eyebrow: "Om Mindforward",
    overskrift: "Alle skal have\nen reel chance",
    intro: "Mindforward findes, fordi AI-læring i dag enten er for generel, for dyr eller forbeholdt dem, der har tid til at dykke ned i det selv. Vi vil give hele holdet en reel chance for at lære.",
    cta: true,
    blokke: [
      {
        type: "tekst",
        tone: "cream",
        eyebrow: "Historien",
        overskrift: "Hvorfor vi\nbyggede det",
        tekst: "[Marcos egen historie: hvad han så hos virksomhederne, og hvorfor han startede Mindforward.]",
        billede: "Foto af Marco Nielsen, stifter",
      },
      {
        type: "punkter",
        eyebrow: "Det, vi tror på",
        overskrift: "Sådan arbejder vi",
        punkter: [
          { titel: "Alle skal med", tekst: "Ikke kun lederen eller de mest nysgerrige. Hele holdet.", ikon: "user" },
          { titel: "Man lærer ved at gøre det", tekst: "Rigtige opgaver fra hverdagen, ikke teori.", ikon: "check" },
          { titel: "Ærlighed", tekst: "Vi viser rigtige resultater og rigtige kunder, intet andet.", ikon: "shield" },
        ],
      },
    ],
  },

  kontakt: {
    titel: "Kontakt",
    eyebrow: "Kontakt",
    overskrift: "Lad os tage\nen snak",
    intro: "Book en demo, eller skriv, hvis I har spørgsmål. Vi svarer inden for én hverdag.",
    blokke: [{ type: "kontakt" }],
  },
};
