import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Headshot, Surface } from "./kit";
import type { SurfaceDef } from "./types";
import "./playcaller.css";

/*
  Playcaller, rebuilt from playcaller's own screens (src/app/(app) and
  src/components/cards.tsx, StatusCard.tsx, bits.tsx, AutoClock.tsx, Shell.tsx).

  Colours and type come from its src/app/globals.css: an ink-black field,
  chalk type, signal orange for the one call that matters, volt for points won.
  Big Shoulders at 800 in caps for titles and numerals, Instrument Sans for the
  rest. Cards take the radius the app gives them at each width (22 on a 320
  screen, 27 at 390), and everything nested is that radius less the padding.

  The colours below that are not shared tokens are the app's own:
    volt #c8f531, amber #ffb224, violet #a98bff, red #ff4d5e, blue #52c2ff,
    signal-2 #ff8a3d, surface-3 #242830, line-2 #323840, muted-2 #66635d.

  The players are real and the figures are sample projections. The leagues and
  the teams in them are invented. It is Tuesday 9:41 AM of week 10, so every
  unrostered player is on waivers until the Wednesday 3:00 AM run. The Home
  screen is the same week on Sunday morning.
*/

const px = (n: number) => `calc(var(--px) * ${n})`;
const box = (n: number): CSSProperties => ({ width: px(n), height: px(n) });

/** src/lib/client.ts */
const fmt1 = (n: number) => (Math.round(n * 10) / 10).toFixed(1);
const round1 = (n: number) => Math.round(n * 10) / 10;

/* ─── the app's icon set (src/components/Icon.tsx), path for path ─────────── */

const PATHS: Record<string, ReactNode> = {
  call: (
    <>
      <circle cx="7" cy="17" r="2.6" />
      <path d="M7 14.4V9.6C7 7.6 8.6 6 10.6 6H16" />
      <path d="M15 3.5 19 6l-4 2.5z" fill="currentColor" />
      <path d="m14.5 14.5 4 4m0-4-4 4" />
    </>
  ),
  leagues: (
    <>
      <path d="M4 6.5h16M4 12h16M4 17.5h10" />
      <circle cx="18.5" cy="17.5" r="1.6" fill="currentColor" stroke="none" />
    </>
  ),
  activity: <path d="M3 12h4l2.5-6 5 12 2.5-6H21" />,
  settings: (
    <>
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z" />
    </>
  ),
  check: <path d="M5 12.5l4.5 4.5L19 7.5" />,
  chevron: <path d="m9 6 6 6-6 6" />,
  bolt: <path d="M13 3 5 13.5h6L10 21l8-10.5h-6z" />,
  swap: (
    <>
      <path d="M7 4 4 7l3 3" />
      <path d="M4 7h12" />
      <path d="m17 14 3 3-3 3" />
      <path d="M20 17H8" />
    </>
  ),
  plus: <path d="M12 5v14M5 12h14" />,
  minus: <path d="M5 12h14" />,
  ir: (
    <>
      <rect x="4" y="4" width="16" height="16" rx="4" />
      <path d="M12 8v8M8 12h8" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
    </>
  ),
  refresh: (
    <>
      <path d="M20 11a8 8 0 1 0-2.3 5.7" />
      <path d="M20 4v7h-7" />
    </>
  ),
};

function Icon({ name, size = 22, stroke = 1.9, className }: { name: string; size?: number; stroke?: number; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={stroke}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn("flex-none", className)}
      style={box(size)}
    >
      {PATHS[name]}
    </svg>
  );
}

/** The brand mark as the header draws it (Icon.tsx, `Mark`). */
function Mark({ size }: { size: number }) {
  return (
    <svg viewBox="0 0 512 512" className="flex-none" style={box(size)}>
      <defs>
        <linearGradient id="pc-mark-g" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ff8a3d" />
          <stop offset="0.55" stopColor="#ff5b14" />
          <stop offset="1" stopColor="#e2450a" />
        </linearGradient>
      </defs>
      <rect width="512" height="512" rx="128" fill="url(#pc-mark-g)" />
      <g fill="none" stroke="#170800" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="146" cy="372" r="36" strokeWidth="30" />
        <path d="M146 324V244q0-76 76-76h96" strokeWidth="32" />
        <path d="M318 122l70 46-70 46z" fill="#170800" strokeWidth="14" />
        <path d="M330 330l68 68m0-68-68 68" strokeWidth="30" />
      </g>
    </svg>
  );
}

/** The installed app icon (public/brand/playcaller/icon.svg), inline so it scales with the surface. */
function AppIcon({ size, className }: { size: number; className?: string }) {
  return (
    <svg viewBox="0 0 512 512" className={cn("flex-none", className)} style={box(size)}>
      <defs>
        <linearGradient id="pc-icon-g" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ff8a3d" />
          <stop offset="0.55" stopColor="#ff5b14" />
          <stop offset="1" stopColor="#e2450a" />
        </linearGradient>
        <radialGradient id="pc-icon-h" cx="0.3" cy="0.1" r="0.9">
          <stop offset="0" stopColor="#fff" stopOpacity="0.28" />
          <stop offset="0.6" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="512" height="512" rx="112" fill="url(#pc-icon-g)" />
      <rect width="512" height="512" rx="112" fill="url(#pc-icon-h)" />
      <path d="M0 128.5 H512 M0 256.5 H512 M0 384.5 H512" stroke="#170800" strokeOpacity="0.07" strokeWidth="3" />
      <g fill="none" stroke="#170800" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="146" cy="372" r="36" strokeWidth="28" />
        <path d="M146 324 V244 Q146 168 222 168 H318" strokeWidth="30" />
        <path d="M318 122 L388 168 L318 214 Z" fill="#170800" strokeWidth="14" />
        <path d="M330 330 L398 398 M398 330 L330 398" strokeWidth="28" />
      </g>
    </svg>
  );
}

/* ─── small parts, each one a class from the app's globals.css ────────────── */

const DISPLAY = "font-display font-extrabold uppercase leading-[0.92] tracking-[-0.01em]";
const NUM = "font-display font-extrabold tabular-nums tracking-[0.01em]";
const LABEL = "t-10.5 font-bold uppercase tracking-[0.12em] text-muted";

const CHIP_TONE = {
  plain: "bg-[#242830] text-secondary",
  signal: "bg-[rgba(255,91,20,0.14)] text-[#ff8a3d]",
  volt: "bg-[rgba(200,245,49,0.13)] text-[#c8f531]",
  red: "bg-[rgba(255,77,94,0.14)] text-[#ff4d5e]",
  amber: "bg-[rgba(255,178,36,0.14)] text-[#ffb224]",
  blue: "bg-[rgba(82,194,255,0.13)] text-[#52c2ff]",
  violet: "bg-[rgba(169,139,255,0.15)] text-[#a98bff]",
} as const;

