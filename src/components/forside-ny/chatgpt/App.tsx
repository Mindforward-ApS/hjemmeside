import type { CSSProperties, ReactNode } from "react";
import { Img, staticFile } from "remotion";
import {
  Archive, ArrowLeft, ArrowRight, ArrowUp, AtSign, AudioLines, Bell, Brain, CalendarCheck, ChevronDown, ChevronRight, CircleUser, Copy,
  CornerDownRight, Ellipsis, Folder, Globe, Glasses, Image, Images, Keyboard, LibraryBig, LifeBuoy, Lightbulb, Lock, LogOut, Map,
  Maximize2, MessageCircle, Mic, MicOff, Paperclip, PanelLeft, PenLine, Pencil, Pin, Plus, Search, Settings, Share, Shield,
  SlidersHorizontal, Sparkles, Square, SquarePen, Sun, Telescope, ThumbsDown, ThumbsUp, Trash2, Upload, Volume2, X, Check,
} from "lucide-react";
import { FONT, G } from "./theme";

// A recreated ChatGPT web app (chatgpt.com, light theme, Danish UI as checked in the real app on 12 Dec 2026), drawn at
// 1536×864 and scaled up by the lesson. Everything shown is the fictional Kim Lund at Nordlys Logistik; no real data.
// Measured from the real app: sidebar 340 px, rows 36 px, composer 640×52 white pill, blue voice button #2c67c5,
// user bubble #e8f3fe, writing answers in a "Skrivning" card with follow-up suggestions, settings as a full page.
// Not seen in the real app (no microphone permission): dictation while listening, and voice mode after it connects.
// Those two are kept minimal (see Tools).

export type Msg = {
  from: "user" | "gpt";
  text: string;
  /** Characters shown so far (streaming). */
  shown?: number;
  /** Show the answer in a "Skrivning" card (ChatGPT does this for drafts of messages). */
  card?: boolean;
  /** An older card that has been folded away (grey, cut off) after a new answer. */
  faded?: boolean;
  /** Follow-up suggestions under the card. */
  suggestions?: string[];
  /** A plugin mentioned with "@" at the start of a user message (shown as blue name with logo). */
  chip?: string;
};

export interface AppState {
  /** The sidebar is open (it is open by default on desktop). */
  sidebar: boolean;
  /** Text in the input field. */
  draft: string;
  messages: Msg[];
  /** Seconds, for small animations. */
  time: number;
  /** Id of the element to mark (Mindforward's highlight ring). */
  mark?: string;
  /** The "+" menu under (start page) or above (chat) the input. */
  plusMenu?: boolean;
  /** The "Mere" menu next to the sidebar. */
  moreMenu?: boolean;
  /** "Tænk" switched on (light blue pill). */
  think?: boolean;
  /** An answer is being written: the round button shows a stop square. */
  sending?: boolean;
  /** Title of the open chat (header) and of the newest chat in the sidebar. */
  title?: string;
  sideTitle?: string;
  /** The current chat is hovered in the sidebar (pin + "…" shown). */
  hoverChat?: boolean;
  /** "Chat-handlinger" menu open on the current chat; `chatMenuHover` = highlighted row id. */
  chatMenu?: boolean;
  chatMenuHover?: "fastgoer" | "omdoeb";
  /** Renaming the current chat inline in the sidebar: the text typed so far. */
  renaming?: string;
  /** The current chat is pinned (shown under "Fastgjorte"). */
  pinned?: boolean;
  /** The search dialog ("Søg..."), with the text typed. */
  search?: string;
  /** Dictation running (not verified in the real app, kept minimal). */
  dictating?: boolean;
  /** Voice mode in the chat. */
  voice?: "connecting" | "listening";
  /** 0–1: microphone level (dictation waveform). */
  level?: number;
  /** The account menu (click on the name bottom-left). */
  accountMenu?: boolean;
  accountHover?: "indstillinger";
  /** A full page instead of the chat. */
  page?: "plugins";
  /** Settings page (full page, /settings/…) and its section. */
  settings?: "tilpasning" | "datastyring" | "plugins" | "gcal" | "tilladelser";
  /** "Gør modellen bedre for alle" toggle on Datastyring. */
  trainingOn?: boolean;
  /** The "Opret projekt" dialog and the name typed. */
  newProject?: string;
  /** Plugins catalog: text in "Søg efter plugins" (results show once it is typed). */
  pluginSearch?: string;
  /** Plugins catalog: the Google Calendar plugin page, its app dialog (Write/Read tools) and the pressed install button. */
  pluginDetail?: "gcal";
  appDialog?: boolean;
  installPressed?: boolean;
  /** Settings → Plugins → app → Tilladelser: the chosen level (default "lav" = Tillad værktøjer med lav risiko). */
  permission?: "spoerg" | "laes" | "lav" | "alle";
  /** The "@" plugin list under the input is open. */
  mention?: boolean;
  /** A plugin chosen with "@", shown in the input before the text. */
  draftChip?: string;
}

const W = 1536;
const H = 864;
const SIDE = 340;
const COL = 640;

export function Mark({ id, state, children, style, r = 12 }: { id: string; state: AppState; children: ReactNode; style?: CSSProperties; r?: number }) {
  const on = state.mark === id;
  return (
    <div data-target={id} style={{ position: "relative", ...style }}>
      {children}
      {on && <div style={{ position: "absolute", inset: -5, borderRadius: r, border: `3px solid ${G.mark}`, boxShadow: `0 0 0 6px ${G.markGlow}`, pointerEvents: "none", zIndex: 30 }} />}
    </div>
  );
}

/** The "Mere" icon: four small circles. */
function Dots4({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth={1.5}>
      <circle cx="5" cy="5" r="2.6" /><circle cx="13" cy="5" r="2.6" /><circle cx="5" cy="13" r="2.6" /><circle cx="13" cy="13" r="2.6" />
    </svg>
  );
}

const NAV = [
  { id: "ny", t: "Ny chat", icon: <SquarePen size={18} strokeWidth={1.7} /> },
  { id: "bibliotek", t: "Bibliotek", icon: <LibraryBig size={18} strokeWidth={1.7} /> },
  { id: "plugins", t: "Plugins", icon: <AtSign size={18} strokeWidth={1.7} /> },
  { id: "mere", t: "Mere", icon: <Dots4 /> },
];
/** Kim's fictional old chats (newest first). */
export const RECENT = ["Tilbud til Fjordhuset", "Ny kollega: introduktion", "Opsummering af kundemøde", "Pakkeliste til messe", "Mail om nye åbningstider", "Ruteplan for fredag", "Ferieplan for lageret"];
const PINNED_OLD = "Ugeplan for lageret";

function Row({ children, sel, style, id, s }: { children: ReactNode; sel?: boolean; style?: CSSProperties; id?: string; s: AppState }) {
  const row = <div style={{ display: "flex", alignItems: "center", gap: 10, height: 36, padding: "0 10px", margin: "0 6px", borderRadius: 10, background: sel ? G.hover : "transparent", color: G.text2, fontSize: 14, whiteSpace: "nowrap", overflow: "hidden", ...style }}>{children}</div>;
  return id ? <Mark id={id} state={s}>{row}</Mark> : row;
}

