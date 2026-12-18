"use client";

import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { APP_H, APP_W, ChatGPTApp, type AppState } from "./chatgpt/App";

// A Remotion loop for the front page: Sofia guides a learner through "Prøv selv" in the recreated ChatGPT (the same screens
// as the lesson video ChatGPT 5-1). Rendered live in the browser by @remotion/player, so it stays sharp at any size.
// Cursor positions are the measured targets from the video project (app coordinates, 1536 × 864).

export const LOOP_FPS = 30;
export const LOOP_SECONDS = 15;
export const LOOP_W = APP_W;
export const LOOP_H = APP_H;

const SEARCH = "Google Calendar";
const clamp = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };
const within = (t: number, a: number, b: number) => t >= a && t < b;

type Step = { t: number; x: number; y: number; click?: boolean };
const PATH: Step[] = [
  { t: 0, x: 700, y: 520 },
  { t: 1.6, x: 150, y: 152 },
  { t: 1.9, x: 150, y: 152, click: true },
  { t: 3.4, x: 1200, y: 50 },
  { t: 3.6, x: 1200, y: 50, click: true },
  { t: 6.0, x: 560, y: 132 },
  { t: 6.3, x: 560, y: 132, click: true },
  { t: 8.4, x: 720, y: 640 },
  { t: 8.7, x: 720, y: 640, click: true },
  { t: 12.6, x: 1209, y: 99 },
  { t: 12.9, x: 1209, y: 99, click: true },
  { t: 14.4, x: 700, y: 520 },
];

/** Sofia's line for each moment (Mindforward's own layer on top of the app). */
const SOFIA: { from: number; to: number; text: string; tone: "task" | "ok" }[] = [
  { from: 0.2, to: 1.9, text: "Klik på Plugins i menuen til venstre.", tone: "task" },
  { from: 1.9, to: 3.6, text: "Godt. Søg nu efter Google Calendar.", tone: "ok" },
  { from: 3.6, to: 6.3, text: "Skriv Google Calendar i søgefeltet.", tone: "task" },
  { from: 6.3, to: 8.7, text: "Fint. Klik på appen for at se, hvad den kan.", tone: "ok" },
  { from: 8.7, to: 12.9, text: "Read er det, den må læse. Write er det, den kan ændre.", tone: "ok" },
  { from: 12.9, to: 15, text: "Præcis. Trin 4 af 11 klaret.", tone: "ok" },
];

function stateAt(t: number): AppState {
  const s: AppState = { sidebar: true, draft: "", messages: [], time: t };
  if (t >= 1.9) s.page = "plugins";
  if (within(t, 3.7, 6.3)) s.pluginSearch = SEARCH.slice(0, Math.round(interpolate(t, [3.8, 5.2], [0, SEARCH.length], clamp)));
  if (within(t, 5.4, 6.3)) s.mark = "resultGcal";
  if (t >= 6.3) s.pluginDetail = "gcal";
  if (within(t, 7.6, 8.7)) s.mark = "gcalApp";
  if (within(t, 8.7, 12.9)) s.appDialog = true;
  if (within(t, 9.6, 12.2)) s.mark = "readGroup";
  return s;
}

function Cursor({ t }: { t: number }) {
  const o = { ...clamp, easing: Easing.inOut(Easing.cubic) };
  let x = PATH[0].x;
  let y = PATH[0].y;
  for (let i = 1; i < PATH.length; i++) {
    const p = PATH[i];
    const start = Math.max(PATH[i - 1].t, p.t - 0.9);
    if (t >= start) {
      x = interpolate(t, [start, p.t], [PATH[i - 1].x, p.x], o);
      y = interpolate(t, [start, p.t], [PATH[i - 1].y, p.y], o);
    }
  }
  const click = PATH.find((p) => p.click && t >= p.t && t < p.t + 0.35);
  const ring = click ? interpolate(t - click.t, [0, 0.35], [0, 1]) : 0;
  return (
    <div style={{ position: "absolute", left: x, top: y, pointerEvents: "none", zIndex: 200 }}>
      {click && <div style={{ position: "absolute", left: -18, top: -18, width: 36, height: 36, borderRadius: 18, border: "2.5px solid rgba(232,102,74,.9)", transform: `scale(${0.4 + ring})`, opacity: 1 - ring }} />}
      <svg width={26} height={30} viewBox="0 0 22 26" style={{ position: "absolute", left: -2, top: -2, transformOrigin: "0 0", transform: `scale(${click ? 0.88 : 1})`, filter: "drop-shadow(0 1px 2px rgba(0,0,0,.45))" }}>
        <path d="M2 2 L2 21 L7.5 16 L11 24 L14.5 22.5 L11 14.8 L18.5 14.8 Z" fill="#fff" stroke="#111" strokeWidth="1.5" strokeLinejoin="round" />
      </svg>
    </div>
  );
}

function SofiaBubble({ t }: { t: number }) {
  const line = SOFIA.find((l) => t >= l.from && t < l.to);
  if (!line) return null;
  const k = interpolate(t - line.from, [0, 0.3], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  return (
    <div style={{ position: "absolute", left: 380, right: 380, bottom: 34, display: "flex", alignItems: "center", gap: 16, opacity: k, transform: `translateY(${(1 - k) * 10}px)`, zIndex: 190 }}>
      <div style={{ width: 64, height: 64, borderRadius: 32, overflow: "hidden", flex: "none", border: `3px solid ${line.tone === "ok" ? "#2f7d4f" : "#201613"}`, background: "#fff" }}>
        <img src="/img/forside-ny/sofia-avatar.webp" alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </div>
      <div style={{ flex: 1, background: "#201613", color: "#fff", borderRadius: 10, padding: "16px 22px", fontSize: 22, lineHeight: 1.35, fontFamily: "var(--font-geist), system-ui, sans-serif", boxShadow: "0 14px 34px -12px rgba(32,22,19,.55)" }}>
        <span style={{ fontWeight: 700, marginRight: 8, color: "#fb970a" }}>Sofia</span>{line.text}
      </div>
    </div>
  );
}

export function ProevSelvLoop() {
  const frame = useCurrentFrame();
  const t = frame / LOOP_FPS;
  const fade = interpolate(t, [LOOP_SECONDS - 0.4, LOOP_SECONDS], [1, 0.0], clamp);
  return (
    <AbsoluteFill style={{ background: "#fcfcfc" }}>
      <div style={{ position: "absolute", inset: 0, opacity: fade }}>
        <ChatGPTApp s={stateAt(t)} />
        <Cursor t={t} />
        <SofiaBubble t={t} />
      </div>
    </AbsoluteFill>
  );
}