function Chip({ tone = "plain", children, className }: { tone?: keyof typeof CHIP_TONE; children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex h-5 flex-none items-center gap-1 whitespace-nowrap r-10 px-2 t-10.5 font-extrabold uppercase leading-none tracking-[0.05em]",
        CHIP_TONE[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}

/* .pos-QB and friends */
const POS_TONE: Record<string, string> = {
  QB: "bg-[rgba(255,99,132,0.16)] text-[#ff8fa6]",
  RB: "bg-[rgba(82,214,160,0.15)] text-[#6fe2b4]",
  WR: "bg-[rgba(82,194,255,0.15)] text-[#7fd0ff]",
  TE: "bg-[rgba(255,178,36,0.15)] text-[#ffc65c]",
};

function Pos({ pos }: { pos: string }) {
  return (
    <span className={cn("inline-flex h-5 w-7.5 flex-none items-center justify-center r-10 t-10 font-extrabold uppercase leading-none tracking-[0.05em]", POS_TONE[pos])}>
      {pos}
    </span>
  );
}

type League = {
  name: string;
  /** Two characters on a tint from the app's position palette. The app shows the league's Sleeper avatar here. */
  mark: string;
  tint: string;
  format: string;
  record: string;
  rank: string;
  autos: number;
  picks: number;
  me: number;
  opp: number;
  oppName: string;
};

const LEAGUES: Record<string, League> = {
  scaries: { name: "Sunday Scaries", mark: "SS", tint: "bg-[rgba(255,99,132,0.16)] text-[#ff8fa6]", format: "12-team · 0.5 PPR", record: "6-3", rank: "3rd", autos: 1, picks: 2, me: 121.6, opp: 112.3, oppName: "Kittle Big Town" },
  basement: { name: "Basement Bowl", mark: "BB", tint: "bg-[rgba(82,194,255,0.15)] text-[#7fd0ff]", format: "12-team · PPR · Dynasty · SF", record: "7-2", rank: "1st", autos: 1, picks: 1, me: 148.2, opp: 135.9, oppName: "Hurts So Good" },
  fourth: { name: "Fourth & Long", mark: "4L", tint: "bg-[rgba(255,178,36,0.15)] text-[#ffc65c]", format: "10-team · PPR", record: "4-5", rank: "6th", autos: 1, picks: 0, me: 126.4, opp: 131.0, oppName: "Bijan Mustard" },
  onside: { name: "The Onside Kick", mark: "OK", tint: "bg-[rgba(82,214,160,0.15)] text-[#6fe2b4]", format: "12-team · 0.5 PPR · Keeper", record: "5-4", rank: "5th", autos: 0, picks: 2, me: 109.7, opp: 104.1, oppName: "Nacua Matata" },
  pylon: { name: "Pylon Cam", mark: "PC", tint: "bg-[rgba(169,139,255,0.16)] text-[#c0a9ff]", format: "12-team · Standard", record: "8-1", rank: "1st", autos: 0, picks: 0, me: 96.4, opp: 101.8, oppName: "Lamb Chops" },
  redzone: { name: "Red Zone Regulars", mark: "RZ", tint: "bg-[rgba(255,77,94,0.14)] text-[#ff8f9a]", format: "14-team · PPR", record: "3-6", rank: "11th", autos: 0, picks: 2, me: 117.3, opp: 124.8, oppName: "Chase the Bag" },
  drill: { name: "Two-Minute Drill", mark: "2M", tint: "bg-[rgba(244,241,234,0.1)] text-secondary", format: "10-team · 0.5 PPR · SF", record: "5-4", rank: "4th", autos: 0, picks: 0, me: 133.5, opp: 127.2, oppName: "Stroud Boys" },
};

function Avatar({ l, size }: { l: League; size: number }) {
  return (
    <span className={cn("flex flex-none items-center justify-center r-99 font-extrabold leading-none", l.tint)} style={{ ...box(size), fontSize: px(size * 0.36) }}>
      {l.mark}
    </span>
  );
}

/* ─── the phone ───────────────────────────────────────────────────────────── */

/*
  The app is laid out for a 390 point iPhone, and at the kit's 320 its rows wrap
  where they never do on the real device. So these screens are drawn at 390 in
  a frame built like the kit's: a 406 body, so a phone surface is 446 wide.
*/
function PcPhone({ children }: { children: ReactNode }) {
  return (
    <div className="relative mx-auto w-101.5 r-58 bg-[#0c0c0d] p-2 shadow-[0_0_0_1px_rgba(255,255,255,0.14),0_24px_48px_rgba(0,0,0,0.35)]">
      <div className="pc-field relative overflow-hidden r-50 text-ink">
        <div className="absolute left-1/2 top-3 z-20 h-7.5 w-27 -translate-x-1/2 r-15 bg-black" />
        {children}
      </div>
    </div>
  );
}

function PcStatusBar() {
  return (
    <div className="flex h-13 items-center justify-between px-9 t-15 font-semibold">
      <span>9:41</span>
      <span className="h-3 w-5.5 r-3 border border-current opacity-80" />
    </div>
  );
}

/* ─── the floating tab bar (Shell.tsx, glass-tab-bar.tsx) ─────────────────── */

const TABS = [
  { label: "Moves", icon: "call" },
  { label: "Leagues", icon: "leagues" },
  { label: "Activity", icon: "activity" },
  { label: "Settings", icon: "settings" },
] as const;

function Dock({ active, badge }: { active: (typeof TABS)[number]["label"]; badge: number }) {
  return (
    <>
      <div className="pc-edge pointer-events-none absolute inset-x-0 bottom-0 h-24" />
      <div className="pc-glass absolute inset-x-2.5 bottom-2.5 z-10 flex r-30 p-1">
        {TABS.map((t) => (
          <span
            key={t.label}
            className={cn(
              "flex h-13 flex-1 flex-col items-center justify-center gap-1 r-26",
              t.label === active ? "bg-[rgb(244_241_234/0.12)] text-accent" : "text-ink",
            )}
          >
            <span className="relative flex">
              <Icon name={t.icon} size={24} />
              {t.label === "Moves" && badge ? (
                <span className="pc-badge absolute -top-1.25 left-[calc(100%-var(--px)*6)] flex h-4.25 min-w-4.25 items-center justify-center r-9 bg-accent px-1.25 t-10 font-extrabold leading-none text-accent-ink">
                  {badge}
                </span>
              ) : null}
            </span>
            <span className="t-10 font-bold uppercase leading-none tracking-[0.08em]">{t.label}</span>
          </span>
        ))}
      </div>
    </>
  );
}

/* ─── what a move is worth (src/engine/winChance.ts, cards.tsx `Worth`) ──── */

/** The chance of winning the week: a normal curve on the gap between the two projections, with a spread fitted to
 *  finished weeks. Both totals here are before kickoff, so no part of the spread has been played off. */
function winChance(my: number, opp: number) {
  const sd = 1.18 * Math.max(12, 0.17 * ((my + opp) / 2) * Math.SQRT2);
  const z = (my - opp) / sd;
  const t = 1 / (1 + 0.2316419 * Math.abs(z));
  const d = 0.3989423 * Math.exp((-z * z) / 2);
  const p = d * t * (0.3193815 + t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274))));
  return Math.min(0.99, Math.max(0.01, Math.round((z > 0 ? 1 - p : p) * 100) / 100));
}