function Sidebar({ s }: { s: AppState }) {
  const chat = s.messages.length > 0;
  const current = s.sideTitle ?? s.title ?? "Ny chat";
  const currentRow = (
    <Mark id="aktuelChat" state={s} r={12}>
      <div style={{ display: "flex", alignItems: "center", height: 36, padding: "0 10px", margin: "0 6px", borderRadius: 10, background: G.hover, color: G.text, fontSize: 14, gap: 6 }}>
        {s.renaming !== undefined ? (
          <div data-target="omdoebFelt" style={{ flex: 1, height: 28, display: "flex", alignItems: "center", padding: "0 6px", marginLeft: -6, borderRadius: 7, background: "#fff", boxShadow: `inset 0 0 0 1.5px ${G.blue}` }}>
            {s.renaming}<span style={{ width: 1.5, height: 17, background: G.text, marginLeft: 1, opacity: Math.floor(s.time * 2) % 2 ? 0 : 1 }} />
          </div>
        ) : <span style={{ flex: 1, overflow: "hidden", whiteSpace: "nowrap" }}>{current}</span>}
        {(s.hoverChat || s.chatMenu) && s.renaming === undefined && <>
          <span data-target="fastgoerIkon" style={{ display: "grid", color: G.icon }}><Pin size={15} strokeWidth={1.7} /></span>
          <span data-target="chatHandlinger" style={{ display: "grid", color: G.icon }}><Ellipsis size={17} /></span>
        </>}
      </div>
    </Mark>
  );
  return (
    <div style={{ width: SIDE, height: "100%", background: G.bg, borderRight: `0.5px solid ${G.line}`, display: "flex", flexDirection: "column", flexShrink: 0, position: "relative", boxSizing: "border-box" }}>
      <div style={{ height: 52, display: "flex", alignItems: "center", padding: "0 16px", gap: 18, color: G.icon }}>
        <span style={{ flex: 1, fontSize: 18, fontWeight: 600, color: G.text, letterSpacing: "-0.01em" }}>ChatGPT</span>
        <Mark id="soeg" state={s} r={10}><span style={{ display: "grid", width: 22, height: 22, placeItems: "center" }}><Search size={18} strokeWidth={1.7} /></span></Mark>
        <span data-target="toggle" style={{ display: "grid" }}><PanelLeft size={18} strokeWidth={1.6} /></span>
      </div>
      <div style={{ marginTop: 7 }}>
        {NAV.map((n) => (
          <Row key={n.id} id={n.id} s={s} sel={(n.id === "ny" && !chat && !s.page) || (n.id === "plugins" && s.page === "plugins") || (n.id === "mere" && !!s.moreMenu)} style={{ color: n.id === "ny" ? G.text : G.text2 }}>
            <span style={{ display: "grid", color: G.text }}>{n.icon}</span>{n.t}
          </Row>
        ))}
      </div>
      <Mark id="fastgjorte" state={s} style={{ marginTop: 22 }}>
        <div>
          <div style={{ padding: "0 16px", height: 30, display: "flex", alignItems: "center", fontSize: 14, fontWeight: 500, color: G.muted }}>Fastgjorte</div>
          {s.pinned && chat && currentRow}
          <Row s={s}>{PINNED_OLD}</Row>
        </div>
      </Mark>
      <Mark id="seneste" state={s} style={{ marginTop: 22 }}>
        <div>
          <div style={{ padding: "0 16px", height: 30, display: "flex", alignItems: "center", fontSize: 14, fontWeight: 500, color: G.muted }}>Seneste</div>
          {!s.pinned && chat && currentRow}
          {RECENT.slice(0, chat && !s.pinned ? 6 : 7).map((r) => <Row key={r} s={s}>{r}</Row>)}
        </div>
      </Mark>
      <div style={{ padding: "6px 16px 0", height: 30, fontSize: 14, color: G.muted, display: "flex", alignItems: "center" }}>Vis mere</div>
      <div style={{ marginTop: 18, padding: "0 16px", height: 30, display: "flex", alignItems: "center", fontSize: 14, fontWeight: 500, color: G.muted }}>Projekter</div>
      <div style={{ padding: "0 16px", height: 30, fontSize: 14, color: "#b4b4b4", display: "flex", alignItems: "center" }}>Ingen projekter</div>
      <Mark id="konto" state={s} style={{ position: "absolute", left: 0, right: 0, bottom: 0 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, height: 56, padding: "0 16px", borderTop: `0.5px solid ${G.line}`, background: s.accountMenu ? G.hover : G.bg }}>
          <div style={{ width: 24, height: 24, borderRadius: 12, background: "#3f8f6b", color: "#fff", fontSize: 10, fontWeight: 600, display: "grid", placeItems: "center" }}>KL</div>
          <div style={{ lineHeight: 1.25 }}><div style={{ fontSize: 14, color: G.text }}>Kim Lund</div><div style={{ fontSize: 12.5, color: G.muted }}>Free</div></div>
        </div>
      </Mark>
      {s.moreMenu && <MoreMenu />}
      {s.chatMenu && <ChatMenu s={s} />}
      {s.accountMenu && <AccountMenu s={s} />}
    </div>
  );
}

const pop = (extra: CSSProperties): CSSProperties => ({ position: "absolute", background: "#fff", borderRadius: 16, boxShadow: G.menuShadow, padding: 6, zIndex: 25, color: G.text, ...extra });

function MenuRow({ icon, t, k, hl, id, red }: { icon: ReactNode; t: string; k?: ReactNode; hl?: boolean; id?: string; red?: boolean }) {
  return (
    <div data-target={id} style={{ display: "flex", alignItems: "center", gap: 10, height: 36, padding: "0 10px", borderRadius: 10, background: hl ? G.hover : "transparent", fontSize: 14, color: red ? G.danger : G.text }}>
      <span style={{ display: "grid" }}>{icon}</span><span style={{ flex: 1 }}>{t}</span>{k}
    </div>
  );
}

function MoreMenu() {
  return (
    <div style={pop({ left: 338, top: 158, width: 160 })}>
      <MenuRow icon={<Images size={17} strokeWidth={1.7} />} t="Billeder" />
      <MenuRow icon={<CalendarCheck size={17} strokeWidth={1.7} />} t="Planlagt" />
      <MenuRow icon={<Map size={17} strokeWidth={1.7} />} t="Kort" />
      <div style={{ height: 1, background: G.line, margin: "5px 0" }} />
      <MenuRow icon={<SlidersHorizontal size={17} strokeWidth={1.7} />} t="Tilpas sidepanel" />
    </div>
  );
}

/** "Chat-handlinger" on the current chat, as in the real app. */
function ChatMenu({ s }: { s: AppState }) {
  const key = (k: string) => <span style={{ fontSize: 12.5, color: G.muted }}>{k}</span>;
  const top = s.pinned ? 294 : 382;
  return (
    <div style={pop({ left: 306, top, width: 180 })}>
      <MenuRow id="fastgoer" hl={s.chatMenuHover === "fastgoer"} icon={<Pin size={17} strokeWidth={1.7} />} t={s.pinned ? "Frigør" : "Fastgør"} k={key("P")} />
      <MenuRow id="omdoeb" hl={s.chatMenuHover === "omdoeb"} icon={<Pencil size={17} strokeWidth={1.7} />} t="Omdøb" k={key("R")} />
      <MenuRow icon={<Upload size={17} strokeWidth={1.7} />} t="Del" />
      <MenuRow icon={<Lock size={17} strokeWidth={1.7} />} t="Lås" />
      <MenuRow icon={<Folder size={17} strokeWidth={1.7} />} t="Flyt til projekt" k={<ChevronRight size={15} color={G.muted} />} />
      <MenuRow icon={<Archive size={17} strokeWidth={1.7} />} t="Arkivér" k={key("A")} />
      <MenuRow icon={<Trash2 size={17} strokeWidth={1.7} />} t="Slet" red />
    </div>
  );
}

