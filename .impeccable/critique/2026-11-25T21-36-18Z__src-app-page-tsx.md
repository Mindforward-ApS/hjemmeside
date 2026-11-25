---
target: forsiden /
total_score: 25
max_score: 32
na_heuristics: 7,10
p0_count: 1
p1_count: 3
target_identity: "file:/Users/marconielsen/Downloads/mindforward-brain/hjemmeside/src/app/page.tsx"
target_fingerprint: "sha256:77b5ecbc7893432ec4aca2219049d4940eb8d1fbb5b6c04ae996b14748d5bb62"
target_path: /Users/marconielsen/Downloads/mindforward-brain/hjemmeside/src/app/page.tsx
timestamp: 2026-11-25T21-36-18Z
slug: src-app-page-tsx
---
# Critique: forsiden (src/app/page.tsx), 2026-11-25
Method: dual-agent (A: design review · B: detector + browser)

## Heuristics (25/32, 7 og 10 n/a)
1 Status 3 · 2 Real world 3 · 3 Control 3 · 4 Consistency 2 · 5 Error prevention 3 · 6 Recognition 3 · 7 n/a · 8 Minimalist 2 · 9 Recovery 3 · 10 n/a

## Priority issues
- [P0] AI-avatar video-udtalelser i heroen som "bevis" (navne, titler, ros; 12 px disclaimer; stavefejl) modsiger "Bliv en af de første". Fix: ægte skærmoptagelse af lektion/øvemiljø eller Marco-video i samme felt. (harden, shape)
- [P1] Tre overlappende tilbud (50 % første år, pilot, 20 % fra 10 brugere); 7 dages prøve kun i sidebar. Fix: ét lanceringstilbud vist på priskortene, prøve-linje under hver knap. (clarify)
- [P1] Lav kontrast: hvid tekst på orange knapper 2,4–3,4:1 (8 steder), "Med i alle pakker"-label 1,6:1, rabat-badge 3,1:1, "Hostet i EU" 10 px. (polish/audit)
- [P1] ~16 forskellige knaptekster for 3 handlinger; 6 knapper i Funktioner. Fix: 3 faste knaptekster, én knap under gitteret. (distill)
- [P2] Gentagelser ("10 min" 5x, "Data i EU" 4x) og samme sektion-skabelon overalt; 10.456 px desktop / 19.005 px mobil. (distill, layout)
- [P2] Død chrome: App Store/Google Play uden app, betalingskarrusel klippet, "Cookies" bag chat-boblen, små touch-mål i footer. (polish, harden)

## Detector
CLI (TSX): 0. URL/browser: 26 (desktop) / 27 (mobil): low-contrast 15, nested-cards 5, gradient-text 1 (bevidst), cream-palette 1 (bevidst), marquee 1, tiny/undersized text 3. False positives: Løsningen 1,1:1, nested-cards på pris-glow/eu-frame, gradient-tekst.