/** Win chance first when the move changes it by a point or more, otherwise the lineup points alone. */
function Worth({ l, gain }: { l: League; gain: number }) {
  const win = Math.round((winChance(l.me + gain, l.opp) - winChance(l.me, l.opp)) * 100);
  const byWin = win >= 1 && gain >= 1;
  return (
    <span className="flex-none text-right">
      <span className={cn(NUM, "block t-22 leading-none text-[#c8f531]")}>{byWin ? `+${win}%` : `+${fmt1(gain)}`}</span>
      <span className="mt-1 block t-10 leading-tight text-muted">
        {byWin ? (
          <>
            to win
            <br />+{fmt1(gain)} pts
          </>
        ) : (
          "pts"
        )}
      </span>
    </span>
  );
}

/* ─── Moves ───────────────────────────────────────────────────────────────── */

/* On a 390 point phone the card's radius is 27 and its padding 16, so what sits inside takes 11. */
const CARD_R = 27;
const INNER_R = CARD_R - 16;

type AutoRow = { league: League; what: string; gain?: number };

/* One row per league, as AutoRow writes them. A lineup with the same players in a better order reads "Reorder by kickoff". */
const ALL = Object.values(LEAGUES);
const AUTO_COUNT = ALL.reduce((t, l) => t + l.autos, 0);
const PICK_COUNT = ALL.reduce((t, l) => t + l.picks, 0);
/** AutoClock's ring: it fills toward the next run. 9:41:36 on an hourly day is 41.6 of 60 minutes. */
function Ring({ frac }: { frac: number }) {
  const r = 7;
  const c = 2 * Math.PI * r;
  return (
    <svg viewBox="0 0 18 18" className="flex-none -rotate-90" style={box(18)}>
      <circle cx={9} cy={9} r={r} fill="none" stroke="#323840" strokeWidth={2.25} />
      <circle cx={9} cy={9} r={r} fill="none" stroke="#c8f531" strokeWidth={2.25} strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - frac)} />
    </svg>
  );
}

const LOOK = {
  ok: { icon: "check", color: "#c8f531" },
  todo: { icon: "call", color: "#ffb224" },
} as const;

function HomeHead() {
  return (
    <div className="flex items-center justify-between px-4 pb-1 pt-3">
      <span className="flex items-center gap-2">
        <Mark size={30} />
        <span className={cn(DISPLAY, "t-22 tracking-[0.025em]")}>Playcaller</span>
      </span>
      <span className="flex items-center gap-1.5">
        <Chip>Week 10</Chip>
        <span className="pc-glass flex h-8.5 w-8.5 items-center justify-center r-17">
          <Icon name="refresh" size={18} />
        </span>
        <span className="flex h-8 w-8 items-center justify-center r-16 bg-[#242830] t-13 font-extrabold leading-none text-muted">L</span>
      </span>
    </div>
  );
}

/** StatusCard.tsx: does anything need you, and when auto lineups runs next. */
function StatusCard({ tone, title, sub, ring, next, schedule }: { tone: keyof typeof LOOK; title: string; sub: string; ring: number; next: string; schedule: string[] }) {
  const { icon, color } = LOOK[tone];
  return (
    <div className="pc-card mx-4 mt-3 r-27 p-4" style={{ borderColor: `color-mix(in srgb, ${color} 38%, #24282e)` }}>
      <div className="flex items-start gap-3">
        <span className="flex h-11 w-11 flex-none items-center justify-center r-22" style={{ color, background: `color-mix(in srgb, ${color} 14%, transparent)` }}>
          <Icon name={icon} size={24} stroke={2.6} />
        </span>
        <div className="min-w-0 flex-1">
          <h3 className={cn(DISPLAY, "whitespace-nowrap pt-1.5 t-30")}>{title}</h3>
          <p className="mt-1.5 text-balance t-14 leading-snug text-secondary">{sub}</p>
        </div>
      </div>
      <div className="mb-3 mt-4 h-px bg-line" />
      <div className="flex items-center gap-2">
        <span className="flex min-w-0 items-start gap-2 t-12.5">
          <Ring frac={ring} />
          <span className="min-w-0 leading-snug">
            <span className="block">
              <span className="whitespace-nowrap font-semibold text-secondary">Auto lineups on</span>
              <span className="text-muted">,</span> <span className="whitespace-nowrap tabular-nums text-muted">next run in {next}</span>
            </span>
            <span className="mt-0.5 block t-12 text-muted">
              {schedule.map((x, i) => (
                <span key={x}>
                  {i ? ", " : ""}
                  <span className="whitespace-nowrap">{x}</span>
                </span>
              ))}
            </span>
          </span>
        </span>
        <Icon name="chevron" size={14} className="ml-auto text-muted" />
      </div>
    </div>
  );
}

/** One line of what does not need you (page.tsx, `Fold`). */
function FoldRow({ icon, tone = "text-muted", title, sub, right, open }: { icon: string; tone?: string; title: string; sub: string; right?: ReactNode; open?: boolean }) {
  return (
    <div className="flex items-center gap-3 px-4 py-3.5">
      <Icon name={icon} size={20} className={tone} />
      <span className="min-w-0 flex-1">
        <span className="block t-15 font-semibold leading-snug">{title}</span>
        <span className="block t-12 leading-snug text-muted">{sub}</span>
      </span>
      {right}
      <Icon name="chevron" size={16} className={cn("text-muted", open && "rotate-90")} />
    </div>
  );
}

const plural = (n: number, one: string) => `${n} ${n === 1 ? one : `${one}s`}`;