function AccountMenu({ s }: { s: AppState }) {
  return (
    <div style={pop({ left: 7, bottom: 62, width: 312 })}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, height: 50, padding: "0 10px" }}>
        <div style={{ width: 22, height: 22, borderRadius: 11, background: "#3f8f6b", color: "#fff", fontSize: 9, fontWeight: 600, display: "grid", placeItems: "center" }}>KL</div>
        <div style={{ flex: 1, lineHeight: 1.25 }}><div style={{ fontSize: 14 }}>Kim Lund</div><div style={{ fontSize: 12.5, color: G.muted }}>Free</div></div>
        <ChevronRight size={15} color={G.muted} />
      </div>
      <div style={{ height: 1, background: G.line, margin: "4px 10px" }} />
      <MenuRow icon={<Sparkles size={17} strokeWidth={1.7} />} t="Opgrader abonnement" />
      <MenuRow icon={<CircleUser size={17} strokeWidth={1.7} />} t="Tilpasning" />
      <MenuRow icon={<CircleUser size={17} strokeWidth={1.7} />} t="Profil" />
      <MenuRow id="indstillinger" hl={s.accountHover === "indstillinger"} icon={<Settings size={17} strokeWidth={1.7} />} t="Indstillinger" />
      <div style={{ height: 1, background: G.line, margin: "4px 10px" }} />
      <MenuRow icon={<LifeBuoy size={17} strokeWidth={1.7} />} t="Hjælp" k={<ChevronRight size={15} color={G.muted} />} />
      <MenuRow icon={<LogOut size={17} strokeWidth={1.7} />} t="Log ud" />
    </div>
  );
}

/** The "+" menu: full width of the input, white, as in the real app. */
function PlusMenu({ s, up }: { s: AppState; up: boolean }) {
  const row = (icon: ReactNode, t: string, d: string, id?: string, k?: ReactNode) => (
    <Mark id={id ?? t} state={s} r={12}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, height: 36, padding: "0 10px", borderRadius: 10, fontSize: 14 }}>
        <span style={{ display: "grid", width: 20, placeItems: "center" }}>{icon}</span>
        <span style={{ color: G.text }}>{t}</span><span style={{ color: G.muted, flex: 1 }}>{d}</span>{k}
      </div>
    </Mark>
  );
  return (
    <div style={pop({ left: 0, right: 0, [up ? "bottom" : "top"]: 60, padding: "8px 8px" })}>
      {row(<Paperclip size={17} color={G.muted} />, "Tilføj fotos og filer", "Upload fra computeren", "tilfoejFiler", <span style={{ fontSize: 12, padding: "2px 7px", borderRadius: 6, background: "#ececec", color: G.text2 }}>⌘U</span>)}
      {row(<Copy size={17} color="#b4b4b4" />, "Tilføj fra bibliotek", "Gennemse og søg i dine filer")}
      {row(<Image size={17} color="#3a9be0" />, "Opret billede", "Visualisér et eller andet")}
      {row(<Globe size={17} color="#2fa7d8" />, "Internetsøgning", "Find nyheder og information i realtid")}
      {row(<Folder size={17} color={G.text} />, "Arbejd i et projekt", "Start en chat i et projekt")}
      {row(<Telescope size={17} color="#2c67c5" />, "Dybdegående research", "Få en detaljeret rapport")}
      {row(<PenLine size={17} color="#18a57b" />, "Tegn", "Tegn og vedhæft et billede")}
      {row(<Brain size={17} color={G.text} />, "Tænker", "Få mere detaljerede svar")}
      <div style={{ padding: "8px 10px 2px", fontSize: 13.5, color: G.muted }}>Skriv for at søge efter plugins</div>
    </div>
  );
}

const roundBtn = (bg: string, fg: string): CSSProperties => ({ width: 36, height: 36, borderRadius: 18, background: bg, color: fg, display: "grid", placeItems: "center", flexShrink: 0 });

/** Grey bars that move with the microphone level (dictation). */
function Wave({ s }: { s: AppState }) {
  const lv = s.level ?? 0.1;
  return (
    <div style={{ flex: 1, display: "flex", alignItems: "center", gap: 3, height: 24, overflow: "hidden" }}>
      {Array.from({ length: 60 }, (_, i) => {
        const h = 2 + lv * 18 * Math.abs(Math.sin(s.time * 9 + i * 0.7) * Math.cos(i * 0.31));
        return <span key={i} style={{ width: 2.5, height: h, borderRadius: 2, background: "#b4b4b4", flexShrink: 0 }} />;
      })}
    </div>
  );
}

/** The input: "+", the text, "Tænk", microphone and the round blue button (voice / send / stop). */
function Composer({ s, up }: { s: AppState; up: boolean }) {
  const voice = !!s.voice;
  let right: ReactNode;
  if (s.dictating) {
    right = <>
      <span data-target="dikterAnnuller" style={roundBtn("transparent", G.icon)}><X size={19} /></span>
      <span data-target="dikterOk" style={roundBtn(G.blue, "#fff")}><Check size={18} strokeWidth={2.4} /></span>
    </>;
  } else if (voice) {
    right = <>
      <span data-target="stemmeMik" style={roundBtn("#f0f0f0", G.text)}><Mic size={17} /></span>
      <span data-target="stemmeSlut" style={roundBtn(G.blue, "#fff")}><X size={18} /></span>
    </>;
  } else {
    right = <>
      <Mark id="taenk" state={s} r={20}>
        <span style={{ display: "flex", alignItems: "center", gap: 6, height: 36, padding: "0 12px", borderRadius: 18, background: s.think ? G.thinkOn : "transparent", color: s.think ? G.blue : G.muted, fontSize: 16 }}><Brain size={17} strokeWidth={1.7} />Tænk</span>
      </Mark>
      <Mark id="mikrofon" state={s} r={20}><span data-target="mic" style={roundBtn("transparent", G.text)}><Mic size={18} strokeWidth={1.8} /></span></Mark>
      <Mark id="stemme" state={s} r={22}>
        <span data-target={s.draft || s.draftChip ? "send" : s.sending ? "stop" : "voice"} style={roundBtn(G.blue, "#fff")}>
          {s.sending ? <Square size={12} fill="#fff" /> : s.draft || s.draftChip ? <ArrowUp size={19} strokeWidth={2.3} /> : <AudioLines size={18} strokeWidth={2} />}
        </span>
      </Mark>
    </>;
  }
  return (
    <div style={{ width: COL, position: "relative" }}>
      <Mark id="skrivefelt" state={s} r={30}>
        <div style={{ display: "flex", alignItems: "center", gap: 4, minHeight: 52, padding: "8px 8px", background: G.input, borderRadius: 26, boxShadow: G.inputShadow, boxSizing: "border-box" }}>
          <Mark id="plus" state={s} r={22}>
            <span style={{ ...roundBtn(s.plusMenu ? G.hover : "transparent", G.text) }}><Plus size={20} strokeWidth={1.8} /></span>
          </Mark>
          {s.dictating ? <Wave s={s} /> : (
            <div style={{ flex: 1, fontSize: 16, lineHeight: "24px", color: s.draft || s.draftChip ? G.text : G.muted, padding: "0 4px", minWidth: 0 }}>
              {s.draftChip && <span data-target="draftChip"><GcalChip name={s.draftChip} />{" "}</span>}
              {s.draft || (s.draftChip ? "" : voice ? "Skriv" : "Spørg ChatGPT")}
            </div>
          )}
          {right}
        </div>
      </Mark>
      {s.plusMenu && <PlusMenu s={s} up={up} />}
      {s.mention && <MentionMenu s={s} up={up} />}
    </div>
  );
}

function Actions() {
  return (
    <div style={{ display: "flex", gap: 14, marginTop: 10, color: G.icon, paddingLeft: 2 }}>
      <Copy size={16} /><ThumbsUp size={16} /><ThumbsDown size={16} /><Volume2 size={16} /><Upload size={16} /><Ellipsis size={16} />
    </div>
  );
}

