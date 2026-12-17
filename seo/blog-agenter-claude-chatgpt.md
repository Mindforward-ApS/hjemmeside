# Blog-agenterne for Claude og ChatGPT

To blog-agenter, der kører ved siden af de to første
(`mindforward-blog-trend-tirsdag` og
`mindforward-blog-keyword-torsdag-soendag`). Oprettet 17. december 2026.

| Agent | Navn i Slack | Kører | Kø | Spor i loggen |
|---|---|---|---|---|
| `mindforward-blog-claude-onsdag` | 🟠 Claude-agenten | onsdag | [`blog-koe-claude.md`](blog-koe-claude.md) | `claude` |
| `mindforward-blog-chatgpt-fredag` | 🟢 ChatGPT-agenten | fredag | [`blog-koe-chatgpt.md`](blog-koe-chatgpt.md) | `chatgpt` |

Ugen ser sådan ud: tirsdag trend, onsdag Claude, torsdag keyword, fredag
ChatGPT, søndag keyword.

## Sådan arbejder de

De følger [`blog-cloud-runbook.md`](blog-cloud-runbook.md) fra ende til
anden: adskillelse, forudsætninger, dublet-tjek, filformat, billeder,
`node scripts/blog-check.mjs`, udgivelse og live-tjek. Reglerne herunder
kommer oveni. Hvor de er strengere end runbooken, gælder de strengeste.

1. **Emnet kommer fra agentens egen kø**, ikke fra `blog-backlog.md`. Det er
   det øverste emne i køen, som ikke er udgivet. `category: guide`.
2. **Sproget følger [`blog-sprogregler.md`](blog-sprogregler.md).** Læs den
   før du skriver, og kør "Sidste tjek før udgivelse" til sidst.
3. **Kilder skal åbnes.** Hver påstand om en funktion, en pris eller en
   grænse skal komme fra en side, du selv har åbnet og læst, helst
   producentens egen (anthropic.com, claude.com, support.claude.com,
   openai.com, help.openai.com). Link til siden i teksten.
   - Kan producentens side ikke åbnes, så brug to uafhængige kilder, der
     siger det samme, og skriv i rapporten, at producentens side ikke kunne
     åbnes.
   - Kan en pris ikke bekræftes på producentens egen side, så skriv ikke
     tallet. Link til prissiden i stedet.
   - Skriv aldrig om en funktion ud fra, hvad du husker. Produkterne ændrer
     sig hver måned.
4. **"Tjekket den <dato>".** Under første afsnit står én linje i kursiv:
   `*Tjekket den 17. december 2026.*` med dagens dato.
5. **Opbygning:** svar på titlens spørgsmål i de første to-fire sætninger.
   Derefter: hvad det er, hvem det er til, sådan kommer du i gang (trin for
   trin), hvad det ikke kan, og ofte stillede spørgsmål. Mindst ét konkret
   eksempel fra en almindelig arbejdsdag på et dansk kontor.
6. **Ingen kåring uden grund.** I sammenligninger skal læseren kunne se,
   hvad der taler for hvert valg. Skriv aldrig, at ét værktøj "er bedst"
   uden at sige til hvad.
7. **Link og CTA** som i runbooken: siden, der ejer kernesøgeordet, i første
   tredjedel, og en CTA til samme side eller `/priser` til sidst.
8. **"Læs også".** Lige før `## Ofte stillede spørgsmål` står et afsnit
   `## Læs også` med to-tre links til andre indlæg på bloggen, som en
   punktliste med indlæggets titel som linktekst. Vælg indlæg om samme
   værktøj først. Link kun til indlæg, der findes i `content/blog/`.

## Sådan kendes agenterne fra hinanden

- **Slack:** rapporten starter med agentens navn og emoji på første linje,
  fx `🟠 *Claude-agenten: nyt indlæg på mindforward.dk, 23. december 2026*`.
- **Loggen:** kolonnen "spor" i `blog-log.md` er `claude` eller `chatgpt`,
  og søgeordet står med nummeret fra køen (fx "C1 claude cowork").
- **Commit:** `blog: <titel>` som de andre agenter, så oversigter, der læser
  commits, bliver ved med at virke.

## Rapporten

Én besked i `#googleanalytics` (kanal-ID `C0CKJR2MG85`), ingen @-mentions:
agentens navn, titel, URL, om indlægget er live, søgeord med nummer fra
køen, uddrag, kilder du har åbnet (med link), det du ikke kunne bekræfte,
om der er billeder med, og hvor mange emner der er tilbage i køen.