/** The home screen on a Tuesday: seven moves worth a look, and the first of them. */
export function PlaycallerMoves() {
  return (
    <Surface
      w={446}
      brand="playcaller"
      label={`Playcaller home screen on the Tuesday of week 10: ${PICK_COUNT} moves to look at, all optional, ${AUTO_COUNT} lineup updates that will run by themselves, and the first suggested move, a claim for ${CLAIM.add.name}.`}
      className="pc-ground"
    >
      <div className="h-164 px-5 pt-6">
        <PcPhone>
          <PcStatusBar />
          <HomeHead />
          <StatusCard
            tone="todo"
            title={`${PICK_COUNT} moves to look at`}
            sub={`All optional. ${plural(AUTO_COUNT, "lineup update")} will run by themselves.`}
            ring={41.6 / 60}
            next="18:24"
            schedule={["Hourly today", "every 15 min from Thu"]}
          />
          <div className="mt-6 pb-24">
            <div className="mb-3 flex items-end gap-3 px-4">
              <div className="min-w-0 flex-1">
                <h3 className={cn(DISPLAY, "t-24")}>Suggested moves</h3>
                <p className="mt-1 text-balance t-12 leading-snug text-muted">Nothing runs until you select it. Open one to see why, or change the drop or bid.</p>
              </div>
              <span className="flex h-8.5 flex-none items-center whitespace-nowrap px-1 t-13 font-bold text-muted">Select these 3</span>
            </div>
            <div className="pc-card mx-4 r-27 px-4 py-3.5">
              <MoveHead r={INNER_R} />
            </div>
          </div>
        </PcPhone>
      </div>
    </Surface>
  );
}

/* ─── Home on a Sunday morning ────────────────────────────────────────────── */

const SUNDAY: AutoRow[] = [
  { league: LEAGUES.pylon, what: "Start Dalton Kincaid", gain: 2.9 },
  { league: LEAGUES.scaries, what: "Start Jaylen Warren", gain: 2.3 },
  { league: LEAGUES.fourth, what: "Reorder by kickoff" },
];
/** The change under the first row: who starts, who he replaces and what it adds. */
const SWAP = { slot: "TE", name: "Dalton Kincaid", espn: 4385690, over: "Zach Ertz" };
/* The write-up runs twenty-six leagues. Seven are drawn here; the other nineteen need nothing this week, and he is ahead in eleven of them. */
const LEAGUE_COUNT = 26;
const FAVORED = ALL.filter((l) => winChance(l.me, l.opp) > 0.5).length + 11;

/** The same screen on a game day with nothing to decide: what runs by itself, and what each change does to the odds. */
export function PlaycallerHome() {
  const gain = SUNDAY.reduce((t, x) => t + (x.gain ?? 0), 0);
  return (
    <Surface
      w={446}
      brand="playcaller"
      label={`Playcaller home screen on a Sunday morning: nothing needs you, ${SUNDAY.length} lineup updates will run by themselves, and each one is listed with what it adds to the chance of winning that league's matchup.`}
      className="pc-ground"
    >
      <div className="h-182 px-5 pt-6">
        <PcPhone>
          <PcStatusBar />
          <HomeHead />
          <StatusCard
            tone="ok"
            title="Nothing needs you"
            sub={`No pickup is worth making. ${plural(SUNDAY.length, "lineup update")} will run by themselves.`}
            ring={11.6 / 15}
            next="3:24"
            schedule={["Game day: every 15 min", "and 5 min before kickoffs"]}
          />
          <div className="pc-card mx-4 mt-4 r-27">
            <FoldRow
              icon="bolt"
              tone="text-accent"
              title={`${SUNDAY.length} automatic`}
              sub={`${plural(SUNDAY.length, "league")}, +${fmt1(gain)} pts`}
              open
              right={<span className="flex h-8.5 flex-none items-center whitespace-nowrap r-17 border border-[#323840] bg-raised px-3.5 t-13 font-bold">Run now</span>}
            />
            {SUNDAY.map((row, i) => (
              <div key={row.league.name} className="border-t border-line px-4 py-3">
                <div className="flex items-center gap-3">
                  <Avatar l={row.league} size={30} />
                  <span className="min-w-0 flex-1">
                    <span className="block t-14.5 font-semibold leading-snug">{row.league.name}</span>
                    <span className="block t-12 leading-snug text-muted">{row.what}</span>
                    {row.gain ? <span className="block t-12 leading-snug text-[#ffb224]">Locks Sun 1:00 PM</span> : null}
                  </span>
                  {row.gain ? <Worth l={row.league} gain={row.gain} /> : null}
                  <Icon name="chevron" size={16} className={cn("text-muted", i === 0 && "rotate-90")} />
                </div>
                {i === 0 ? (
                  <div className="mt-3 flex items-start gap-2 pl-10.5 t-13 leading-snug">
                    <span className="mt-0.75 w-7 flex-none t-10.5 font-extrabold tracking-wider text-muted">{SWAP.slot}</span>
                    <span className="pc-shot relative block h-6 w-6 flex-none overflow-hidden r-7">
                      <Headshot league="nfl" id={SWAP.espn} className="absolute left-1/2 top-0 h-[132%] w-[132%] -translate-x-1/2 bg-transparent" />
                    </span>
                    <span className="min-w-0">
                      <span className="font-semibold">{SWAP.name}</span> <span className="whitespace-nowrap text-muted">for {SWAP.over}</span>
                      <span className="block t-12 text-muted">+{fmt1(row.gain ?? 0)} pts</span>
                      <span className="mt-1.5 inline-flex h-8.5 items-center whitespace-nowrap r-17 border border-[#323840] bg-raised px-3.5 t-13 font-bold">Keep {SWAP.over}</span>
                    </span>
                  </div>
                ) : null}
              </div>
            ))}
            <div className="border-t border-line">
              <FoldRow icon="activity" title="What was checked" sub="Updated just now" />
            </div>
            <div className="border-t border-line">
              <FoldRow icon="leagues" title={plural(LEAGUE_COUNT, "league")} sub={`Favored in ${FAVORED} of ${LEAGUE_COUNT}`} />
            </div>
          </div>
          <div className="h-24" />
        </PcPhone>
      </div>
    </Surface>
  );
}

/* ─── a suggested move, opened (cards.tsx, `MoveCard`) ────────────────────── */

/** src/engine/value.ts: this week counts in full, later weeks less. */
const WEEK_WEIGHTS = [1, 0.85, 0.75, 0.65, 0.55, 0.45];
const HORIZON = [10, 11, 12, 13, 14, 15];
const futureAvg = (p: number[]) => p.slice(1).reduce((t, v) => t + v, 0) / (p.length - 1);