function Message({ m, last }: { m: Msg; last: boolean }) {
  const text = m.shown === undefined ? m.text : m.text.slice(0, m.shown);
  if (m.from === "user") {
    return (
      <div style={{ display: "flex", justifyContent: "flex-end" }}>
        <div style={{ maxWidth: 448, background: G.userBubble, color: G.userText, borderRadius: 22, padding: "10px 16px", fontSize: 16, lineHeight: "26px" }}>{m.chip && <><GcalChip name={m.chip} />{" "}</>}{text}</div>
      </div>
    );
  }
  const done = m.shown === undefined || m.shown >= m.text.length;
  if (!m.card) {
    return <div><div style={{ fontSize: 16, lineHeight: "26px", color: G.text, whiteSpace: "pre-wrap" }}>{text}</div>{last && done && <Actions />}</div>;
  }
  return (
    <div>
      <div style={{ position: "relative", background: "#fdfdfd", border: "1px solid rgba(0,0,0,.08)", borderRadius: 22, padding: "16px 20px 18px", zIndex: 1, maxHeight: m.faded ? 150 : undefined, overflow: "hidden" }}>
        <div style={{ display: "flex", alignItems: "center", fontSize: 14, color: G.muted }}>
          <span style={{ flex: 1 }}>Skrivning</span>
          {!m.faded && <span style={{ display: "flex", gap: 22, color: G.text }}><Copy size={17} strokeWidth={1.7} /><Maximize2 size={17} strokeWidth={1.7} /></span>}
        </div>
        <div style={{ marginTop: 12, fontSize: 16, lineHeight: "26px", color: m.faded ? "#a8a8a8" : G.text, whiteSpace: "pre-wrap" }}>{text}</div>
        {m.faded && <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 60, background: "linear-gradient(rgba(253,253,253,0), #fdfdfd)" }} />}
      </div>
      {done && !m.faded && m.suggestions && (
        <div style={{ margin: "-22px 12px 0", padding: "30px 14px 10px", background: G.hover, borderRadius: "0 0 24px 24px", display: "flex", gap: 18, fontSize: 16, color: G.icon }}>
          {m.suggestions.map((t) => <span key={t} style={{ display: "flex", alignItems: "center", gap: 6 }}><CornerDownRight size={16} />{t}</span>)}
        </div>
      )}
      {(done || m.faded) && <Actions />}
    </div>
  );
}

function SearchDialog({ s }: { s: AppState }) {
  const q = s.search ?? "";
  const all = [s.sideTitle ?? s.title ?? "", ...RECENT].filter(Boolean);
  const hits = q ? all.filter((t) => t.toLowerCase().includes(q.toLowerCase())) : all.slice(0, 5);
  const item = (t: string) => <div key={t} style={{ display: "flex", alignItems: "center", gap: 18, height: 48, padding: "0 24px", fontSize: 14.5 }}><MessageCircle size={17} strokeWidth={1.7} />{t}</div>;
  return (
    <div style={{ position: "absolute", inset: 0, zIndex: 26 }}>
      <Mark id="soegDialog" state={s} style={{ position: "absolute", left: 300, top: 135, width: 720 }} r={20}>
        <div style={{ background: "#fff", borderRadius: 18, boxShadow: G.menuShadow, color: G.text, paddingBottom: 14 }}>
          <div style={{ display: "flex", alignItems: "center", height: 64, padding: "0 24px", fontSize: 16, color: q ? G.text : G.muted }}>
            <span style={{ flex: 1 }}>{q || "Søg..."}</span><X size={18} color={G.text} />
          </div>
          {q ? (
            <><div style={{ padding: "8px 24px 6px", fontSize: 14, color: G.icon }}>Chats</div>{hits.map(item)}</>
          ) : (
            <><div style={{ padding: "8px 24px 6px", fontSize: 14, color: G.icon }}>Seneste chats</div>{hits.map(item)}</>
          )}
        </div>
      </Mark>
    </div>
  );
}

function NewProjectDialog({ name }: { name: string }) {
  return (
    <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,.12)", zIndex: 27, display: "grid", placeItems: "center" }}>
      <div style={{ width: 512, background: "#fff", borderRadius: 18, boxShadow: G.menuShadow, padding: "18px 16px 16px", color: G.text }}>
        <div style={{ display: "flex", alignItems: "center", fontSize: 18 }}><span style={{ flex: 1 }}>Opret projekt</span><X size={17} /></div>
        <div style={{ fontSize: 14, marginTop: 22 }}>Projektnavn</div>
        <div data-target="projektNavn" style={{ marginTop: 10, height: 40, borderRadius: 10, border: `1.5px solid ${G.blue}`, display: "flex", alignItems: "center", overflow: "hidden" }}>
          <span style={{ width: 40, height: "100%", display: "grid", placeItems: "center", borderRight: `1px solid ${G.line}` }}><Folder size={16} /></span>
          <span style={{ padding: "0 10px", fontSize: 14.5, color: name ? G.text : G.muted }}>{name || "Københavnstur"}</span>
        </div>
        <div style={{ display: "flex", gap: 12, marginTop: 16, padding: "12px 14px", borderRadius: 10, background: "#f3f3f3", fontSize: 13, color: G.icon, lineHeight: 1.45 }}>
          <Lightbulb size={18} style={{ flexShrink: 0 }} />Projekter samler chats, filer og brugerdefinerede instruktioner på ét sted. Brug dem til løbende arbejde eller bare til at holde orden.
        </div>
        <div style={{ display: "flex", alignItems: "center", marginTop: 16 }}>
          <span style={{ flex: 1, fontSize: 14.5, display: "flex", alignItems: "center", gap: 6, paddingLeft: 12 }}>Standardhukommelse <ChevronDown size={14} /></span>
          <span data-target="opretProjekt" style={{ padding: "9px 14px", borderRadius: 20, background: name ? G.text : "#9b9b9b", color: "#fff", fontSize: 14.5 }}>Opret projekt</span>
        </div>
      </div>
    </div>
  );
}

/** chatgpt.com/plugins as seen on 12 Dec 2026 (logos we have locally; others are plain letter tiles). */
const PLUGINS: [string, string, string?][] = [
  ["Gmail", "Read and manage Gmail", "gmail.png"], ["GitHub", "Triage PRs, issues, CI, and publish flows"],
  ["Canva", "Create, review, edit designs", "canva.png"], ["HeyGen Computer", "Create videos, voice & avatars"],
  ["Shopify", "Create and manage your store"], ["Notion", "Create docs, tasks, databases", "notion.svg"],
];
const NEW_PLUGINS: [string, string][] = [["Shop", "Shop millions of stores"], ["Booking.com", "Find all best stays and more."], ["iCloud Mail", "Read and manage iCloud email"], ["iCloud Calendar", "Read and manage iCloud events"]];

