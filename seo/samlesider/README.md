# Samlesider pr. værktøj

Udkast til to nye sider, der samler alt, bloggen har om ét værktøj, og
sender læseren videre til kurset. Teksterne er klar. Siderne skal bygges af
Marco, fordi de er nye sider med layout.

## Hvorfor

I dag ligger alle indlæg i én lang liste på `/blog`. Google kan ikke se, at
vi har en hel klynge om Claude eller ChatGPT, og læseren kan ikke finde de
andre indlæg om samme værktøj. En samleside løser begge dele og giver
kursussiden flere interne links.

## Forslag til opbygning

| | Claude | ChatGPT |
|---|---|---|
| Adresse | `/blog/emne/claude` | `/blog/emne/chatgpt` |
| Tekst | [`claude.md`](claude.md) | [`chatgpt.md`](chatgpt.md) |
| Linker til | `/claude-kursus` | `/chatgpt-kursus` |

- **Adressen** ligger under `/blog/`, så den ikke konkurrerer med
  kursussiderne. `/claude-kursus` og `/chatgpt-kursus` ejer fortsat
  søgeordene "claude kursus", "claude ai" og "chatgpt kursus".
- **Listen med indlæg** bør komme af sig selv. Forslag: et valgfrit felt i
  indlæggenes front matter, `topics: ["claude"]`, som siden filtrerer på.
  Blog-agenterne kan udfylde feltet, når det findes. Indtil da står de
  indlæg, der hører til, i hver tekstfil.
- **Strukturerede data:** `CollectionPage` med `BreadcrumbList` (Forside,
  Blog, emnet) og `FAQPage` for de tre spørgsmål nederst.
- **Links ind:** fra `/blog` (en række med emner øverst), fra kursussiden
  ("Læs mere om Claude") og fra hvert indlæg om emnet.
- **Sitemap:** begge sider med i `src/app/sitemap.ts`.

Copilot kan få en tilsvarende side bagefter. Den har flest indlæg i dag.

## Regler for teksten

Teksterne følger `seo/blog-sprogregler.md` (ligger i pull request #3). De
siger kun det om Mindforward, som runbooken tillader, og der står ingen
priser i dem.