/*
  One waiver claim in Sunday Scaries, worked the way src/engine/moves.ts and
  the bid sizing in src/engine/planner.ts (`bidFor`) work it.
*/
const CLAIM = (() => {
  const add = { name: "Bhayshul Tuten", espn: 4882093, pos: "RB", team: "JAX", opp: "vs HOU", kick: "Sun 1pm", weeks: [11.2, 10.6, 10.1, 9.8, 10.3, 9.9], mv: 1480, mvRank: 94 };
  const drop = { name: "Roschon Johnson", espn: 4426386, pos: "RB", team: "CHI", opp: "@ MIN", kick: "Sun 1pm", weeks: [3.4, 3.1, 2.9, 3.3, 3.0, 3.2], mv: 0 };
  /** What the best lineup gains each week with him on the roster. This week he starts over Rico Dowdle (8.4). */
  const delta = [2.8, 2.6, 2.2, 1.8, 2.4, 1.5];
  const total = delta.reduce((t, v, w) => t + v * WEEK_WEIGHTS[w], 0);
  const later = futureAvg(delta);

  /* score = lineup points + market value in and out (150 a point, capped at 5) + a little for trending, less the cost of a FAAB claim */
  const trend = 2400;
  const mvTerm = Math.max(-5, Math.min(5, (add.mv - drop.mv) / 150));
  const score = total + mvTerm + Math.min(1.5, Math.log10(1 + trend / 2000)) - 1.5;

  /* bidFor: the share of the budget his edge is worth, raised late in the season */
  const faabLeft = 87;
  const edge = score; // no other option for the spot, so the fallback is zero
  const late = 1 + Math.max(0, HORIZON[0] - 9) / 8;
  const pct = Math.min(0.35, (0.01 + 0.006 * edge + Math.min(0.06, add.mv / 15000)) * late);
  const bid = Math.max(1, Math.min(faabLeft, Math.round(faabLeft * pct)));
  const bidWhy = `${Math.round((bid / faabLeft) * 100)}% of your $${faabLeft}: he’s worth about ${round1(edge)} more than your next\u2011best\u00a0option`;

  /* bids.ts, `rest9`: how often a bid of this share of the season's budget beat every rival, weeks 9 to 15, for a player outside the 20 most added */
  const share = [0, 0.01, 0.02, 0.03, 0.05, 0.07, 0.1, 0.15, 0.2, 0.3, 0.5];
  const won = [0.76, 0.85, 0.86, 0.87, 0.9, 0.92, 0.94, 0.96, 0.97, 0.99, 1];
  const at = bid / 100;
  const i = Math.max(1, share.findIndex((x) => x >= at));
  const p = won[i - 1] + ((won[i] - won[i - 1]) * (at - share[i - 1])) / (share[i] - share[i - 1]);
  const odds = p > 0.95 ? "over 95%" : `about ${Math.round(p * 20) * 5}%`;

  /* Each reason is one sentence in the app. A pair is a sentence held as the two lines it wraps into, and a middle dot that would fall at that break is left out. */
  const why: (string | [string, string])[] = [
    `Starts this week over Rico Dowdle: +${fmt1(delta[0])} pts`,
    `Starts in 5 of the next 5 weeks (+${fmt1(later)} pts a week for your lineup)`,
    [`Trade market: ${add.name} #${add.mvRank} overall,`, `${drop.name} unranked`],
    "Waiver claim, processed Wed 3:00 AM ET: the week’s last game has kicked off, so every unrostered player is on waivers until the run",
    [`${drop.name}: Starts 0 of 6 weeks`, `${fmt1(futureAvg(drop.weeks))} pts/wk · unranked by the market`],
  ];

  return { add, drop, delta, total, later, faabLeft, bid, bidWhy, odds, why };
})();

type Player = typeof CLAIM.add | typeof CLAIM.drop;

/** bits.tsx `PlayerLine` with cards.tsx `InOut` on the right. */
function PlayerLine({ p, tone }: { p: Player; tone: "in" | "out" }) {
  return (
    <div className={cn("flex min-w-0 items-center gap-3", tone === "out" && "opacity-60")}>
      {/* .shot: 38 square, at the radius the card leaves it (27 less 16). ESPN's picture is wider than it is tall, so it is drawn larger than the frame and hung from the top: the face fills the box. */}
      <span className="pc-shot relative block h-9.5 w-9.5 flex-none overflow-hidden r-11">
        <Headshot league="nfl" id={p.espn} className="absolute left-1/2 top-0 h-[132%] w-[132%] -translate-x-1/2 bg-transparent" />
      </span>
      <div className="min-w-0 flex-1">
        <div className="truncate t-15 font-semibold leading-snug">{p.name}</div>
        <div className="mt-0.5 flex flex-wrap items-center gap-x-1.5 gap-y-0.5 t-12 text-muted">
          <Pos pos={p.pos} />
          <span>{p.team}</span>
          <span>· {p.opp}</span>
          <span className="whitespace-nowrap">· {p.kick}</span>
        </div>
      </div>
      <div className="flex-none text-right">
        <Chip tone={tone === "in" ? "volt" : "red"}>
          <Icon name={tone === "in" ? "plus" : "minus"} size={11} stroke={3} />
          {tone === "in" ? "Add" : "Drop"}
        </Chip>
        <div className="mt-1 t-10.5 text-muted">
          {fmt1(p.weeks[0])} this wk · {fmt1(futureAvg(p.weeks))}/wk
        </div>
      </div>
    </div>
  );
}

function Stat({ label, value, volt, r }: { label: string; value: string; volt?: boolean; r: number }) {
  return (
    <span className="inline-flex items-center gap-1.5 border border-line bg-raised px-2 py-1" style={{ borderRadius: px(r) }}>
      <span className="text-muted">{label}</span>
      <span className={cn("font-bold", volt ? "text-[#c8f531]" : "text-secondary")}>{value}</span>
    </span>
  );
}