function PluginsPage({ s }: { s: AppState }) {
  const tile = (t: string, logo?: string) => (
    <span style={{ width: 36, height: 36, borderRadius: 10, border: `1px solid ${G.line}`, display: "grid", placeItems: "center", background: "#fff", flexShrink: 0 }}>
      {logo ? <Img src={staticFile(`logos/${logo}`)} style={{ width: 22, height: 22, objectFit: "contain" }} /> : <span style={{ fontSize: 15, fontWeight: 600 }}>{t[0]}</span>}
    </span>
  );
  const grid = (list: [string, string, string?][]) => (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", columnGap: 48, marginTop: 14 }}>
      {list.map(([t, d, logo]) => (
        <div key={t} style={{ display: "flex", alignItems: "center", gap: 12, height: 73 }}>
          {tile(t, logo)}
          <div style={{ flex: 1 }}><div style={{ fontSize: 16 }}>{t}</div><div style={{ fontSize: 14, color: G.icon, marginTop: 3 }}>{d}</div></div>
          <Plus size={20} strokeWidth={1.6} />
        </div>
      ))}
    </div>
  );
  return (
    <div style={{ flex: 1, padding: "28px 36px 0", color: G.text, overflow: "hidden" }}>
      <div style={{ maxWidth: 1000, margin: "0 auto" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <span style={{ flex: 1, fontSize: 24, fontWeight: 500 }}>Plugins</span>
          <Mark id="pluginSoeg" state={s} r={22}>
            <span data-target="pluginSoegFelt" style={{ width: 240, height: 36, borderRadius: 18, border: s.pluginSearch !== undefined ? `1.5px solid ${G.text}` : `1px solid ${G.line}`, boxSizing: "border-box", display: "flex", alignItems: "center", gap: 8, padding: "0 12px", color: s.pluginSearch ? G.text : G.muted, fontSize: 14.5, background: "#fff" }}><Search size={16} color={G.text} /><span style={{ flex: 1 }}>{s.pluginSearch || "Søg efter plugins"}</span>{s.pluginSearch ? <X size={14} color={G.muted} /> : null}</span>
          </Mark>
          <span style={{ height: 36, padding: "0 12px", borderRadius: 18, background: G.text, color: "#fff", display: "flex", alignItems: "center", gap: 6, fontSize: 14.5 }}>Tilføj <ChevronDown size={15} /></span>
        </div>
        {s.pluginSearch && s.pluginSearch.length >= 6 ? <SearchResults s={s} /> : <>
        <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 20, fontSize: 14.5 }}>
          <Mark id="pluginFaner" state={s} r={20}>
            <div style={{ display: "flex", gap: 6 }}>
              <span style={{ padding: "8px 16px", borderRadius: 18, background: G.hover }}>Plugins</span>
              <span style={{ padding: "8px 16px" }}>Skills</span>
            </div>
          </Mark>
          <span style={{ flex: 1 }} />
          <span style={{ color: G.muted }}>Administrer ↗</span>
        </div>
        <div style={{ fontSize: 18, marginTop: 30, display: "flex", alignItems: "center", gap: 6 }}>Populære <ChevronRight size={16} color={G.muted} /></div>
        {grid(PLUGINS)}
        <div style={{ fontSize: 18, marginTop: 30, display: "flex", alignItems: "center", gap: 6 }}>Nyt og interessant <ChevronRight size={16} color={G.muted} /></div>
        {grid(NEW_PLUGINS)}
        </>}
      </div>
    </div>
  );
}

function Toggle({ on, id }: { on: boolean; id?: string }) {
  return (
    <span data-target={id} style={{ width: 32, height: 20, borderRadius: 10, background: on ? "#0d84ff" : "#d9d9d9", position: "relative", display: "inline-block", flexShrink: 0 }}>
      <span style={{ position: "absolute", top: 2, left: on ? 14 : 2, width: 16, height: 16, borderRadius: 8, background: "#fff", boxShadow: "0 1px 2px rgba(0,0,0,.2)" }} />
    </span>
  );
}

/** Settings as a full page (/settings/…), with the left menu as in the real app. */
function SettingsPage({ s }: { s: AppState }) {
  const sec = s.settings!;
  const nav: [string, [ReactNode, string, string?][]][] = [
    ["Konto", [[<Shield size={17} strokeWidth={1.7} />, "Sikkerhed og login"], [<CircleUser size={17} strokeWidth={1.7} />, "Konto"], [<CircleUser size={17} strokeWidth={1.7} />, "Forældrekontrol"]]],
    ["App", [[<Settings size={17} strokeWidth={1.7} />, "Generelt"], [<Sun size={17} strokeWidth={1.7} />, "Udseende"], [<Bell size={17} strokeWidth={1.7} />, "Notifikationer"], [<Mic size={17} strokeWidth={1.7} />, "Stemme"], [<CircleUser size={17} strokeWidth={1.7} />, "Tilpasning", "tilpasning"], [<Keyboard size={17} strokeWidth={1.7} />, "Tastatur"]]],
    ["Data og privatliv", [[<Archive size={17} strokeWidth={1.7} />, "Arkiverede chats"], [<Folder size={17} strokeWidth={1.7} />, "Lagerplads i ChatGPT"], [<Shield size={17} strokeWidth={1.7} />, "Datastyring", "datastyring"]]],
    ["Integrationer", [[<AtSign size={17} strokeWidth={1.7} />, "Plugins", "plugins"], [<Lock size={17} strokeWidth={1.7} />, "Adgangskoder"]]],
  ];
  const btn = (t: string, red = false) => <span style={{ padding: "7px 14px", borderRadius: 18, background: red ? "#fde2e1" : "#ececec", color: red ? G.danger : G.text, fontSize: 14.5 }}>{t}</span>;
  const row = (t: string, d: string, right: ReactNode, id?: string) => {
    const r = (
      <div style={{ display: "flex", alignItems: "center", gap: 20, minHeight: 72, borderTop: `1px solid ${G.line}`, padding: "8px 0", boxSizing: "border-box" }}>
        <div style={{ flex: 1 }}><div style={{ fontSize: 14.5, fontWeight: 500 }}>{t}</div><div style={{ fontSize: 14, color: G.icon, marginTop: 4, lineHeight: 1.4 }}>{d}</div></div>
        {right}
      </div>
    );
    return id ? <Mark key={t} id={id} state={s}>{r}</Mark> : <div key={t}>{r}</div>;
  };
  return (
    <div style={{ position: "absolute", inset: 0, background: G.bg, zIndex: 20, display: "flex", color: G.text }}>
      <div style={{ width: SIDE, borderRight: `0.5px solid ${G.line}`, padding: "0 6px", boxSizing: "border-box" }}>
        <div data-target="tilbage" style={{ display: "flex", alignItems: "center", gap: 10, height: 52, padding: "0 10px", fontSize: 14.5 }}><ArrowLeft size={18} strokeWidth={1.7} />Tilbage til app</div>
        <div style={{ height: 36, margin: "0 0 6px", borderRadius: 18, border: `1px solid ${G.line}`, display: "flex", alignItems: "center", gap: 8, padding: "0 12px", color: G.muted, fontSize: 14.5, background: "#fff" }}><Search size={17} color={G.text} />Søg</div>
        {nav.map(([h, items]) => (
          <div key={h}>
            <div style={{ padding: "16px 10px 6px", fontSize: 14, color: G.muted }}>{h}</div>
            {items.map(([icon, t, id]) => {
              const r = <div style={{ display: "flex", alignItems: "center", gap: 10, height: 36, padding: "0 10px", borderRadius: 10, background: id === sec || (id === "plugins" && (sec === "gcal" || sec === "tilladelser")) ? G.hover : "transparent", fontSize: 14 }}>{icon}{t}</div>;
              return id ? <Mark key={t} id={`nav-${id}`} state={s}>{r}</Mark> : <div key={t}>{r}</div>;
            })}
          </div>
        ))}
      </div>
      <div style={{ flex: 1, padding: "20px 36px 0", overflow: "hidden", position: "relative" }}>
        {sec === "plugins" || sec === "gcal" || sec === "tilladelser" ? <PluginSettings s={s} /> : sec === "datastyring" ? <>
          <div style={{ fontSize: 22 }}>Datastyring</div>
          <div style={{ fontSize: 15, color: G.icon, marginTop: 8, marginBottom: 28 }}>Administrer din chathistorik, og vælg, hvordan ChatGPT bruger dine data</div>
          {row("Delte links", "Gennemgå links, du har oprettet for at dele chats", btn("Administrer"))}
          {row("Gør modellen bedre for alle", "Bestem, om dine chats må bruges til at træne modeller", <Toggle on={s.trainingOn ?? true} id="traening" />, "traeningRow")}
          {row("Placering", "Når funktionen er slået til, hjælper din placering ChatGPT med at give mere relevante oplysninger, f.eks. lokale anbefalinger, nyheder og vejrudsigter.", btn("Slå til"))}
          {row("Arkiverede chats", "Gennemse eller gendan chats, du har arkiveret", <ChevronRight size={17} />)}
          {row("Arkivér alle chats", "Flyt dine chats til Arkiverede chats, så du kan gendanne dem senere", btn("Arkivér alle"))}
          {row("Slet alle chats", "Slet alle dine chats permanent", btn("Slet alle", true))}
          {row("Eksportér data", "Anmod om en kopi af din chathistorik og dine kontodata", btn("Eksportér"))}
        </> : <>
          <div style={{ fontSize: 22 }}>Tilpasning</div>
          <div style={{ fontSize: 15, color: G.icon, marginTop: 8, marginBottom: 28 }}>Vælg, hvad assistenten husker, og hvordan den svarer</div>
          <Mark id="hukommelse" state={s}>
            <div>
              <div style={{ fontSize: 16, fontWeight: 500, marginBottom: 4 }}>ChatGPT-hukommelse</div>
              <div style={{ fontSize: 14, color: G.icon, marginBottom: 14 }}>Konfigurer, hvordan ChatGPT håndterer hukommelse. <u>Få mere at vide</u></div>
              {row("Aktivér hukommelse", "Lad ChatGPT tilpasse din oplevelse ud fra dine chats, filer og forbundne apps. Hukommelsen kan indeholde følsomme oplysninger, som du deler.", <Toggle on />)}
              {row("Hukommelsesoversigt", "Vis en oversigt over, hvad ChatGPT har lært om dig.", btn("Administrer"))}
            </div>
          </Mark>
          <div style={{ fontSize: 16, fontWeight: 500, margin: "30px 0 14px" }}>Grundlæggende stil og tone</div>
          {row("Grundlæggende stil og tone", "Vælg den overordnede tone i svarene", <span style={{ fontSize: 14.5, display: "flex", alignItems: "center", gap: 4 }}>Standard <ChevronDown size={14} /></span>)}
          {row("Varme", "Vælg, hvor venlige svarene skal lyde", <span style={{ fontSize: 14.5, display: "flex", alignItems: "center", gap: 4 }}>Standard <ChevronDown size={14} /></span>)}
        </>}
      </div>
    </div>
  );
}