/** The card as it sits in the list: what the move is, who comes in and who goes out. */
function MoveHead({ r, picked }: { r: number; picked?: boolean }) {
  const { add, drop, total, later, bid, faabLeft, delta, odds } = CLAIM;
  return (
    <>
      <div className="flex items-start gap-2.5">
        <span className={cn("flex h-6.5 w-6.5 flex-none items-center justify-center border-2", picked ? "border-accent bg-accent text-accent-ink" : "border-[#323840]")} style={{ borderRadius: px(r), borderWidth: px(2) }}>
          {picked ? <Icon name="check" size={15} stroke={3.4} /> : null}
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-1">
            <Chip tone="violet">
              <Icon name="clock" size={12} stroke={2.6} />
              Waiver claim · ${bid}
            </Chip>
            <Chip>Starts now</Chip>
          </div>
          <div className="mt-1.5 t-12 leading-snug text-muted">{LEAGUES.scaries.name}</div>
          {/* The app runs these as one title and one line. Both wrap in this column on a phone, so they break at the comma and at the separator. */}
          <div className="mt-1 t-16 font-semibold leading-snug">
            <span className="block whitespace-nowrap">Claim {add.name},</span>
            <span className="block whitespace-nowrap">drop {drop.name}</span>
          </div>
          <div className="mt-0.5 t-12.5 leading-snug text-muted">
            <span className="block whitespace-nowrap">Processes Wed 3:00 AM (in 17h)</span>
            <span className="block whitespace-nowrap">
              bid ${bid} of ${faabLeft}, wins {odds}
            </span>
          </div>
        </div>
        <Worth l={LEAGUES.scaries} gain={delta[0]} />
      </div>

      <div className="mt-3 flex flex-col gap-2.5">
        <PlayerLine p={add} tone="in" />
        <PlayerLine p={drop} tone="out" />
      </div>

      <div className="mt-3 flex max-w-70 flex-wrap gap-1.5 t-11.5">
        <Stat label={`${HORIZON.length} wks`} value={`+${fmt1(total)}`} volt r={r} />
        <Stat label={`Wks ${HORIZON[1]}–${HORIZON[HORIZON.length - 1]}`} value={`+${fmt1(later)}/wk`} volt r={r} />
        <Stat label="Market" value={`#${add.mvRank}`} r={r} />
        <Stat label="Drop's market" value="unranked" r={r} />
      </div>
    </>
  );
}

function MoveWhy() {
  return (
    <ul className="flex flex-col gap-1.5 t-13.5 leading-[1.4] text-secondary">
      {CLAIM.why.map((w) => (
        <li key={typeof w === "string" ? w : w[0]} className="flex gap-2">
          <Icon name="chevron" size={12} stroke={3} className="mt-0.75 text-accent" />
          {typeof w === "string" ? (
            <span className="text-balance">{w}</span>
          ) : (
            <span>
              <span className="block whitespace-nowrap">{w[0]}</span>
              <span className="block whitespace-nowrap">{w[1]}</span>
            </span>
          )}
        </li>
      ))}
    </ul>
  );
}