// ——— Plugins: catalog search, the Google Calendar plugin page, its app dialog, and Settings → Plugins (12 Dec 2026) ———

const GCAL_LOGO = "logos/gcal.svg";
const GCAL_BLUE = "#3b7be8";

/** "@Google Calendar" as it shows in the input and in the sent message: small logo + blue name. */
export function GcalChip({ name }: { name: string }) {
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 5, color: GCAL_BLUE, verticalAlign: "top" }}>
      <Img src={staticFile(GCAL_LOGO)} style={{ width: 15, height: 15, objectFit: "contain", marginTop: 0 }} />{name}
    </span>
  );
}

function Logo({ size, r }: { size: number; r: number }) {
  return (
    <span style={{ width: size, height: size, borderRadius: r, border: `1px solid ${G.line}`, display: "grid", placeItems: "center", background: "#fff", flexShrink: 0 }}>
      <Img src={staticFile(GCAL_LOGO)} style={{ width: size * 0.56, height: size * 0.56, objectFit: "contain" }} />
    </span>
  );
}

/** The "@" list under (start page) or above (chat) the input, filtered to Google Calendar. */
function MentionMenu({ s, up }: { s: AppState; up: boolean }) {
  return (
    <div style={pop({ left: 0, right: 0, [up ? "bottom" : "top"]: 60, padding: 8, borderRadius: 18 })}>
      <Mark id="mentionGcal" state={s} r={14}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, height: 36, padding: "0 10px", borderRadius: 10, background: G.hover, fontSize: 14.5 }}>
          <Img src={staticFile(GCAL_LOGO)} style={{ width: 18, height: 18, objectFit: "contain" }} />
          <span>Google Calendar</span><span style={{ color: G.muted }}>Manage Google Calendar events</span>
        </div>
      </Mark>
    </div>
  );
}

/** Search results in the catalog (first rows as seen for "Google Calendar"; other plugins as letter tiles). */
const RESULTS: [string, string][] = [
  ["Google Calendar", "OpenAI • Manage Google Calendar…"], ["Multi Calendar", "Lumman Ltd • All your calendars at once"],
  ["Octolane", "Octolane • The CRM that fills itself"], ["SYNCDATE", "DUMA DIGITAL SOLUTIONS S.R.L. •…"],
  ["Fezola", "Fezola • All your accounts in one place"], ["InviteKit Calendar Files", "Zovo • .ics files & calendar links"],
  ["TimeTackle", "TimeTackle • AI time tracking for…"], ["Supermetrics Marketing Agent", "Supermetrics • Analyze data, manage…"],
];
function SearchResults({ s }: { s: AppState }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", columnGap: 48, marginTop: 30 }}>
      {RESULTS.map(([t, d], i) => {
        const row = (
          <div style={{ display: "flex", alignItems: "center", gap: 12, height: 70 }}>
            {i === 0 ? <Logo size={36} r={10} /> : <span style={{ width: 36, height: 36, borderRadius: 10, border: `1px solid ${G.line}`, display: "grid", placeItems: "center", background: "#fff", fontSize: 15, fontWeight: 600 }}>{t[0]}</span>}
            <div style={{ flex: 1 }}><div style={{ fontSize: 16 }}>{t}</div><div style={{ fontSize: 14, color: G.icon, marginTop: 3 }}>{d}</div></div>
            <Plus size={20} strokeWidth={1.6} />
          </div>
        );
        return i === 0 ? <Mark key={t} id="resultGcal" state={s} r={14}>{row}</Mark> : <div key={t}>{row}</div>;
      })}
    </div>
  );
}

const EXAMPLES = [
  "Look at my schedule tomorrow and build a realistic day plan with focus blocks and the meetings I should prep for first",
  "Analyze my last 4 weeks of meetings and summarize how my time is split across product, sales, and ops; suggest 3 changes",
  "Brief me on my next meeting: details, attendees, agenda, recent context, key topics, goals, and questions to discuss",
];

/** chatgpt.com/plugins/… for Google Calendar: header with "Installér Plugin", example prompts, Apps, Information. */
function PluginDetail({ s }: { s: AppState }) {
  return (
    <div style={{ flex: 1, position: "relative", color: G.text, overflow: "hidden" }}>
      <div style={{ position: "absolute", left: 28, top: 16, fontSize: 14.5, display: "flex", alignItems: "center", gap: 10 }}>
        <span style={{ color: G.icon }}>Plugins</span><ChevronRight size={15} color={G.muted} />Google Calendar
      </div>
      <div style={{ width: 720, margin: "0 auto", paddingTop: 66 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <Logo size={58} r={15} />
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 20, fontWeight: 500 }}>Google Calendar</div>
            <div style={{ fontSize: 14, color: G.icon, marginTop: 4 }}>Af OpenAI • Manage Google Calendar events</div>
          </div>
          <Ellipsis size={18} style={{ marginRight: 14 }} />
          <Mark id="installer" state={s} r={22}>
            <span style={{ height: 36, padding: "0 14px", borderRadius: 18, background: s.installPressed ? "#3a3a3a" : G.text, color: "#fff", display: "flex", alignItems: "center", gap: 6, fontSize: 14.5 }}><Plus size={15} />Installér Plugin</span>
          </Mark>
        </div>
        <div style={{ marginTop: 22, height: 330, borderRadius: 16, background: "linear-gradient(135deg, #b8c7f4 0%, #d8d6f6 45%, #c9bff0 75%, #b9c3f2 100%)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 14 }}>
          {EXAMPLES.map((e) => (
            <div key={e} style={{ width: 480, background: "rgba(255,255,255,.88)", borderRadius: 14, padding: "10px 14px", display: "flex", alignItems: "center", gap: 10, fontSize: 15, lineHeight: "23px" }}>
              <span style={{ flex: 1 }}><GcalChip name="Google Calendar" /> {e}</span>
              <span style={{ width: 26, height: 26, borderRadius: 13, background: "#e4e4e4", display: "grid", placeItems: "center", flexShrink: 0 }}><ArrowRight size={15} /></span>
            </div>
          ))}
        </div>
        <div style={{ fontSize: 14.5, marginTop: 22, lineHeight: 1.6 }}>Use Google Calendar to summarize a day, check availability, list calendars, and create, update, or delete events directly from task prompts.</div>
        <div style={{ fontSize: 18, marginTop: 24, paddingBottom: 12, borderBottom: `1px solid ${G.line}` }}>Apps <span style={{ color: G.muted }}>1</span></div>
        <Mark id="gcalApp" state={s} r={14}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "14px 0" }}>
            <Logo size={36} r={10} />
            <div><div style={{ fontSize: 16 }}>Google Calendar</div><div style={{ fontSize: 14, color: G.icon, marginTop: 3 }}>Look up events and availability.</div></div>
          </div>
        </Mark>
        <div style={{ fontSize: 18, marginTop: 16, paddingBottom: 12, borderBottom: `1px solid ${G.line}` }}>Information</div>
        <div style={{ display: "grid", gridTemplateColumns: "130px 1fr", rowGap: 12, marginTop: 14, fontSize: 15 }}>
          <span style={{ color: G.muted }}>Muligheder</span><span>Interactive, Write</span>
          <span style={{ color: G.muted }}>Udvikler</span><span>OpenAI</span>
        </div>
      </div>
    </div>
  );
}