/** bits.tsx `WeekTable`: both players week by week, and what the move does to the best lineup. */
function WeekTable() {
  const { add, drop, delta } = CLAIM;
  const cell = "border-t border-line px-1 py-1 text-right tabular-nums";
  const rows: [string, number[]][] = [
    [add.name.split(" ").slice(-1)[0], add.weeks],
    [drop.name.split(" ").slice(-1)[0], drop.weeks],
  ];
  return (
    <div>
      <div className={cn(LABEL, "mb-1.5")}>Week by week</div>
      <table className="w-full border-collapse t-12">
        <thead>
          <tr className="t-10.5 font-bold tracking-[0.06em] text-muted">
            <th className="px-1 py-0.75 text-left font-bold">Week</th>
            {HORIZON.map((w, i) => (
              <th key={w} className="px-1 py-0.75 text-right font-bold">
                {i === 0 ? `${w}*` : w}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(([name, weeks]) => (
            <tr key={name} className="text-secondary">
              <td className="border-t border-line px-1 py-1 text-left">{name}</td>
              {weeks.map((v, i) => (
                <td key={i} className={cell}>
                  {fmt1(v)}
                </td>
              ))}
            </tr>
          ))}
          <tr className="font-bold text-ink">
            <td className="border-t border-line px-1 py-1 text-left">Lineup</td>
            {delta.map((v, i) => (
              <td key={i} className={cn(cell, "text-[#c8f531]")}>
                +{fmt1(v)}
              </td>
            ))}
          </tr>
        </tbody>
      </table>
      <p className="mt-1.5 t-11 leading-snug text-muted">
        *This week uses the Blend (props, lines, ESPN, Sleeper); later weeks are Sleeper’s projections, adjusted a little for the matchup. “Lineup” is how many points your best possible lineup gains each week.
      </p>
    </div>
  );
}

/** The bid: the stepper, Glisse's slider at its recommended value, and the sentence `bidFor` writes. */
function MoveBid() {
  const { bid, faabLeft, bidWhy, odds } = CLAIM;
  const progress = bid / faabLeft;
  const stepper = "flex h-8.5 w-11 flex-none items-center justify-center r-17 border border-[#323840] bg-raised";
  return (
    <div>
      <div className="mb-2 flex items-baseline justify-between">
        <div className={LABEL}>Your bid</div>
        <div className="t-12 text-muted">recommended</div>
      </div>
      <div className="flex items-center gap-3">
        <span className={stepper}>
          <Icon name="minus" size={16} stroke={2.6} />
        </span>
        <div className={cn(NUM, "flex-1 text-center t-34 leading-none")}>${bid}</div>
        <span className={stepper}>
          <Icon name="plus" size={16} stroke={2.6} />
        </span>
      </div>
      <div className="relative mt-2 h-10">
        <div className="absolute inset-x-4 top-4.25 h-1.5 r-3 bg-[#242830]">
          <div className="h-full r-3 bg-accent" style={{ width: `calc((100% - ${px(36)}) * ${progress} + ${px(18)})` }} />
        </div>
        <div className="pc-thumb absolute top-2 h-6 w-9 r-12" style={{ left: `calc((100% - ${px(36)}) * ${progress})` }} />
      </div>
      <p className="mt-1 t-13 leading-snug text-secondary">
        <b className="font-bold text-ink">
          ${bid} wins {odds} of the time
        </b>{" "}
        for a player outside Sleeper’s 20 most added today.
      </p>
      <p className="mt-1.5 t-11.5 leading-snug text-muted">
        Recommended ${bid}: {bidWhy}.
      </p>
    </div>
  );
}

function MoveFoot() {
  return (
    <div className="flex items-center gap-2">
      <span className="flex h-8.5 items-center gap-2 whitespace-nowrap t-12.5 font-bold text-muted">
        Hide details
        <Icon name="chevron" size={13} stroke={2.6} className="-rotate-90" />
      </span>
      <span className="flex h-8.5 items-center px-2 t-12.5 font-bold text-muted">Roster</span>
      <span className="ml-auto flex items-center gap-2">
        <span className="flex h-8.5 items-center px-2.5 t-13.5 font-bold text-muted">Skip</span>
        <span className="pc-signal flex h-8.5 items-center gap-2 whitespace-nowrap r-17 px-3.5 t-13.5 font-bold tracking-[0.01em]">
          <Icon name="check" size={15} stroke={3} />
          Selected
        </span>
      </span>
    </div>
  );
}

/** A waiver claim, opened: who comes in, who is cut, and each reason the planner gives for it. */
export function PlaycallerMove() {
  const { add, drop, bid } = CLAIM;
  return (
    <Surface
      w={400}
      brand="playcaller"
      label={`A suggested waiver claim, opened: claim ${add.name} and drop ${drop.name} for a $${bid} bid, worth ${fmt1(CLAIM.delta[0])} points this week and ${fmt1(CLAIM.total)} over six, with the reasons listed.`}
      className="pc-field"
    >
      <div className="relative px-4 pt-5">
        <div className="pc-card pc-picked border-b-0 px-4 pb-11 pt-3.5" style={{ borderRadius: `${px(CARD_R)} ${px(CARD_R)} 0 0` }}>
          <MoveHead r={INNER_R} picked />
          <div className="mt-4">
            <MoveWhy />
          </div>
        </div>
        <div className="pc-fade-down absolute inset-x-0 bottom-0 h-9" />
      </div>
    </Surface>
  );
}

/** The lower half of the same open card: the week by week table behind the gain, and how the bid was sized. */
export function PlaycallerBid() {
  const { add, bid, faabLeft } = CLAIM;
  return (
    <Surface
      w={400}
      brand="playcaller"
      label={`The same claim, further down: ${add.name} and the player he replaces projected week by week, and a recommended bid of $${bid} out of $${faabLeft} with how often a bid that size wins.`}
      className="pc-field"
    >
      <div className="relative px-4 pb-5">
        <div className="pc-card pc-picked border-t-0 px-4 pb-3.5 pt-9" style={{ borderRadius: `0 0 ${px(CARD_R)} ${px(CARD_R)}` }}>
          <div className="flex flex-col gap-4">
            <WeekTable />
            <MoveBid />
          </div>
          <div className="mt-4">
            <MoveFoot />
          </div>
        </div>
        <div className="pc-fade-up absolute inset-x-0 top-0 h-8" />
      </div>
    </Surface>
  );
}

/* ─── Leagues (cards.tsx, `LeagueCard`) ───────────────────────────────────── */

function LeagueCard({ l }: { l: League }) {
  const p = winChance(l.me, l.opp);
  const bar = p >= 0.6 ? "#c8f531" : p >= 0.4 ? "#ffb224" : "#ff4d5e";
  return (
    <div className="pc-card r-27 px-4 py-3.5">
      <div className="flex items-start gap-3">
        <Avatar l={l} size={40} />
        <div className="min-w-0 flex-1">
          <div className="t-15.5 font-semibold leading-snug">{l.name}</div>
          <div className="mt-0.5 t-12 text-muted">
            {l.format} · {l.record} · {l.rank}
          </div>
          <div className="mt-1.5 flex flex-wrap gap-1">
            {l.picks ? (
              <Chip tone="amber">
                {l.picks} suggestion{l.picks > 1 ? "s" : ""}
              </Chip>
            ) : null}
            {l.autos ? <Chip tone="signal">{l.autos} automatic</Chip> : null}
            {!l.picks && !l.autos ? (
              <Chip tone="volt">
                <Icon name="check" size={12} stroke={3} />
                Set
              </Chip>
            ) : null}
          </div>
        </div>
      </div>
      <div className="mt-3">
        <div className="mb-1.5 flex items-baseline gap-3 t-12.5 text-secondary">
          <span className="flex-none whitespace-nowrap">
            <span className={cn(NUM, "t-17 text-ink")}>{fmt1(l.me)}</span> you
          </span>
          <span className="flex min-w-0 flex-1 items-baseline justify-end gap-1.5 text-right">
            <span className="min-w-0 leading-snug">{l.oppName}</span>
            <span className={cn(NUM, "flex-none t-17 text-ink")}>{fmt1(l.opp)}</span>
          </span>
        </div>
        <div className="relative h-1.5 overflow-hidden r-3 bg-[#242830]">
          <span className="absolute inset-y-0 left-0 r-3" style={{ width: `${Math.round(p * 100)}%`, background: bar }} />
        </div>
        <div className="mt-1 t-11.5 text-muted">{Math.round(p * 100)}% to win</div>
      </div>
    </div>
  );
}

/** The league list, part way down: each league's record, what is waiting there and this week's matchup. */
export function PlaycallerLeagues() {
  const list = [LEAGUES.basement, LEAGUES.scaries, LEAGUES.pylon];
  return (
    <Surface
      w={446}
      brand="playcaller"
      label="Playcaller Leagues screen: each league with its format, record and rank, how many suggestions and automatic moves are waiting, and the chance of winning this week's matchup. The floating tab bar is below."
      className="pc-ground-low"
    >
      {/* The phone hangs from above the tile, so the screen starts in the gap over the first card and ends with the list. */}
      <div className="px-5 pb-7">
        <div className="-mt-17">
          <PcPhone>
            <div className="relative px-4 pb-24 pt-18">
              <div className="flex flex-col gap-2.5">
                {list.map((l) => (
                  <LeagueCard key={l.name} l={l} />
                ))}
              </div>
              <Dock active="Leagues" badge={PICK_COUNT} />
            </div>
          </PcPhone>
        </div>
      </div>
    </Surface>
  );
}

/* ─── Activity (src/app/(app)/activity/page.tsx) ──────────────────────────── */

/* `text` is one sentence in the app. It is held as the two phrases it wraps into on a phone, so the break falls between them. */
type Entry = { icon: string; text: [string, string]; league: League; by: "Auto" | "You"; ago: string; gain?: number };

/* The wording is what src/server/execute.ts writes for each result. Auto lineups last ran at 9:00. */
const TODAY: Entry[] = [
  { icon: "swap", text: ["Lineup set", "(Jake Ferguson in)"], league: LEAGUES.pylon, by: "Auto", ago: "42m ago", gain: 1.4 },
  { icon: "swap", text: ["Lineup reordered by kickoff", "(same players)"], league: LEAGUES.redzone, by: "Auto", ago: "2h ago" },
  { icon: "plus", text: ["Added Kareem Hunt,", "dropped Justice Hill"], league: LEAGUES.onside, by: "You", ago: "3h ago", gain: 2.6 },
];

/* src/server/worth.ts: each finished week, what the lineups it changed really scored against the ones left alone. The
   season is the sum of the weeks. Week 9 is the latest one that is over. */
const REAL = [6.18, 0, 11.72, -4.6, 8.94, 3.36, -7.24, 14.1, 9.48];
const REAL_TOTAL = REAL.reduce((t, v) => t + v, 0);
const signed2 = (n: number) => `${n > 0 ? "+" : n < 0 ? "\u2212" : ""}${Math.abs(n).toFixed(2)}`;

/** The log: every lineup auto lineups set and every move run by hand, with what its lineups were worth. */
export function PlaycallerActivity() {
  return (
    <Surface
      w={446}
      brand="playcaller"
      label={`Playcaller Activity screen: ${signed2(REAL_TOTAL)} real points from its lineups this season, up in ${REAL.filter((v) => v > 0).length} weeks and down in ${REAL.filter((v) => v < 0).length}, then today's log of lineups set and players moved.`}
      className="pc-ground"
    >
      <div className="h-160 px-5 pt-6">
        <PcPhone>
          <PcStatusBar />
          <div className="px-4 pb-3 pt-3">
            <div className={cn(LABEL, "mb-1")}>Every move, yours and automatic</div>
            <h3 className={cn(DISPLAY, "t-34")}>Activity</h3>
          </div>
          <div className={cn(LABEL, "mx-4 mt-4")}>Points from its lineups · 2026 season</div>
          <div className="pc-card mx-4 mt-2 r-27 px-4 py-3">
            <div className={cn(NUM, "t-38 leading-none text-[#c8f531]")}>{signed2(REAL_TOTAL)}</div>
            <p className="mt-1.5 t-13 leading-snug text-secondary">
              Real points gained by its changes, compared with leaving your lineups alone. Up in {REAL.filter((v) => v > 0).length} weeks, down in {REAL.filter((v) => v < 0).length}.
            </p>
            <div className="mt-3 flex items-baseline gap-3 border-t border-line py-2.5">
              <span className="min-w-0 flex-1">
                <span className="block t-14.5 font-semibold">Week {REAL.length}</span>
                <span className="block t-12 leading-snug text-muted">changed 4 of {LEAGUE_COUNT} leagues</span>
              </span>
              <span className={cn(NUM, "t-18 text-[#c8f531]")}>{signed2(REAL[REAL.length - 1])}</span>
            </div>
            <div className="border-t border-line pt-2.5 t-12 text-secondary underline">All {REAL.length} weeks</div>
          </div>
          <div className="mt-6 pb-24">
            <div className={cn(LABEL, "mb-2.5 px-4")}>Today</div>
            <div className="pc-card mx-4 r-27">
              {TODAY.map((x, i) => (
                <div key={x.text[0]} className={cn("flex items-start gap-3 px-4 py-3", i > 0 && "border-t border-line")}>
                  <span className="mt-0.5 flex h-8 w-8 flex-none items-center justify-center r-11 bg-[rgba(200,245,49,0.13)] text-[#c8f531]">
                    <Icon name={x.icon} size={16} stroke={2.6} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block t-14.5 font-semibold leading-snug">
                      <span className="whitespace-nowrap">{x.text[0]}</span> <span className="whitespace-nowrap">{x.text[1]}</span>
                    </span>
                    <span className="mt-0.5 block t-12 leading-snug text-muted">
                      {x.league.name}
                      <span className="block whitespace-nowrap">
                        {x.by} · {x.ago}
                      </span>
                    </span>
                  </span>
                  {x.gain ? (
                    <span className="flex-none text-right">
                      <span className={cn(NUM, "block t-18 leading-tight text-secondary")}>+{fmt1(x.gain)}</span>
                      <span className="block t-10.5 text-muted">projected</span>
                    </span>
                  ) : null}
                </div>
              ))}
            </div>
          </div>
        </PcPhone>
      </div>
    </Surface>
  );
}

/* ─── Mark ────────────────────────────────────────────────────────────────── */

/** The app icon on the app's field, with the wordmark set the way the header sets it. */
export function PlaycallerMark() {
  return (
    <Surface w={400} brand="playcaller" label="The Playcaller app icon in signal orange, with the Playcaller wordmark." className="pc-field">
      <div className="flex flex-col items-center px-8 pb-13 pt-14">
        <AppIcon size={132} className="pc-icon-glow" />
        <p className={cn(DISPLAY, "mt-8 t-46 tracking-[0.025em] text-ink")}>Playcaller</p>
        <p className="mt-3 t-13 text-muted">Your Sleeper leagues, run for you</p>
      </div>
    </Surface>
  );
}

export const SURFACES: SurfaceDef[] = [
  {
    id: "playcaller-moves",
    title: "Moves",
    caption:
      "The home screen opens by saying whether anything needs a decision. Suggested moves come next, each with what it adds to this week's chance of winning, and none of them runs until it is selected.",
    tile: PlaycallerMoves,
  },
  {
    id: "playcaller-home",
    title: "Game day",
    caption:
      "The same screen on a Sunday morning. Auto lineups checks every 15 minutes and again five minutes before each kickoff. Each change shows what it does to that matchup, and a player can be kept in by hand for the week.",
    tile: PlaycallerHome,
  },
  {
    id: "playcaller-move",
    title: "Waiver claim",
    caption:
      "One suggested claim, opened. Every free agent is tried against every way to make room, and the reasons come from the same numbers: the win chance this week, lineup points over six weeks, trade market value and who gets cut.",
    tile: PlaycallerMove,
  },
  {
    id: "playcaller-bid",
    title: "Bid sizing",
    caption:
      "Further down the same card. Moving the bid moves the odds that it wins, which were counted from 39,526 finished waiver claims. The recommended bid goes above the minimum only when a rival claim is likely and losing the player would cost enough.",
    tile: PlaycallerBid,
  },
  {
    id: "playcaller-leagues",
    title: "Leagues",
    caption:
      "Every league in one list, each scored with its own settings: record, what is waiting there, and the chance of winning the week from the two projected totals.",
    tile: PlaycallerLeagues,
  },
  {
    id: "playcaller-activity",
    title: "Activity",
    caption: "What its lineups were worth in points really scored, against the lineups left alone, with the losing weeks counted. Below it, the log of every lineup, IR move and pickup and whether the app or Lucas ran it.",
    tile: PlaycallerActivity,
  },
  {
    id: "playcaller-mark",
    title: "Mark",
    caption: "The app icon: a play diagram in signal orange, with the wordmark in Big Shoulders.",
    tile: PlaycallerMark,
  },
];