const WRITE_TOOLS: [string, string][] = [["create_event", "Creates an event on the given calendar."], ["delete_event", "Deletes an event on the given calendar."], ["respond_to_event", "Responds to an event on a calendar."], ["update_event", "Updates an event on the given calendar."]];
const READ_TOOLS: [string, string][] = [["list_events", "Returns events on the given calendar."], ["search_events", "Searches events on the user's primary calendar."], ["suggest_time", "Suggests time periods across one or more calendars."]];

/** The app dialog: the app's tools in two groups, "Write 4" and "Read 8" (as listed on chatgpt.com). */
function AppDialog({ s }: { s: AppState }) {
  const group = (id: string, t: string, n: number, rows: [string, string][]) => (
    <Mark id={id} state={s} r={10}>
      <div>
        <div style={{ display: "flex", alignItems: "center", height: 44, padding: "0 12px", fontSize: 16 }}>
          <span style={{ flex: 1 }}>{t} <span style={{ color: G.muted }}>{n}</span></span><ChevronDown size={16} color={G.icon} />
        </div>
        {rows.map(([a, b]) => (
          <div key={a} style={{ display: "flex", gap: 16, padding: "11px 12px", borderTop: `1px solid ${G.line}`, fontSize: 15 }}>
            <span style={{ width: 220, flexShrink: 0 }}>{a}</span><span style={{ color: G.text2 }}>{b}</span>
          </div>
        ))}
      </div>
    </Mark>
  );
  return (
    <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,.12)", zIndex: 27 }}>
      <div style={{ position: "absolute", left: SIDE + (W - SIDE) / 2 - 300, top: 70, width: 600, background: "#fff", borderRadius: 20, boxShadow: G.menuShadow, padding: 20, boxSizing: "border-box", color: G.text }}>
        <div style={{ display: "flex", alignItems: "flex-start" }}><span style={{ flex: 1 }}><Logo size={40} r={11} /></span><span data-target="lukDialog" style={{ display: "grid" }}><X size={18} /></span></div>
        <div style={{ fontSize: 20, fontWeight: 600, marginTop: 14 }}>Google Calendar <span style={{ fontWeight: 400, color: G.muted }}>App</span></div>
        <div style={{ marginTop: 18, border: `1px solid ${G.line}`, borderRadius: 12 }}>
          {group("writeGroup", "Write", 4, WRITE_TOOLS)}
          <div style={{ borderTop: `1px solid ${G.line}` }}>{group("readGroup", "Read", 8, READ_TOOLS)}</div>
        </div>
      </div>
    </div>
  );
}

const PERMS: { id: "spoerg" | "laes" | "lav" | "alle"; t: string; d: string; badge?: string }[] = [
  { id: "spoerg", t: "Spørg altid", d: "Spørg, før der læses eller foretages ændringer" },
  { id: "laes", t: "Tillad læseværktøjer", d: "Læs uden at spørge, men spørg, før der foretages ændringer" },
  { id: "lav", t: "Tillad værktøjer med lav risiko", d: "Godkend automatisk værktøjer med lav risiko, men følsomme værktøjer kan blive afvist", badge: "Standard" },
  { id: "alle", t: "Tillad alle værktøjer", d: "Brug værktøjer uden at spørge. Det indebærer en øget risiko", badge: "Forhøjet risiko" },
];
const PERM_SHORT = { spoerg: "Spørg altid", laes: "Tillad læseværktøjer", lav: "Tillad værktøjer med lav risiko", alle: "Tillad alle værktøjer" };

/** Settings → Plugins (installed plugins and the default permission), the app page and its "Tilladelser" page. */
function PluginSettings({ s }: { s: AppState }) {
  const sec = s.settings!;
  const perm = s.permission ?? "lav";
  const crumb = (parts: string[]) => (
    <div style={{ position: "absolute", left: 28, top: 16, fontSize: 14.5, display: "flex", alignItems: "center", gap: 10, color: G.icon }}>
      {parts.map((p, i) => <span key={p + i} style={{ display: "flex", alignItems: "center", gap: 10, color: i === parts.length - 1 ? G.text : G.icon }}>{i > 0 && <ChevronRight size={15} color={G.muted} />}{p}</span>)}
    </div>
  );
  const pill = (t: string) => <span style={{ padding: "8px 13px", borderRadius: 18, border: `1px solid ${G.line}`, background: "#f3f3f3", fontSize: 14.5, display: "flex", alignItems: "center", gap: 6 }}>{t}</span>;
  if (sec === "plugins") {
    return (
      <div style={{ width: 740, margin: "0 auto", paddingTop: 2 }}>
        <div style={{ display: "flex", alignItems: "center" }}><span style={{ flex: 1, fontSize: 22 }}>Plugins</span>{pill("Gennemse katalog")}</div>
        <div style={{ fontSize: 15, color: G.icon, marginTop: 6 }}>Administrer dine plugins, tilknyttede konti og tilladelser</div>
        <div style={{ marginTop: 36, height: 42, borderRadius: 21, border: `1px solid ${G.line}`, background: "#fff", display: "flex", alignItems: "center", gap: 10, padding: "0 14px", color: G.muted, fontSize: 15 }}><Search size={16} />Søg i installerede plugins</div>
        <div style={{ display: "flex", alignItems: "center", marginTop: 34 }}>
          <div style={{ flex: 1 }}><div style={{ fontSize: 14.5, fontWeight: 500 }}>Standardtilladelse</div><div style={{ fontSize: 14, color: G.icon, marginTop: 4 }}>Vælg, hvornår plugins som standard skal bede om din godkendelse</div></div>
          {pill("Tillad værktøjer med lav risiko ˅")}
        </div>
        <Mark id="gcalRow" state={s} r={14} style={{ marginTop: 34 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 0", borderBottom: `1px solid ${G.line}` }}>
            <Logo size={36} r={10} />
            <div style={{ flex: 1 }}><div style={{ fontSize: 15 }}>Google Calendar</div><div style={{ fontSize: 14, color: G.icon, marginTop: 3 }}>Manage Google Calendar events</div></div>
            <span style={{ fontSize: 14, color: G.icon, display: "flex", alignItems: "center", gap: 6 }}>{PERM_SHORT[perm]}<ChevronRight size={15} /></span>
          </div>
        </Mark>
      </div>
    );
  }
  if (sec === "gcal") {
    return (
      <div style={{ position: "absolute", inset: 0 }}>
        {crumb(["Pluginindstillinger", "Google Calendar", "Google Calendar"])}
        <div style={{ width: 740, margin: "0 auto", paddingTop: 66 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <Logo size={58} r={15} />
            <div><div style={{ fontSize: 20, fontWeight: 500 }}>Google Calendar</div><div style={{ fontSize: 13.5, color: G.icon, marginTop: 4 }}>Look up events and availability.</div></div>
          </div>
          <Mark id="tilladelserRow" state={s} r={12} style={{ marginTop: 22 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 14px", borderRadius: 8, background: "#f0f0f0" }}>
              <Shield size={18} strokeWidth={1.7} />
              <div style={{ flex: 1 }}><div style={{ fontSize: 14.5, fontWeight: 500 }}>Tilladelser</div><div style={{ fontSize: 14, color: G.icon, marginTop: 3 }}>Vælg, hvornår ChatGPT skal bede om tilladelse ved brug af dette plugin</div></div>
              <span style={{ fontSize: 13.5, color: G.icon, display: "flex", alignItems: "center", gap: 6 }}>{perm === "lav" ? "Tillad handlinger med lav risiko" : PERM_SHORT[perm]}<ChevronRight size={15} /></span>
            </div>
          </Mark>
          <div style={{ fontSize: 18, marginTop: 30, paddingBottom: 12, borderBottom: `1px solid ${G.line}` }}>Tilknyttede konti</div>
          <div style={{ display: "flex", alignItems: "center", gap: 12, height: 54, borderBottom: `1px solid ${G.line}`, fontSize: 15 }}>
            <div style={{ width: 26, height: 26, borderRadius: 13, background: "#3f8f6b", color: "#fff", fontSize: 10, fontWeight: 600, display: "grid", placeItems: "center" }}>KL</div>
            <span style={{ flex: 1 }}>kim.lund@nordlys-logistik.dk</span><Ellipsis size={16} color={G.icon} />
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 14, height: 54, fontSize: 15 }}><Plus size={17} color={G.icon} />Forbind en anden konto</div>
          <div style={{ fontSize: 18, marginTop: 22, paddingBottom: 12, borderBottom: `1px solid ${G.line}` }}>Om</div>
          {[["Forbundet den", "12. dec. 2026"], ["Kategori", "Produktivitet"], ["Udvikler", "OpenAI"]].map(([a, b]) => (
            <div key={a} style={{ display: "flex", height: 52, alignItems: "center", borderBottom: `1px solid ${G.line}`, fontSize: 15 }}><span style={{ width: 190, color: G.icon }}>{a}</span>{b}</div>
          ))}
        </div>
      </div>
    );
  }
  return (
    <div style={{ position: "absolute", inset: 0 }}>
      {crumb(["Pluginindstillinger", "Google Calendar", "Tilladelser"])}
      <div style={{ width: 740, margin: "0 auto", paddingTop: 70 }}>
        <div style={{ fontSize: 22 }}>Tilladelser</div>
        <div style={{ fontSize: 15.5, fontWeight: 500, marginTop: 30 }}>Tilladelser</div>
        <div style={{ fontSize: 14, color: G.icon, marginTop: 4, paddingBottom: 14, borderBottom: `1px solid ${G.line}` }}>Vælg, hvornår ChatGPT skal have din godkendelse til at bruge værktøjer</div>
        {PERMS.map((p) => (
          <Mark key={p.id} id={`perm-${p.id}`} state={s} r={12}>
            <div style={{ display: "flex", gap: 12, padding: "14px 0", borderBottom: `1px solid ${G.line}` }}>
              <span data-target={`radio-${p.id}`} style={{ width: 16, height: 16, borderRadius: 8, border: `1.5px solid ${perm === p.id ? G.text : "#8f8f8f"}`, display: "grid", placeItems: "center", marginTop: 2, flexShrink: 0 }}>
                {perm === p.id && <span style={{ width: 9, height: 9, borderRadius: 5, background: G.text }} />}
              </span>
              <div>
                <div style={{ fontSize: 15, fontWeight: 500, display: "flex", alignItems: "center", gap: 8 }}>{p.t}{p.badge && <span style={{ fontSize: 12, fontWeight: 400, padding: "2px 7px", borderRadius: 6, border: `1px solid ${G.line}`, color: G.text2 }}>{p.badge}</span>}</div>
                <div style={{ fontSize: 14, color: G.icon, marginTop: 4 }}>{p.d}</div>
              </div>
            </div>
          </Mark>
        ))}
        <div style={{ fontSize: 12.5, color: G.icon, textDecoration: "underline", marginTop: 14, marginLeft: 16 }}>Få mere at vide om tilladelser til plugins</div>
      </div>
    </div>
  );
}

export function ChatGPTApp({ s }: { s: AppState }) {
  const chat = s.messages.length > 0 || !!s.voice;
  const lastGpt = s.messages.map((m) => m.from).lastIndexOf("gpt");
  return (
    <div data-app style={{ width: W, height: H, background: G.bg, display: "flex", fontFamily: FONT, overflow: "hidden", position: "relative", WebkitFontSmoothing: "antialiased" }}>
      {s.sidebar ? <Sidebar s={s} /> : (
        <div style={{ position: "absolute", top: 14, left: 16, zIndex: 2, display: "flex", gap: 16, color: G.icon }}>
          <span data-target="toggle"><PanelLeft size={18} strokeWidth={1.6} /></span><SquarePen size={18} strokeWidth={1.7} />
        </div>
      )}
      {s.page === "plugins" ? (s.pluginDetail ? <PluginDetail s={s} /> : <PluginsPage s={s} />) : (
        <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", minWidth: 0, position: "relative" }}>
          {!chat ? (
            <>
              <div style={{ position: "absolute", top: 14, right: 16, color: G.icon }} data-target="midlertidig"><Glasses size={19} strokeWidth={1.6} /></div>
              <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", paddingBottom: 70 }}>
                <div style={{ fontSize: 24, color: G.text, marginBottom: 30, letterSpacing: "-0.01em" }}>Hvad har du på hjerte i dag?</div>
                <Composer s={s} up={false} />
              </div>
            </>
          ) : (
            <>
              <div style={{ height: 52, width: "100%", display: "flex", alignItems: "center", gap: 6, padding: "0 16px 0 28px", boxSizing: "border-box", color: G.text, fontSize: 16 }}>
                <Mark id="titel" state={s} r={10}><span style={{ display: "flex", alignItems: "center", gap: 6 }}>{s.title ?? "Ny chat"}<ChevronDown size={15} color={G.icon} /></span></Mark>
                <span style={{ flex: 1 }} />
                <Share size={18} strokeWidth={1.6} color={G.text} />
              </div>
              <Mark id="samtale" state={s} style={{ flex: 1, width: COL, minHeight: 0 }} r={20}>
                <div style={{ position: "absolute", inset: 0, overflow: "hidden", display: "flex", flexDirection: "column", gap: 28, justifyContent: s.messages.length <= 2 ? "flex-start" : "flex-end", padding: "30px 0 18px", boxSizing: "border-box" }}>
                  {s.messages.map((m, i) => <Message key={i} m={m} last={i === lastGpt} />)}
                  {s.voice === "connecting" && <div style={{ alignSelf: "center", width: 22, height: 22, borderRadius: 11, border: "2.5px solid #d9d9d9", borderTopColor: "#8f8f8f", transform: `rotate(${s.time * 360}deg)` }} />}
                </div>
              </Mark>
              <div style={{ padding: "2px 0 22px", display: "flex", flexDirection: "column", alignItems: "center" }}>
                <div style={{ fontSize: 12, color: G.muted, marginBottom: 16 }}>ChatGPT kan tage fejl. Tjek vigtig information.</div>
                <Composer s={s} up />
              </div>
            </>
          )}
        </div>
      )}
      {s.search !== undefined && <SearchDialog s={s} />}
      {s.appDialog && <AppDialog s={s} />}
      {s.newProject !== undefined && <NewProjectDialog name={s.newProject} />}
      {s.settings && <SettingsPage s={s} />}
    </div>
  );
}

export const APP_W = W;
export const APP_H = H;
