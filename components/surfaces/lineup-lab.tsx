import type { ReactNode } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { Headshot, Surface } from "./kit";
import type { SurfaceDef } from "./types";

/*
  Lineup Lab, rebuilt from fantasy-lineup-lab's own components.

  Colours are the "Night Game" scheme in its `src/index.css`: a navy ground,
  three panel steps, one orange accent for what is yours or pressed, and the six
  position colours. Headings and scores are Barlow Condensed Bold, the rest is
  Figtree. The app draws Barlow Condensed at 118 percent to sit beside Figtree,
  so the display sizes here are the app's sizes times 1.18.

  Layout and wording follow `src/components` file for file: MyTeam.tsx (the
  list of moves, tiles, best lineup), Matchup.tsx and FieldBar.tsx (the live
  game), Impact.tsx, TeamPanel.tsx and TradeBar.tsx (the trade lab), Rankings.tsx
  (power rankings), TradeHistory.tsx (a graded trade), PlayerSheet.tsx (the
  projection breakdown) and TabBar.tsx.

  The players and their headshots are real, the fantasy teams are invented and
  every figure is a sample. Totals are summed from the players on screen, the
  deltas are the difference of those sums, and win chances are worked out from
  them with the spreads in the app's `src/lib/power.ts`.
*/

/* src/index.css: tokens the shared brand scope does not carry. */
const UP = "#45e3a0";
const DOWN = "#ff9095";
const WARN = "#ffd24d";
const FAINT = "#aab6da";
const POS_COLOR: Record<string, string> = {
  QB: "#ff8db3",
  RB: "#1fd3c0",
  WR: "#7dbcff",
  TE: "#ffd0a0",
  K: "#d6a4ff",
  DEF: "#b9c58c",
};
/* Impact.tsx: the two series colours of the week chart. */
const YOU = "var(--accent)";
const THEM = "#8fb0ff";

/** A hairline ring, as the product's `ring-1 ring-line`. */
const RING = "shadow-[0_0_0_1px_var(--line)]";
/** A card's heading: Barlow Condensed Bold, sentence case. */
const TITLE = "font-display font-bold leading-none tracking-[0.005em]";
/** A small label over a figure or a name. */
const LABEL = "font-semibold text-muted";

/* ── sample league ─────────────────────────────────────────────────────── */

const ME = "Turf Monsters";
const PARTNER = "Sunday Scaries";
const LEAGUE = "Monday Night League";
const WEEKS = [12, 13, 14] as const;
const WEEK = 12;

type Player = {
  name: string;
  short: string;
  pos: keyof typeof POS_COLOR;
  team: string;
  opp: string;
  /** Lineup Lab projection for the week on screen. */
  pts: number;
  /** Sleeper's projection for the same week. */
  slp: number;
  /** ESPN athlete id, for the headshot. Team defenses have none. */
  espn?: number;
};

const P = {
  hurts: { name: "Jalen Hurts", short: "J. Hurts", pos: "QB", team: "PHI", opp: "vs NYG", pts: 21.38, slp: 20.64, espn: 4040715 },
  bijan: { name: "Bijan Robinson", short: "B. Robinson", pos: "RB", team: "ATL", opp: "@ NO", pts: 19.82, slp: 20.31, espn: 4430807 },
  hubbard: { name: "Chuba Hubbard", short: "C. Hubbard", pos: "RB", team: "CAR", opp: "@ TB", pts: 11.17, slp: 11.6, espn: 4241416 },
  achane: { name: "De'Von Achane", short: "D. Achane", pos: "RB", team: "MIA", opp: "vs BUF", pts: 18.93, slp: 18.2, espn: 4429160 },
  stbrown: { name: "Amon-Ra St. Brown", short: "A. St. Brown", pos: "WR", team: "DET", opp: "vs CHI", pts: 18.64, slp: 17.92, espn: 4374302 },
  wilson: { name: "Garrett Wilson", short: "G. Wilson", pos: "WR", team: "NYJ", opp: "@ NE", pts: 14.86, slp: 14.12, espn: 4569618 },
  addison: { name: "Jordan Addison", short: "J. Addison", pos: "WR", team: "MIN", opp: "@ GB", pts: 11.58, slp: 11.95, espn: 4429205 },
  mcbride: { name: "Trey McBride", short: "T. McBride", pos: "TE", team: "ARI", opp: "vs SEA", pts: 14.27, slp: 14.73, espn: 4361307 },
  smith: { name: "DeVonta Smith", short: "D. Smith", pos: "WR", team: "PHI", opp: "vs NYG", pts: 12.74, slp: 12.21, espn: 4241478 },
  aubrey: { name: "Brandon Aubrey", short: "B. Aubrey", pos: "K", team: "DAL", opp: "@ WAS", pts: 9.41, slp: 9.1, espn: 3953687 },
  den: { name: "Denver Broncos", short: "Denver Broncos", pos: "DEF", team: "DEN", opp: "vs LV", pts: 8.12, slp: 7.6 },
  hou: { name: "Houston Texans", short: "Houston Texans", pos: "DEF", team: "HOU", opp: "vs IND", pts: 9.84, slp: 9.3 },
  spears: { name: "Tyjae Spears", short: "T. Spears", pos: "RB", team: "TEN", opp: "@ JAX", pts: 7.84, slp: 7.61, espn: 4428557 },

  tuten: { name: "Bhayshul Tuten", short: "B. Tuten", pos: "RB", team: "JAX", opp: "vs TEN", pts: 7.52, slp: 7.3, espn: 4882093 },

  mayfield: { name: "Baker Mayfield", short: "B. Mayfield", pos: "QB", team: "TB", opp: "vs CAR", pts: 19.56, slp: 18.88, espn: 3052587 },
  cook: { name: "James Cook", short: "J. Cook", pos: "RB", team: "BUF", opp: "@ MIA", pts: 16.42, slp: 16.05, espn: 4379399 },
  collins: { name: "Nico Collins", short: "N. Collins", pos: "WR", team: "HOU", opp: "vs IND", pts: 16.81, slp: 17.2, espn: 4258173 },
  jeudy: { name: "Jerry Jeudy", short: "J. Jeudy", pos: "WR", team: "CLE", opp: "vs BAL", pts: 9.24, slp: 9.61, espn: 4241463 },
  laporta: { name: "Sam LaPorta", short: "S. LaPorta", pos: "TE", team: "DET", opp: "vs CHI", pts: 11.18, slp: 10.74, espn: 4430027 },
  pollard: { name: "Tony Pollard", short: "T. Pollard", pos: "RB", team: "TEN", opp: "@ JAX", pts: 8.63, slp: 9.02, espn: 3916148 },
  dicker: { name: "Cameron Dicker", short: "C. Dicker", pos: "K", team: "LAC", opp: "vs KC", pts: 8.84, slp: 8.5, espn: 4362081 },
  pit: { name: "Pittsburgh Steelers", short: "Pittsburgh Steelers", pos: "DEF", team: "PIT", opp: "@ CIN", pts: 7.56, slp: 7.9 },
  coker: { name: "Jalen Coker", short: "J. Coker", pos: "WR", team: "CAR", opp: "@ TB", pts: 5.92, slp: 6.2, espn: 4695883 },
} satisfies Record<string, Player>;

type Id = keyof typeof P;
type Tag = "acquired" | "elevated" | "autodrop" | "autoadd";
type Slot = { slot: string; id: Id; tag?: Tag; replaces?: Id };

/* The trade: you send Wilson and Hubbard, you receive Achane. */
const SEND: Id[] = ["wilson", "hubbard"];
const RECEIVE: Id[] = ["achane"];

const ME_BEFORE: Id[] = ["hurts", "bijan", "hubbard", "stbrown", "wilson", "mcbride", "smith", "aubrey", "den"];
/* The same nine in slot order: QB, RB, RB, WR, WR, TE, FLEX, K, DEF. */
const BEST = ME_BEFORE;
const ME_AFTER: Slot[] = [
  { slot: "QB", id: "hurts" },
  { slot: "RB", id: "bijan" },
  { slot: "RB", id: "achane", tag: "acquired", replaces: "hubbard" },
  { slot: "WR", id: "stbrown" },
  { slot: "WR", id: "addison", tag: "elevated", replaces: "wilson" },
  { slot: "TE", id: "mcbride" },
  { slot: "FLEX", id: "smith" },
  { slot: "K", id: "aubrey" },
  { slot: "DEF", id: "den" },
];

const PARTNER_BEFORE: Id[] = ["mayfield", "achane", "cook", "collins", "jeudy", "laporta", "pollard", "dicker", "pit"];
/* TeamPanel.tsx pairs each new starter with a starter who lost his spot: Hubbard takes
   Achane's, and Wilson's arrival is what sends Pollard to the bench. */
const PARTNER_AFTER: Slot[] = [
  { slot: "QB", id: "mayfield" },
  { slot: "RB", id: "cook" },
  { slot: "RB", id: "hubbard", tag: "acquired", replaces: "achane" },
  { slot: "WR", id: "collins" },
  { slot: "WR", id: "wilson", tag: "acquired", replaces: "pollard" },
  { slot: "TE", id: "laporta" },
  { slot: "FLEX", id: "jeudy" },
  { slot: "K", id: "dicker" },
  { slot: "DEF", id: "pit" },
];

const sum = (ids: Id[]) => ids.reduce((s, id) => s + P[id].pts, 0);

type WeekTotals = { week: number; before: number; after: number };
type Side = { label: string; name: string; weeks: WeekTotals[]; moves: string };

/* Week 12 is summed from the lineups above. Weeks 13 and 14 are sample totals. */
const MINE: Side = {
  label: "You",
  name: ME,
  moves: "1 added",
  weeks: [
    { week: 12, before: sum(ME_BEFORE), after: sum(ME_AFTER.map((s) => s.id)) },
    { week: 13, before: 127.34, after: 129.5 },
    { week: 14, before: 132.08, after: 138.41 },
  ],
};
const THEIRS: Side = {
  label: "Trade partner",
  name: PARTNER,
  moves: "1 dropped",
  weeks: [
    { week: 12, before: sum(PARTNER_BEFORE), after: sum(PARTNER_AFTER.map((s) => s.id)) },
    { week: 13, before: 108.92, after: 116.85 },
    { week: 14, before: 119.44, after: 122.05 },
  ],
};

const total = (side: Side, key: "before" | "after") => side.weeks.reduce((s, w) => s + w[key], 0);
const delta = (side: Side) => total(side, "after") - total(side, "before");

/* ── ui.tsx ────────────────────────────────────────────────────────────── */

const fmt = (n: number) => n.toFixed(2);
const fmt1 = (n: number) => n.toFixed(1);
const signed = (n: number, digits = 2) => `${n > 0.004 ? "+" : n < -0.004 ? "−" : "±"}${Math.abs(n).toFixed(digits)}`;

/* Weekly projection tiers per position: strong, solid, thin. */
const TIERS: Record<string, [number, number, number]> = {
  QB: [22, 16, 12],
  RB: [16, 10.5, 7],
  WR: [16, 10.5, 7],
  TE: [12.5, 8, 5.5],
  K: [10, 8, 6],
  DEF: [10, 7, 5],
};

function tierColor(pos: string, pts: number) {
  const t = TIERS[pos];
  if (pts >= t[0]) return UP;
  if (pts >= t[1]) return "var(--ink)";
  if (pts >= t[2]) return "color-mix(in srgb, var(--ink) 72%, var(--ground))";
  return WARN;
}

function Delta({ value, digits = 2, className }: { value: number; digits?: number; className?: string }) {
  return (
    <span className={cn("tnum font-semibold", className)} style={{ color: value > 0.004 ? UP : value < -0.004 ? DOWN : "var(--muted)" }}>
      {signed(value, digits)}
    </span>
  );
}

const FLEX = ["RB", "WR", "TE"];

/** The slot pill: a tint of the position colour, or a three-way split for the flex. */
function SlotBadge({ slot, phone }: { slot: string; phone?: boolean }) {
  const bench = slot === "BN" || slot === "ADD";
  const background = bench
    ? "#283b72"
    : slot === "FLEX"
      ? `linear-gradient(135deg, ${FLEX.map(
          (p, i) => `color-mix(in srgb, ${POS_COLOR[p]} 32%, transparent) ${(i / 3) * 100}% ${((i + 1) / 3) * 100}%`,
        ).join(", ")})`
      : `color-mix(in srgb, ${POS_COLOR[slot]} 16%, transparent)`;
  return (
    <span
      className={cn("inline-flex h-7 shrink-0 items-center justify-center r-6 font-semibold tracking-wide", phone ? "w-9 t-10" : "w-11 t-11")}
      style={{ background, color: bench ? "var(--muted)" : slot === "FLEX" ? "var(--ink)" : POS_COLOR[slot] }}
    >
      {slot}
    </span>
  );
}

/**
 * The player's circle, ringed in his position colour as `PlayerAvatar` draws it.
 * A team defense has no headshot, so it shows the team's abbreviation.
 */
function PlayerAvatar({ id, size }: { id: Id; size: "sm" | "md" | "lg" }) {
  const p: Player = P[id];
  return (
    <span
      className={cn(
        "relative flex shrink-0 items-center justify-center overflow-hidden r-999 bg-[#283b72] font-semibold text-muted",
        size === "sm" && "h-6 w-6 t-8",
        size === "md" && "h-9 w-9 t-10",
        size === "lg" && "h-13 w-13",
      )}
    >
      {p.espn ? <Headshot league="nfl" id={p.espn} className="h-full w-full bg-[#283b72] [&>img]:origin-top [&>img]:scale-[1.15]" /> : p.team}
      <span
        className="absolute inset-0 r-999"
        style={{ boxShadow: `inset 0 0 0 calc(var(--px) * 1.5) color-mix(in srgb, ${POS_COLOR[p.pos]} 55%, transparent)` }}
      />
    </span>
  );
}

function TeamAvatar({ name, className }: { name: string; className?: string }) {
  return (
    <span className={cn("flex shrink-0 items-center justify-center r-999 bg-[#283b72] font-semibold text-muted", className)}>
      {name.slice(0, 1)}
    </span>
  );
}

function PosText({ pos }: { pos: string }) {
  return (
    <span className="font-semibold" style={{ color: POS_COLOR[pos] }}>
      {pos}
    </span>
  );
}

/* LogoMark.tsx: a flask in the shape of a football. Under 48 pixels the app uses the drawing with thicker glass. */
function LogoMark({ className, small }: { className?: string; small?: boolean }) {
  return <Image src={`/brand/lineup-lab/${small ? "logo-small" : "logo"}.svg`} alt="" width={200} height={200} unoptimized className={cn("shrink-0", className)} />;
}

function WordmarkArt({ className }: { className?: string }) {
  return <Image src="/brand/lineup-lab/wordmark.svg" alt="" width={886} height={114} unoptimized className={cn("w-auto shrink-0", className)} />;
}

const TradeIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M2 5h11M10 2l3 3-3 3M14 11H3M6 8l-3 3 3 3" />
  </svg>
);

/* ── Impact.tsx ────────────────────────────────────────────────────────── */

function Verdict() {
  const me = delta(MINE);
  const partner = delta(THEIRS);
  const text =
    me > 0.05 && partner > 0.05
      ? "Win-win on projections"
      : me > 0.05
        ? "Helps you, hurts them"
        : partner > 0.05
          ? "Helps them more than you"
          : me < -0.05 && partner < -0.05
            ? "Hurts both lineups"
            : "Roughly neutral";
  const color = me > 0.05 ? UP : me < -0.05 ? DOWN : "var(--muted)";
  return (
    <span
      className="r-999 px-3 py-1 t-12 font-semibold"
      style={{ color, background: me > 0.05 || me < -0.05 ? `color-mix(in srgb, ${color} 15%, transparent)` : "#283b72" }}
    >
      {text}
    </span>
  );
}

function ImpactCard({ side }: { side: Side }) {
  const d = delta(side);
  return (
    <div className="flex items-center gap-3 r-12 bg-raised px-4 py-3">
      <TeamAvatar name={side.name} className="h-9 w-9 t-14" />
      <div className="min-w-0 flex-1">
        <div className={cn(LABEL, "t-12")}>{side.label}</div>
        <div className="t-14 font-medium leading-snug">{side.name}</div>
      </div>
      <div className="text-right">
        <div className="tnum t-12 text-muted">
          {fmt1(total(side, "before"))} → <span className="text-ink">{fmt1(total(side, "after"))}</span>
        </div>
        <Delta value={d} digits={1} className="block t-22 leading-tight" />
        <div className="tnum t-11 text-[#aab6da]">{signed(d / side.weeks.length, 1)} / wk</div>
      </div>
    </div>
  );
}

/** A round step that splits `span` into about four gridlines. */
function niceStep(span: number) {
  const raw = span / 4;
  const mag = 10 ** Math.floor(Math.log10(raw));
  return ([1, 2, 2.5, 5, 10].find((m) => m * mag >= raw) ?? 10) * mag;
}

/** A bar from the zero line to its value, rounded only at its data end. */
function barPath(x: number, w: number, y0: number, y1: number) {
  const h = Math.abs(y1 - y0);
  const r = Math.min(3, w / 2, h);
  if (h < 0.5) return "";
  if (y1 < y0) return `M${x},${y0}V${y1 + r}Q${x},${y1} ${x + r},${y1}H${x + w - r}Q${x + w},${y1} ${x + w},${y1 + r}V${y0}Z`;
  return `M${x},${y0}V${y1 - r}Q${x},${y1} ${x + r},${y1}H${x + w - r}Q${x + w},${y1} ${x + w},${y1 - r}V${y0}Z`;
}

const ROWS = MINE.weeks.map((w, i) => ({
  week: w.week,
  you: w.after - w.before,
  them: THEIRS.weeks[i].after - THEIRS.weeks[i].before,
}));

/** The by-week chart, with the geometry of `WeekBars`. `width` is the plot's design width. */
function WeekBars({ width, phone }: { width: number; phone?: boolean }) {
  const values = ROWS.flatMap((r) => [r.you, r.them]);
  const lo0 = Math.min(0, ...values);
  const hi0 = Math.max(0, ...values);
  const step = niceStep(Math.max(hi0 - lo0, 2));
  const lo = Math.floor(lo0 / step) * step;
  const hi = Math.ceil(hi0 / step) * step || step;
  const ticks: number[] = [];
  for (let v = lo; v <= hi + 1e-9; v += step) ticks.push(Math.round(v * 100) / 100);

  const GUTTER = 34;
  const TOP = 8;
  const PLOT_H = 150;
  const LABELS = 22;
  const H = TOP + PLOT_H + LABELS;
  const colW = (width - GUTTER) / ROWS.length;
  const barW = Math.max(3, Math.min(16, (colW - 10) / 2));
  const y = (v: number) => TOP + ((hi - v) / (hi - lo)) * PLOT_H;
  const zero = y(0);
  const band = Math.min(colW - 4, barW * 2 + 28);
  const selected = ROWS.find((r) => r.week === WEEK) ?? ROWS[0];

  return (
    <div className="mt-5">
      <div className="mb-2 flex flex-wrap items-center gap-x-4 gap-y-1 t-11.5">
        <span className={cn("text-muted", phone && "w-full")}>Change in projected starting lineup, by week</span>
        <span className={cn("flex items-center gap-1.5", !phone && "ml-auto")}>
          <i className="inline-block h-2.5 w-2.5 r-3" style={{ background: YOU }} /> You
        </span>
        <span className="flex items-center gap-1.5">
          <i className="inline-block h-2.5 w-2.5 r-3" style={{ background: THEM }} /> {PARTNER}
        </span>
      </div>

      <svg viewBox={`0 0 ${width} ${H}`} className="block w-full overflow-visible">
        {ticks.map((t) => (
          <g key={t}>
            <line x1={GUTTER} x2={width} y1={y(t)} y2={y(t)} stroke="var(--line)" strokeWidth={t === 0 ? 1.5 : 1} strokeDasharray={t === 0 ? undefined : "2 4"} />
            <text x={GUTTER - 6} y={y(t)} dy="0.32em" textAnchor="end" fontSize="10" fill={FAINT} style={{ fontVariantNumeric: "tabular-nums" }}>
              {t > 0 ? `+${t}` : t === 0 ? "0" : `−${Math.abs(t)}`}
            </text>
          </g>
        ))}
        {ROWS.map((r, i) => {
          const cx = GUTTER + i * colW + colW / 2;
          const on = r.week === WEEK;
          return (
            <g key={r.week}>
              {on && <rect x={cx - band / 2} y={TOP - 4} width={band} height={PLOT_H + LABELS + 2} rx={8} fill="rgb(255 255 255 / 0.06)" />}
              <path d={barPath(cx - barW - 1, barW, zero, y(r.you))} fill={YOU} />
              <path d={barPath(cx + 1, barW, zero, y(r.them))} fill={THEM} />
              <text x={cx} y={TOP + PLOT_H + 15} textAnchor="middle" fontSize="10.5" fontWeight={on ? 700 : 500} fill={on ? "var(--ink)" : "var(--muted)"}>
                W{r.week}
              </text>
            </g>
          );
        })}
      </svg>

      <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-0.5 t-11.5 text-muted">
        <span className="font-semibold text-ink">Week {WEEK}</span>
        <span className="tnum">You {signed(selected.you, 1)}</span>
        <span className="tnum">
          {PARTNER} {signed(selected.them, 1)}
        </span>
        <span className={cn("text-[#aab6da]", phone && "w-full")}>Tap a week to see its lineups below.</span>
      </div>
    </div>
  );
}

function Impact({ width, phone }: { width: number; phone?: boolean }) {
  return (
    <div className={cn("r-16 bg-card p-4")}>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <h4 className={cn(TITLE, "t-19")}>
          Projected impact · Weeks {WEEKS[0]}–{WEEKS[WEEKS.length - 1]}
        </h4>
        <Verdict />
      </div>
      <div className={cn("grid gap-3", !phone && "grid-cols-2")}>
        <ImpactCard side={MINE} />
        <ImpactCard side={THEIRS} />
      </div>
      <WeekBars width={width} phone={phone} />
    </div>
  );
}

/* ── PlayerRow.tsx and TeamPanel.tsx ───────────────────────────────────── */

const TAG: Record<Tag, { label: string; color: string }> = {
  acquired: { label: "NEW", color: "var(--accent)" },
  elevated: { label: "▲ START", color: UP },
  autodrop: { label: "AUTO-DROP", color: DOWN },
  autoadd: { label: "AUTO-ADD", color: POS_COLOR.WR },
};

function Grip() {
  return (
    <span className="flex w-3 shrink-0 justify-center text-[#aab6da]">
      <svg viewBox="0 0 8 14" fill="currentColor" className="h-3.5 w-2">
        <circle cx="2" cy="2" r="1.3" />
        <circle cx="6" cy="2" r="1.3" />
        <circle cx="2" cy="7" r="1.3" />
        <circle cx="6" cy="7" r="1.3" />
        <circle cx="2" cy="12" r="1.3" />
        <circle cx="6" cy="12" r="1.3" />
      </svg>
    </span>
  );
}

type RowAction = "trade" | "more" | "keep";

/**
 * One roster row. `phone` is the layout the product uses under 640 pixels: a
 * narrower slot pill, the three-dot button, and Sleeper's number without its label.
 */
function PlayerRow({
  id,
  slot,
  tag,
  replaces,
  phone,
  action,
  dimmed,
  fixed,
  last,
}: Slot & { phone?: boolean; action: RowAction; dimmed?: boolean; fixed?: boolean; last?: boolean }) {
  const p = P[id];
  const diff = p.pts - p.slp;
  const old = replaces ? P[replaces] : null;
  return (
    <div
      className={cn("flex items-center py-2 pr-3", fixed ? "pl-3" : "pl-1.5", phone ? "gap-2" : "gap-3", !last && "border-b border-line/60", dimmed && "opacity-45")}
    >
      {!fixed && <Grip />}
      <SlotBadge slot={slot} phone={phone} />
      <PlayerAvatar id={id} size="md" />
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <span className="whitespace-nowrap t-14 font-medium">{p.name}</span>
          {tag && (
            <span
              className="shrink-0 whitespace-nowrap r-4 px-1.5 py-0.5 t-10 font-bold leading-[1.4] tracking-wider"
              style={{ color: TAG[tag].color, background: `color-mix(in srgb, ${TAG[tag].color} 15%, transparent)` }}
            >
              {TAG[tag].label}
            </span>
          )}
        </div>
        <div className="t-11.5 text-muted">
          <PosText pos={p.pos} /> {p.team}
          <span className="ml-1.5">{p.opp}</span>
        </div>
        {old && (
          <div className="t-11 text-[#aab6da]">
            replaces {old.short} ({fmt(old.pts)})
          </div>
        )}
      </div>

      {action === "trade" && (
        <span className="flex h-8 w-8 shrink-0 items-center justify-center r-999 border border-line/70 text-muted">
          <TradeIcon className="h-3.5 w-3.5" />
        </span>
      )}
      {action === "more" && (
        <span className="flex h-9 w-9 shrink-0 items-center justify-center r-999 border border-line/70 text-muted">
          <svg viewBox="0 0 16 16" fill="currentColor" className="h-4 w-4">
            <circle cx="3" cy="8" r="1.5" />
            <circle cx="8" cy="8" r="1.5" />
            <circle cx="13" cy="8" r="1.5" />
          </svg>
        </span>
      )}
      {action === "keep" && <span className="shrink-0 r-999 bg-[#283b72] px-3 py-1.5 t-11.5 font-semibold">Keep</span>}

      <div className={cn("shrink-0 text-right", phone ? "w-13" : "w-16")}>
        <div className="tnum t-14.5 font-semibold leading-snug" style={{ color: tierColor(p.pos, p.pts) }}>
          {fmt(p.pts)}
        </div>
        <div className="tnum whitespace-nowrap t-10.5 text-[#aab6da]">
          {!phone && "SLP "}
          {fmt(p.slp)}
          <span className="ml-0.5" style={{ color: diff > 0 ? UP : DOWN }}>
            {diff > 0 ? "▲" : "▼"}
          </span>
        </div>
      </div>
    </div>
  );
}

function PanelHeader({ side }: { side: Side }) {
  const w = side.weeks[0];
  return (
    <div className="flex items-center gap-3 border-b border-line px-4 py-3">
      <TeamAvatar name={side.name} className="h-10 w-10 t-14" />
      <div className="min-w-0 flex-1">
        <div className={cn(LABEL, "t-12")}>{side.label}</div>
        <div className="t-15 font-semibold leading-snug">{side.name}</div>
      </div>
      <div className="text-right">
        <div className="t-11 text-muted">Week {w.week} proj</div>
        <div className="tnum t-15 font-semibold leading-snug">
          <span className="text-[#aab6da]">{fmt(w.before)}</span>
          <span className="mx-1 text-[#aab6da]">→</span>
          {fmt(w.after)}
        </div>
        <Delta value={w.after - w.before} className="block t-12 leading-snug" />
      </div>
    </div>
  );
}

function RosterStrip({ side }: { side: Side }) {
  return (
    <div className="flex items-center justify-between gap-3 bg-raised px-4 py-2 t-12">
      <span>
        Roster <span className="tnum font-semibold">16/16</span>
      </span>
      <span className="text-muted">{side.moves} · rest-of-season moves</span>
    </div>
  );
}

function SectionTitle({ children }: { children: ReactNode }) {
  return <div className={cn(LABEL, "border-b border-line/60 px-4 pb-1.5 pt-4 t-12")}>{children}</div>;
}

function TeamPanel({ side, slots, phone }: { side: Side; slots: Slot[]; phone?: boolean }) {
  return (
    <div className={cn("min-w-0 overflow-hidden r-16 bg-card")}>
      <PanelHeader side={side} />
      <RosterStrip side={side} />
      <SectionTitle>Starters</SectionTitle>
      {slots.map((s, i) => (
        <PlayerRow key={s.id} {...s} phone={phone} action={phone ? "more" : "trade"} last={i === slots.length - 1} />
      ))}
    </div>
  );
}

/* ── the screens ───────────────────────────────────────────────────────── */

/** The impact panel as it stacks on a phone: both teams, the verdict, the week chart. */
export function LineupLabImpact() {
  return (
    <Surface
      w={420}
      brand="lineup-lab"
      label="Lineup Lab projected impact panel: both teams' projected lineup totals before and after a trade over weeks 12 to 14, a win-win verdict, and a bar chart of the change by week."
      className="bg-ground p-3"
    >
      <Impact width={364} phone />
    </Surface>
  );
}

function Pill({ children, on, className }: { children: ReactNode; on?: string; className?: string }) {
  return (
    <span className={cn("whitespace-nowrap r-999 px-3.5 py-1.5 t-12 font-semibold", on ?? "text-muted", className)}>{children}</span>
  );
}

function WeekSelect({ value }: { value: number }) {
  return (
    <span className={cn("flex items-center gap-2 r-8 bg-[#283b72] px-2 py-1.5 t-12 font-medium text-ink", RING)}>
      {value}
      <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-2.5 w-2.5">
        <path d="M2.5 4.5L6 8l3.5-3.5" />
      </svg>
    </span>
  );
}

/** The trade screen on a desk: range tabs, projection source, impact panel, both lineups. */
export function LineupLabImpactFull() {
  return (
    <Surface
      w={960}
      brand="lineup-lab"
      label="Lineup Lab trade screen: week range tabs, the projected impact panel with its by-week chart, and both teams' starting lineups after the trade with each player's projection."
      className="bg-ground"
    >
      <DeskHeader tab="Trade lab" />

      <div className="space-y-4 px-6 pb-6 pt-5">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <div className={cn("flex r-999 bg-raised p-1", RING)}>
              <Pill>This week</Pill>
              <Pill on="bg-accent text-accent-ink">Next 3 weeks</Pill>
              <Pill>Rest of reg. season</Pill>
              <Pill>Rest of season</Pill>
              <Pill>Playoffs</Pill>
            </div>
            <div className="flex items-center gap-1.5 t-12 text-muted">
              Wk <WeekSelect value={WEEKS[0]} /> to <WeekSelect value={WEEKS[WEEKS.length - 1]} />
            </div>
          </div>
        </div>

        <Impact width={880} />

        <div className="flex items-center justify-between pt-2">
          <h4 className={cn(TITLE, "t-19")}>Lineups after trade · Week {WEEK}</h4>
          <div className="flex items-center gap-1">
            {(["M7.5 2.5L4 6l3.5 3.5", "M4.5 2.5L8 6l-3.5 3.5"] as const).map((d, i) => (
              <span key={d} className={cn("flex h-8 w-8 items-center justify-center r-999 bg-card text-muted", RING, i === 0 && "opacity-30")}>
                <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="h-3 w-3">
                  <path d={d} />
                </svg>
              </span>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 items-start gap-4">
          <TeamPanel side={MINE} slots={ME_AFTER} />
          <TeamPanel side={THEIRS} slots={PARTNER_AFTER} />
        </div>
      </div>
    </Surface>
  );
}

function TradeChip({ id }: { id: Id }) {
  const p = P[id];
  return (
    <span className="flex items-center gap-2 r-999 bg-[#283b72] p-1 t-13">
      <PlayerAvatar id={id} size="sm" />
      <span className="whitespace-nowrap font-medium">{p.short}</span>
      <PosText pos={p.pos} />
      <span className="flex h-6 w-6 items-center justify-center text-muted">×</span>
    </span>
  );
}

function TradeSide({ title, subtitle, ids, clear }: { title: string; subtitle: string; ids: Id[]; clear?: boolean }) {
  return (
    <div className="min-w-0">
      {/* Only the first title line has to stay clear of the Reset button. */}
      <div className={cn("flex items-baseline gap-2", clear ? "mb-4.5 pr-24" : "mb-2")}>
        <span className={cn(LABEL, "t-12")}>{title}</span>
        <span className="t-11 text-[#aab6da]">{subtitle}</span>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        {ids.map((id) => (
          <TradeChip key={id} id={id} />
        ))}
        <span className="flex h-8 items-center gap-1.5 r-999 border border-dashed border-line px-3 t-13 text-muted">
          <span className="t-16 leading-none">+</span> Add player
        </span>
      </div>
    </div>
  );
}

/** A team's header and roster count over the one move the tool made to keep the roster legal. */
function MovePanel({ side, children }: { side: Side; children: ReactNode }) {
  return (
    <div className={cn("overflow-hidden r-16 bg-card")}>
      <PanelHeader side={side} />
      <RosterStrip side={side} />
      {children}
    </div>
  );
}

/** The trade bar, and under it the roster move each side needs once the trade is in. */
export function LineupLabTrade() {
  return (
    <Surface
      w={440}
      brand="lineup-lab"
      label="Lineup Lab trade bar: you send Garrett Wilson and Chuba Hubbard and receive De'Von Achane. Below, the open roster spot is filled with a waiver pickup and the trade partner's extra player is dropped."
      className="space-y-3 bg-ground p-3"
    >
      <div className={cn("relative r-16 bg-card p-4")}>
        <span className={cn("absolute right-3 top-3 flex items-center gap-1.5 r-999 bg-[#283b72] px-3 py-1.5 t-12 font-semibold", RING)}>
          <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-3.5 w-3.5">
            <path d="M2.5 8a5.5 5.5 0 1 0 1.7-4" />
            <path d="M2.5 2.5v3h3" />
          </svg>
          Reset
        </span>
        <div className="flex flex-col gap-4">
          <TradeSide title="You send" subtitle={`to ${PARTNER}`} ids={SEND} clear />
          <TradeSide title="You receive" subtitle={`from ${PARTNER}`} ids={RECEIVE} />
        </div>
      </div>

      <MovePanel side={MINE}>
        <PlayerRow id="tuten" slot="BN" tag="autoadd" phone action="more" fixed last />
      </MovePanel>
      <MovePanel side={THEIRS}>
        <PlayerRow id="coker" slot="BN" tag="autodrop" phone action="keep" dimmed fixed last />
      </MovePanel>
    </Surface>
  );
}

/* blend.ts: what each step added to Sleeper's number, in BLEND_LABEL's words. */
const BLEND: [string, number][] = [
  ["ESPN consensus", -0.26],
  ["Sportsbooks", 0.72],
  ["Game script", 0.27],
];

/** The player card with its projection breakdown: Sleeper's number, each adjustment, the result. */
export function LineupLabBlend() {
  const p = P.achane;
  return (
    <Surface
      w={400}
      brand="lineup-lab"
      label="Lineup Lab player card for De'Von Achane, week 12: Sleeper's projection of 18.20, adjusted by ESPN consensus, sportsbooks and game script to a Lineup Lab projection of 18.93."
      className="bg-[#060c20] pt-8"
    >
      <div className={cn("r-24 rounded-b-none bg-card", RING)}>
        <div className="flex items-center gap-3 border-b border-line px-5 pb-4 pt-5">
          <PlayerAvatar id="achane" size="lg" />
          <div className="min-w-0 flex-1">
            <div className="t-18 font-semibold leading-snug">{p.name}</div>
            <div className="t-12.5 text-muted">
              <PosText pos={p.pos} /> {p.team} · Week {WEEK} {p.opp}
            </div>
          </div>
          <div className="text-right">
            <div className="tnum t-20 font-semibold leading-snug">{fmt(p.pts)}</div>
            <div className="t-11 text-muted">proj pts</div>
          </div>
          <span className="-mr-1 flex h-9 w-9 shrink-0 items-center justify-center self-start text-muted">
            <svg viewBox="0 0 12 12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" className="h-3.5 w-3.5">
              <path d="M2.5 2.5l7 7M9.5 2.5l-7 7" />
            </svg>
          </span>
        </div>

        <div className="px-5 py-4">
          <div className={cn(LABEL, "mb-2 t-12")}>Week {WEEK} projection</div>
          <div className="grid grid-cols-[1fr_auto] gap-x-4 gap-y-1 t-13">
            <span className="text-muted">Sleeper</span>
            <span className="tnum text-right">{fmt(p.slp)}</span>
            {BLEND.map(([label, v]) => (
              <span key={label} className="contents">
                <span className="text-muted">{label}</span>
                <span className="tnum text-right" style={{ color: v > 0 ? UP : DOWN }}>
                  {signed(v)}
                </span>
              </span>
            ))}
          </div>
          <div className="mt-2 flex justify-between border-t border-line pt-2 t-13 font-semibold">
            <span>Lineup Lab</span>
            <span className="tnum">{fmt(p.pts)}</span>
          </div>
        </div>

        <div className="border-t border-line px-5 pb-4 pt-3">
          <div className="flex items-center justify-center gap-2 r-16 bg-accent/15 px-4 py-3 t-14 font-semibold text-accent">
            <TradeIcon className="h-3.5 w-3.5" />
            Undo this trade piece
          </div>
        </div>
      </div>
    </Surface>
  );
}

/* ── the week ahead: MyTeam.tsx ────────────────────────────────────────── */

/* power.ts: a result's standard deviation around a projection of x points, a + b * x. */
const SPREAD: Record<string, [number, number]> = { QB: [5.5, 0.1], RB: [2.8, 0.36], WR: [3.4, 0.35], TE: [3.3, 0.37], K: [4.7, 0], DEF: [3.9, 0.27] };
const variance = (id: Id) => {
  const [a, b] = SPREAD[P[id].pos];
  return (a + b * P[id].pts) ** 2;
};

/** The normal CDF (Abramowitz and Stegun 26.2.17). */
function phi(z: number): number {
  if (z < 0) return 1 - phi(-z);
  const t = 1 / (1 + 0.2316419 * z);
  const poly = t * (0.31938153 + t * (-0.356563782 + t * (1.781477937 + t * (-1.821255978 + t * 1.330274429))));
  return 1 - (Math.exp((-z * z) / 2) / Math.sqrt(2 * Math.PI)) * poly;
}

/* As set in Sleeper, Addison and Spears start; the two swaps bring in Wilson and Smith. */
const AS_SET: Id[] = ["hurts", "bijan", "hubbard", "stbrown", "addison", "mcbride", "spears", "aubrey", "den"];
const SWAPS: { slot: string; start: Id; over: Id; by: string }[] = [
  { slot: "FLEX", start: "smith", over: "spears", by: "Thu 8:15 p.m." },
  { slot: "WR", start: "wilson", over: "addison", by: "Sun 1:00 p.m." },
];
const PICKUP = { add: "hou" as Id, drop: "den" as Id, gain: P.hou.pts - P.den.pts, by: "Sun 1:00 p.m." };
const swapGain = (s: (typeof SWAPS)[number]) => P[s.start].pts - P[s.over].pts;
const SWAP_TOTAL = SWAPS.reduce((n, s) => n + swapGain(s), 0);

const winChance = (a: Id[], b: Id[]) => phi((sum(a) - sum(b)) / Math.sqrt([...a, ...b].reduce((v, id) => v + variance(id), 0)));
const WIN_SET = winChance(AS_SET, PARTNER_BEFORE);
const WIN_BEST = winChance(ME_BEFORE, PARTNER_BEFORE);
const pct = (x: number) => `${Math.round(x * 100)}%`;

/** A player named in a sentence: small headshot, then the name. */
function Who({ id, color }: { id: Id; color?: string }) {
  return (
    <span className="inline-flex items-center gap-1 whitespace-nowrap align-middle">
      <span className="relative h-5 w-5 shrink-0 overflow-hidden r-999 bg-[#283b72]">
        {"espn" in P[id] ? <Headshot league="nfl" id={(P[id] as Player).espn!} className="h-full w-full bg-[#283b72]" /> : <span className="flex h-full items-center justify-center t-8 font-bold text-muted">{P[id].team}</span>}
      </span>
      <span className="font-semibold" style={{ color }}>
        {P[id].short}
      </span>
    </span>
  );
}

function CardHead({ title, aside }: { title: ReactNode; aside?: ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-3">
      <h4 className={cn(TITLE, "t-19")}>{title}</h4>
      {aside}
    </div>
  );
}

function Step({ badge, gain, by, first, desk, children }: { badge: string; gain: number; by: string; first?: boolean; desk?: boolean; children: ReactNode }) {
  const note = (
    <span className={cn("whitespace-nowrap", first ? "font-semibold" : "text-muted")} style={first ? { color: WARN } : undefined}>
      {first && "locks next, "}by {by}
    </span>
  );
  const points = <span className={cn("tnum font-bold", desk ? "w-11 text-right t-14" : "t-14")} style={{ color: UP }}>{signed(gain, 1)}</span>;
  return (
    <div className={cn("flex gap-2.5 border-b border-line/60 py-2.5 last:border-b-0", desk ? "items-center px-4" : "items-start px-3")}>
      <SlotBadge slot={badge} phone={!desk} />
      <div className={cn("min-w-0 flex-1", desk && "flex items-center gap-3")}>
        <div className="flex-1 t-13 leading-[1.7]">{children}</div>
        <div className={cn("flex items-baseline gap-3 t-12", !desk && "mt-0.5")}>
          {desk ? (
            <>
              {note}
              {points}
            </>
          ) : (
            <>
              {points}
              {note}
            </>
          )}
        </div>
      </div>
    </div>
  );
}

/** The list the app opens on: every move worth making, soonest deadline first. */
function Moves({ desk }: { desk?: boolean }) {
  return (
    <div className="overflow-hidden r-16 bg-card">
      <CardHead
        title="Do this, in order"
        aside={
          <span className="tnum whitespace-nowrap t-12.5 font-semibold" style={{ color: UP }}>
            {signed(SWAP_TOTAL, 1)} pts from lineup swaps
          </span>
        }
      />
      {SWAPS.map((s, i) => (
        <Step key={s.start} badge={s.slot} gain={swapGain(s)} by={s.by} first={i === 0} desk={desk}>
          Start <Who id={s.start} /> over <Who id={s.over} />
        </Step>
      ))}
      <Step badge="ADD" gain={PICKUP.gain} by={PICKUP.by} desk={desk}>
        Add <Who id={PICKUP.add} />
        , drop <Who id={PICKUP.drop} color={DOWN} />
      </Step>
    </div>
  );
}

/** FieldBar.tsx: a win chance as field position, with yard lines every ten and midfield marked. */
function FieldBar({ win, slim }: { win: number; slim?: boolean }) {
  const at = win * 100;
  return (
    <span className={cn("relative block r-4 bg-[#283b72]", slim ? "h-2.5" : "h-5")}>
      <span className="absolute inset-y-0 left-0 rounded-l-[calc(var(--px)*4)] bg-accent" style={{ width: `${at}%` }} />
      {[10, 20, 30, 40, 50, 60, 70, 80, 90].map((yard) => (
        <span
          key={yard}
          className={cn("absolute top-0 w-[max(1px,var(--px))]", yard === 50 ? "h-full" : slim ? "h-0.75" : "h-1.5")}
          style={{ left: `${yard}%`, background: yard < at ? "color-mix(in srgb, var(--ground) 45%, transparent)" : "color-mix(in srgb, var(--ink) 38%, transparent)" }}
        />
      ))}
      <span
        className={cn("absolute top-1/2 -translate-x-1/2 -translate-y-1/2 r-999 bg-ink shadow-[0_0_0_calc(var(--px)*2)_var(--ground)]", slim ? "h-4 w-1.5" : "h-7 w-2")}
        style={{ left: `${at}%` }}
      />
    </span>
  );
}

function Tile({ label, value, unit, note, color, children }: { label: string; value: string; unit?: string; note: string; color?: string; children?: ReactNode }) {
  return (
    <div className="r-16 bg-card px-4 py-3.5">
      <div className={cn(LABEL, "t-12")}>{label}</div>
      <div className="mt-1.5 flex items-baseline gap-1.5">
        <span className={cn(TITLE, "tnum t-37")} style={{ color }}>
          {value}
        </span>
        {unit && <span className="t-11.5 text-muted">{unit}</span>}
      </div>
      {children}
      <div className="mt-1.5 t-11.5 text-muted">{note}</div>
    </div>
  );
}

function Tiles({ desk }: { desk?: boolean }) {
  const win = (
    <Tile label={`Week ${WEEK} · vs ${PARTNER}`} value={pct(WIN_SET)} unit="to win" color={UP} note={`${fmt1(sum(AS_SET))} to ${fmt1(sum(PARTNER_BEFORE))} as set · ${pct(WIN_BEST)} if both set their best`}>
      <div className="mb-2.5 mt-3">
        <FieldBar win={WIN_SET} slim />
      </div>
    </Tile>
  );
  const two = (
    <>
      <Tile label={`Week ${WEEK} projection`} value={fmt1(sum(ME_BEFORE))} note="2nd of 10 this week" />
      <Tile label="Rest of season" value="133.0" unit="a week" color={UP} note={`2nd of 10 · Weeks ${WEEK}–17`} />
    </>
  );
  return desk ? (
    <div className="grid grid-cols-3 gap-3">
      {two}
      {win}
    </div>
  ) : (
    <div className="space-y-2.5">
      <div className="grid grid-cols-2 gap-2.5">{two}</div>
      {win}
    </div>
  );
}

function YouChip() {
  return <span className="shrink-0 r-4 bg-accent/20 px-1.5 py-0.5 t-10 font-bold leading-[1.4] text-accent">YOU</span>;
}

function TeamCard({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-3 r-16 bg-card px-4 py-3", className)}>
      <TeamAvatar name={ME} className="h-11 w-11 t-18" />
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <span className={cn(TITLE, "t-22")}>{ME}</span>
          <YouChip />
        </div>
        <div className="mt-1 t-12 text-muted">8-3 · 2nd seed · 1402.6 points for</div>
      </div>
      <Caret />
    </div>
  );
}

const Caret = () => (
  <svg viewBox="0 0 12 12" fill="currentColor" className="h-3 w-3 shrink-0 text-muted">
    <path d="M2 4h8L6 8.5z" />
  </svg>
);

/* TabBar.tsx: the app's own icons, on a 24 grid. */
const TABS: { short: string; label: string; d: string }[] = [
  { short: "Team", label: "My team", d: "M4 6.5l1.8 1.8L9 5M13 6.5h7M4.5 12.5H20M4.5 18.5H20" },
  { short: "Matchup", label: "Matchup", d: "M12 4v16M8.5 8L4 12l4.5 4M15.5 8L20 12l-4.5 4" },
  { short: "Trade", label: "Trade lab", d: "M4 8.5h14.5M15 5l3.5 3.5L15 12M20 15.5H5.5M9 12l-3.5 3.5L9 19" },
  { short: "Players", label: "Player rankings", d: "M12 11.5a3.75 3.75 0 1 0 0-7.5 3.75 3.75 0 0 0 0 7.5zM4.5 20c.6-3.4 3.6-5.2 7.5-5.2s6.9 1.8 7.5 5.2" },
  { short: "Power", label: "Power rankings", d: "M5 20v-6M12 20V4.5M19 20V10" },
  { short: "History", label: "Trade history", d: "M4.5 12a7.5 7.5 0 1 0 2.4-5.5L4.5 8.7M4.5 4.5v4.2h4.2M12 8v4.3l2.8 1.7" },
];

const TabIcon = ({ d, className }: { d: string; className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d={d} />
  </svg>
);

function PhoneTabs({ on }: { on: string }) {
  return (
    <div className="flex border-t border-line bg-ground px-2 pb-3">
      {TABS.map((t) => (
        <span key={t.short} className={cn("flex flex-1 flex-col items-center gap-1 pt-1.5 t-11 font-semibold leading-[1.2]", t.short === on ? "text-accent" : "text-muted")}>
          <span className={cn("flex h-7.5 w-13 items-center justify-center r-999", t.short === on && "bg-accent/20")}>
            <TabIcon d={t.d} className="h-5.5 w-5.5" />
          </span>
          {t.short}
        </span>
      ))}
    </div>
  );
}

const Gear = () => (
  <span className="flex h-10 w-10 shrink-0 items-center justify-center r-999 bg-raised text-secondary">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
      <circle cx="12" cy="12" r="3.2" />
      <path d="M12 3.5l1.2 2.6 2.8-.6 1.1 2.4 2.7 1-.5 2.8 1.9 2.1-2.1 1.9.2 2.8-2.8.6-1.4 2.4-2.7-.9-2.6 1.2-1.7-2.3-2.8-.3-.1-2.8L3 14.6l1.5-2.4L3.9 9.4l2.7-.8.8-2.7 2.8.3z" />
    </svg>
  </span>
);

function LeagueChip({ desk }: { desk?: boolean }) {
  return (
    <span className="flex items-center gap-2.5 r-14 bg-raised px-2.5 py-1.5">
      <TeamAvatar name={LEAGUE} className="h-7 w-7 t-12" />
      <span className="leading-tight">
        <span className="block t-13 font-semibold">{LEAGUE}</span>
        <span className="block t-11 text-muted">
          {desk && "10 teams · "}PPR · Week {WEEK}
        </span>
      </span>
      <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="ml-1 h-3 w-3 text-secondary">
        <path d="M2.5 4.5L6 8l3.5-3.5" />
      </svg>
    </span>
  );
}

function PhoneHeader() {
  return (
    <div className="flex items-center gap-3 border-b border-line px-4 py-2.5">
      <LogoMark small className="h-9 w-9" />
      <span className="ml-auto" />
      <LeagueChip />
      <Gear />
    </div>
  );
}

/** The header and the tabs along the top, as the app sets them on a desk. */
function DeskHeader({ tab }: { tab: string }) {
  return (
    <>
      <div className="flex h-15 items-center gap-2.5 border-b border-line px-6">
        <LogoMark small className="h-9 w-9" />
        <WordmarkArt className="h-4.5" />
        <div className="ml-auto flex items-center gap-3">
          <LeagueChip desk />
          <Gear />
        </div>
      </div>
      <div className="mx-6 mt-4 flex border-b border-line">
        {TABS.map((t) => (
          <span key={t.label} className={cn("relative flex items-center gap-2 whitespace-nowrap px-3 py-3 t-13.5 font-semibold", t.label === tab ? "text-accent" : "text-muted")}>
            <TabIcon d={t.d} className="h-4.5 w-4.5" />
            {t.label}
            {t.label === tab && <span className="absolute inset-x-0 bottom-0 h-0.75 bg-accent" />}
          </span>
        ))}
      </div>
    </>
  );
}

const SLOTS = ["QB", "RB", "RB", "WR", "WR", "TE", "FLEX", "K", "DEF"];

/** One row of the best lineup: slot, player, who he plays and what he is projected for. */
function LineupRow({ id, slot, desk }: { id: Id; slot: string; desk?: boolean }) {
  const p = P[id];
  return (
    <div className={cn("flex items-center gap-2.5 border-b border-line/60 last:border-b-0", desk ? "px-4 py-2" : "px-3 py-2")}>
      <SlotBadge slot={slot} phone={!desk} />
      <PlayerAvatar id={id} size="md" />
      <div className="min-w-0 flex-1">
        <div className="whitespace-nowrap t-13.5 font-semibold">{p.short}</div>
        <div className="t-11.5 text-muted">
          <PosText pos={p.pos} /> {p.team} · {p.opp}
        </div>
      </div>
      <span className="tnum t-14.5 font-semibold" style={{ color: tierColor(p.pos, p.pts) }}>
        {fmt1(p.pts)}
      </span>
    </div>
  );
}

/** My team on a phone, down to the top of the best lineup. */
export function LineupLabMoves() {
  return (
    <Surface
      w={400}
      brand="lineup-lab"
      label={`Lineup Lab on a phone: a list headed Do this, in order, with two lineup swaps and a pickup, each with the points it adds and its deadline. Below it, the week ${WEEK} projection and a ${pct(WIN_SET)} chance to win drawn as field position.`}
      className="bg-ground"
    >
      <PhoneHeader />
      <div className="space-y-2.5 px-3 pb-3 pt-3">
        <TeamCard />
        <Moves />
        <Tiles />
      </div>
      <PhoneTabs on="Team" />
    </Surface>
  );
}

/** Points a week from each position's starters, against the league. MyTeam.tsx, "Where you're strong". */
const STRONG: { pos: string; value: number; league: number; rank: string }[] = [
  { pos: "QB", value: 21.2, league: 19.6, rank: "3rd" },
  { pos: "RB", value: 38.9, league: 40.3, rank: "6th" },
  { pos: "WR", value: 52.4, league: 46.1, rank: "2nd" },
  { pos: "TE", value: 14.1, league: 11.2, rank: "1st" },
];

/** My team on a desk: the list, the tiles, the best lineup and where the roster is strong. */
export function LineupLabMovesFull() {
  return (
    <Surface
      w={960}
      brand="lineup-lab"
      label="Lineup Lab's My team screen: the ordered list of moves for the week, the projection and win chance tiles, the best lineup and how each position ranks in the league."
      className="bg-ground"
    >
      <DeskHeader tab="My team" />
      <div className="space-y-4 px-6 pb-6 pt-5">
        <TeamCard className="w-84" />
        <Moves desk />
        <Tiles desk />
        <div className="grid grid-cols-[minmax(0,13fr)_minmax(0,10fr)] items-start gap-4">
          <div className="overflow-hidden r-16 bg-card">
            <CardHead title={<>Best lineup <span className="text-muted">Week {WEEK}</span></>} aside={<span className="tnum t-14 font-bold">{fmt1(sum(ME_BEFORE))}</span>} />
            {BEST.map((id, i) => (
              <LineupRow key={id} id={id} slot={SLOTS[i]} desk />
            ))}
          </div>
          <div className="overflow-hidden r-16 bg-card">
            <CardHead title="Where you're strong" aside={<span className="t-12 font-semibold text-accent">Power rankings →</span>} />
            <div className="space-y-3.5 px-4 py-4">
              {STRONG.map((r) => {
                const max = r.league * 1.35;
                const color = r.rank === "6th" ? "#c3cde9" : UP;
                return (
                  <div key={r.pos} className="grid grid-cols-[calc(var(--px)*26)_minmax(0,1fr)_calc(var(--px)*34)_calc(var(--px)*28)] items-center gap-2.5 t-13">
                    <PosText pos={r.pos} />
                    <span className="relative h-2 r-999 bg-[#283b72]">
                      <span className="absolute inset-y-0 left-0 r-999" style={{ width: `${(r.value / max) * 100}%`, background: color }} />
                      <span className="absolute -inset-y-1 w-[max(1px,var(--px))] bg-muted" style={{ left: `${(r.league / max) * 100}%` }} />
                    </span>
                    <span className="tnum text-right font-semibold">{fmt1(r.value)}</span>
                    <span className="tnum text-right t-12 font-semibold" style={{ color }}>
                      {r.rank}
                    </span>
                  </div>
                );
              })}
            </div>
            <p className="border-t border-line/60 px-4 py-3 t-11.5 leading-[1.5] text-muted">
              Projected points a week from the players each position starts, rest of season. The tick is the league average.
            </p>
          </div>
        </div>
      </div>
    </Surface>
  );
}

/* ── Matchup.tsx ───────────────────────────────────────────────────────── */

/* Sunday afternoon: PHI played on Thursday, the one o'clock games are under way, the rest are to come. `left` is the share still to play. */
const CLOCK: Record<string, { label: string; left: number }> = {
  PHI: { label: "Final", left: 0 },
  ATL: { label: "Q3 8:40", left: (8 + 40 / 60 + 15) / 60 },
  CAR: { label: "Q3 4:12", left: (4 + 12 / 60 + 15) / 60 },
  TB: { label: "Q3 4:12", left: (4 + 12 / 60 + 15) / 60 },
  DET: { label: "Q3 11:05", left: (11 + 5 / 60 + 15) / 60 },
  NYJ: { label: "Q3 6:30", left: (6.5 + 15) / 60 },
  MIA: { label: "Q3 2:51", left: (2 + 51 / 60 + 15) / 60 },
  BUF: { label: "Q3 2:51", left: (2 + 51 / 60 + 15) / 60 },
  HOU: { label: "Q3 9:18", left: (9.3 + 15) / 60 },
  CLE: { label: "Q3 7:44", left: (7 + 44 / 60 + 15) / 60 },
  TEN: { label: "Q3 5:09", left: (5.15 + 15) / 60 },
  PIT: { label: "Q3 3:20", left: (3 + 20 / 60 + 15) / 60 },
  ARI: { label: "Sun 4:05 p.m.", left: 1 },
  DEN: { label: "Sun 4:05 p.m.", left: 1 },
  DAL: { label: "Sun 4:25 p.m.", left: 1 },
  LAC: { label: "Sun 8:20 p.m.", left: 1 },
};
const ACTUAL: Partial<Record<Id, number>> = {
  hurts: 24.6, bijan: 15.3, hubbard: 6.8, stbrown: 13.4, wilson: 11.2, smith: 14.9,
  mayfield: 13.1, cook: 9.7, achane: 14.2, collins: 12.5, jeudy: 4.6, laporta: 7.3, pollard: 5.1, pit: 7,
};
const scoredBy = (id: Id) => ACTUAL[id] ?? 0;
const leftOf = (id: Id) => CLOCK[P[id].team].left;
/** liveMatchup.ts: points so far plus the projection for the part of his game still to play. A defense leans from one to the other. */
const paceOf = (id: Id) => scoredBy(id) * (P[id].pos === "DEF" ? 1 - leftOf(id) : 1) + P[id].pts * leftOf(id);
const THEM_SET: Id[] = ["mayfield", "achane", "cook", "collins", "jeudy", "laporta", "pollard", "dicker", "pit"];
const liveSum = (ids: Id[], of: (id: Id) => number) => ids.reduce((n, id) => n + of(id), 0);

function MatchupScore({ name, ids, me }: { name: string; ids: Id[]; me?: boolean }) {
  const toCome = ids.filter((id) => leftOf(id) === 1).length;
  return (
    <div className={cn("flex flex-col gap-2", !me && "items-end text-right")}>
      <TeamAvatar name={name} className="h-9 w-9 t-15" />
      <div>
        <div className={cn("t-14 font-bold leading-snug", me && "text-accent")}>{name}</div>
        <div className="t-11 text-muted">{me ? "8-3 · 2 seed" : "5-6 · 7 seed"}</div>
      </div>
      <div className={cn(TITLE, "tnum t-48")}>{fmt1(liveSum(ids, scoredBy))}</div>
      <div className="t-11.5 text-muted">
        Proj <span className="tnum font-semibold text-ink">{fmt1(liveSum(ids, paceOf))}</span> · {toCome} left to play
      </div>
    </div>
  );
}

function MatchupCell({ id, right }: { id: Id; right?: boolean }) {
  const p = P[id];
  const c = CLOCK[p.team];
  return (
    <div className={cn("min-w-0", right && "text-right")}>
      <div className={cn("flex items-center gap-2", right && "flex-row-reverse")}>
        <PlayerAvatar id={id} size="sm" />
        <span className={cn("tnum t-14 font-bold", c.left === 1 && "text-muted")}>{fmt1(scoredBy(id))}</span>
        <span className="tnum t-10.5 text-muted">{fmt1(paceOf(id))}</span>
      </div>
      <div className="mt-1 whitespace-nowrap t-12.5 font-semibold leading-tight">{p.short}</div>
      <div className="mt-0.5 whitespace-nowrap t-10.5 text-muted">
        <PosText pos={p.pos} /> {p.team} · <span style={{ color: c.left > 0 && c.left < 1 ? UP : undefined }}>{c.label}</span>
      </div>
    </div>
  );
}

/** The week's game on a Sunday afternoon. */
export function LineupLabMatchup() {
  const mine = BEST;
  const spread = Math.sqrt([...mine, ...THEM_SET].reduce((v, id) => v + variance(id) * leftOf(id), 0));
  const win = phi((liveSum(mine, paceOf) - liveSum(THEM_SET, paceOf)) / spread);
  return (
    <Surface
      w={420}
      brand="lineup-lab"
      label={`Lineup Lab's live matchup: ${ME} against ${PARTNER} on a Sunday afternoon, both scores with projected finishes, a ${pct(win)} win chance drawn as field position, and each starter's points and game clock.`}
      className="space-y-3 bg-ground p-3"
    >
      <div className="overflow-hidden r-16 bg-card">
        <div className="border-b border-line px-4 py-2 text-center t-12 font-semibold text-muted">Week {WEEK}</div>
        <div className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] gap-3 px-4 py-4">
          <MatchupScore name={ME} ids={mine} me />
          <span className="self-center t-12 font-semibold text-muted">vs</span>
          <MatchupScore name={PARTNER} ids={THEM_SET} />
        </div>
        <div className="px-4 pb-4">
          <FieldBar win={win} />
          <div className="mt-3 flex justify-between t-13 font-semibold">
            <span className="tnum text-accent">{pct(win)} to win</span>
            <span className="tnum text-muted">{100 - Math.round(win * 100)}%</span>
          </div>
        </div>
      </div>
      <div className="overflow-hidden r-16 bg-card">
        <div className="flex justify-between border-b border-line px-3 py-2 t-12 font-semibold text-muted">
          <span>Starters</span>
          <span>pts · proj</span>
        </div>
        {mine.map((id, i) => (
          <div key={id} className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-2 border-b border-line/60 px-3 py-2 last:border-b-0">
            <MatchupCell id={id} />
            <SlotBadge slot={SLOTS[i]} phone />
            <MatchupCell id={THEM_SET[i]} right />
          </div>
        ))}
      </div>
    </Surface>
  );
}

/* ── Rankings.tsx ──────────────────────────────────────────────────────── */

type Tier = "Favorite" | "Contender" | "Bubble" | "Longshot";
const TIER_COLOR: Record<Tier, string> = { Favorite: UP, Contender: "#a9f0d0", Bubble: "#c3cde9", Longshot: FAINT };
/* Six of ten make the playoffs, so that column adds up to 600 and the titles to 100. */
const POWER: { name: string; record: string; tier: Tier; pts: number; playoffs: number; title: number }[] = [
  { name: "Fourth & Short", record: "9-2", tier: "Favorite", pts: 134.8, playoffs: 99, title: 25 },
  { name: ME, record: "8-3", tier: "Favorite", pts: 131.6, playoffs: 97, title: 20 },
  { name: "Audible Kings", record: "8-3", tier: "Contender", pts: 129.9, playoffs: 93, title: 17 },
  { name: "Pylon Cam", record: "7-4", tier: "Contender", pts: 126.4, playoffs: 84, title: 12 },
  { name: "Red Zone Regulars", record: "6-5", tier: "Contender", pts: 125.1, playoffs: 78, title: 10 },
  { name: "Play Action Pals", record: "5-6", tier: "Bubble", pts: 122.7, playoffs: 58, title: 6 },
  { name: PARTNER, record: "5-6", tier: "Bubble", pts: 120.8, playoffs: 45, title: 5 },
  { name: "Two Minute Drill", record: "3-8", tier: "Bubble", pts: 118.2, playoffs: 29, title: 3 },
  { name: "Flea Flickers", record: "3-8", tier: "Longshot", pts: 115.9, playoffs: 14, title: 2 },
  { name: "Punt Team", record: "1-10", tier: "Longshot", pts: 111.6, playoffs: 3, title: 0 },
];

export function LineupLabPower() {
  const cols = "grid grid-cols-[calc(var(--px)*18)_minmax(0,1fr)_calc(var(--px)*46)_calc(var(--px)*56)_calc(var(--px)*36)] items-center gap-2 px-3";
  return (
    <Surface
      w={440}
      brand="lineup-lab"
      label="Lineup Lab power rankings: ten teams with their record, tier, simulated points a week, and chances of making the playoffs and winning the title. Turf Monsters are second with a 20% title chance."
      className="bg-ground px-3 pb-3 pt-4"
    >
      <h4 className={cn(TITLE, "px-1 t-26")}>Power rankings</h4>
      <p className="mt-2 px-1 t-12.5 leading-[1.5] text-muted">Rest of season, Weeks {WEEK}–17, from 10,000 simulated seasons on Lineup Lab projections.</p>
      <div className="mt-3 r-12 bg-card px-4 py-2.5 t-13">
        You&apos;re <span className="font-bold text-accent">2nd</span> of 10, <span className="font-semibold">97%</span> to make the playoffs, <span className="font-semibold">20%</span> to win it
      </div>
      <div className="mt-3 overflow-hidden r-16 bg-card">
        <div className={cn(cols, "border-b border-line py-2.5 t-11.5 font-semibold text-muted")}>
          <span>#</span>
          <span>Team</span>
          <span className="whitespace-nowrap text-right">Pts / wk</span>
          <span className="text-right">Playoffs</span>
          <span className="text-right">Title</span>
        </div>
        {POWER.map((t, i) => (
          <div key={t.name} className={cn(cols, "border-b border-line py-2.5 last:border-b-0", t.name === ME && "bg-accent/8")}>
            <span className="tnum t-15 font-bold" style={{ color: TIER_COLOR[t.tier] }}>
              {i + 1}
            </span>
            <span className="flex min-w-0 items-center gap-2">
              <TeamAvatar name={t.name} className="h-7 w-7 t-12" />
              <span className="min-w-0">
                <span className="flex items-center gap-1.5 whitespace-nowrap t-13 font-semibold leading-snug">
                  {t.name}
                  {t.name === ME && <YouChip />}
                </span>
                <span className="block t-11 text-muted">
                  {t.record} · <span style={{ color: TIER_COLOR[t.tier] }}>{t.tier}</span>
                </span>
              </span>
            </span>
            <span className="tnum text-right t-13.5 font-semibold">{fmt1(t.pts)}</span>
            <span className="tnum text-right t-13.5 font-semibold">{t.playoffs}%</span>
            <span className="tnum text-right t-13.5 font-semibold">{t.title}%</span>
          </div>
        ))}
      </div>
    </Surface>
  );
}

/* ── TradeHistory.tsx, graded on dynasty value ─────────────────────────── */

type Asset = { id?: Id; pick?: string; round?: number; sub: string; then: number; now: number };
const DEAL: { team: string; gets: Asset[] }[] = [
  {
    team: ME,
    gets: [
      { id: "coker", sub: "61.4 pts in 7 since", then: 610, now: 1480 },
      { pick: "2027 1st", round: 1, sub: "Audible Kings's own pick", then: 3120, now: 3650 },
      { pick: "2028 2nd", round: 2, sub: "Audible Kings's own pick", then: 640, now: 690 },
    ],
  },
  { team: "Audible Kings", gets: [{ id: "collins", sub: "98.7 pts in 7 since", then: 5210, now: 4860 }] },
];
const haul = (i: number, key: "then" | "now") => DEAL[i].gets.reduce((n, g) => n + g[key], 0);
const whole = (n: number) => Math.abs(n).toLocaleString("en-US");
const plus = (n: number) => `${n > 0 ? "+" : "−"}${whole(n)}`;

export function LineupLabDynasty() {
  const thenNet = haul(0, "then") - haul(1, "then");
  const nowNet = haul(0, "now") - haul(1, "now");
  return (
    <Surface
      w={420}
      brand="lineup-lab"
      label={`A graded dynasty trade in Lineup Lab: Audible Kings had the better deal on the day by ${whole(thenNet)}, and Turf Monsters are ahead now by ${whole(nowNet)}, with two draft picks priced alongside the players.`}
      className="bg-ground p-3"
    >
      <div className="r-16 bg-card p-4">
        <div className="flex items-center justify-between t-12 font-semibold text-muted">
          <span>Oct 6 · Week 5</span>
          <span className="r-999 px-2.5 py-1 t-11" style={{ color: WARN, background: `color-mix(in srgb, ${WARN} 15%, transparent)` }}>
            Turned around
          </span>
        </div>
        <h4 className={cn(TITLE, "mt-2 t-21 leading-[1.1]")}>
          {ME} has turned it around on {DEAL[1].team}
        </h4>
        <p className="mt-2 t-12.5 leading-[1.55] text-secondary">
          {DEAL[1].team} had the better deal on the day (+{whole(thenNet)}); {ME} is ahead now (+{whole(nowNet)}).
        </p>
        <div className="mt-3 grid grid-cols-2 gap-2">
          {[
            ["On the day", DEAL[1].team, thenNet],
            ["As it stands", ME, nowNet],
          ].map(([label, team, net]) => (
            <div key={label as string} className="r-12 bg-raised px-3 py-2.5">
              <div className="t-11.5 text-muted">{label}</div>
              <div className="mt-0.5 whitespace-nowrap t-13 font-semibold">
                {team} <span style={{ color: UP }}>+{whole(net as number)}</span>
              </div>
            </div>
          ))}
        </div>
        {DEAL.map((side, i) => {
          const net = i ? -nowNet : nowNet;
          const color = net > 0 ? UP : DOWN;
          return (
            <div key={side.team} className="mt-2.5 r-12 px-3 py-3" style={{ background: `color-mix(in srgb, ${color} ${net > 0 ? 7 : 3}%, var(--raised))`, boxShadow: `inset calc(var(--px)*3) 0 0 ${color}` }}>
              <div className="flex items-center gap-2">
                <TeamAvatar name={side.team} className="h-6 w-6 t-10" />
                <span className="min-w-0 flex-1">
                  <span className="flex items-center gap-1.5 t-13.5 font-semibold leading-snug">
                    <span className="h-2 w-2 r-999" style={{ background: i ? THEM : YOU }} />
                    {side.team}
                  </span>
                  <span className="tnum block t-10.5 text-muted">on the day {plus(i ? -thenNet : thenNet)}</span>
                </span>
                <span className="text-right leading-tight" style={{ color }}>
                  <span className="block t-10 font-bold">{net > 0 ? "Winning" : "Losing"}</span>
                  <span className="tnum block t-15 font-bold">{plus(net)}</span>
                </span>
              </div>
              <div className="mt-2 t-12 font-semibold text-muted">Got</div>
              {side.gets.map((g) => {
                const move = g.now - g.then;
                return (
                  <div key={g.id ?? g.pick} className="mt-1.5 flex items-center gap-2">
                    {g.id ? (
                      <PlayerAvatar id={g.id} size="sm" />
                    ) : (
                      <span className={cn("flex h-6 w-6 shrink-0 items-center justify-center r-999 bg-[#283b72] t-14", TITLE, RING)}>{g.round}</span>
                    )}
                    <span className="min-w-0 flex-1 leading-snug">
                      <span className="block t-12.5">
                        {g.id ? P[g.id].short : g.pick} {g.id && <span className="t-10.5"><PosText pos={P[g.id].pos} /></span>}
                      </span>
                      <span className="tnum block t-10.5 text-muted">{g.sub}</span>
                    </span>
                    <span className="tnum text-right t-11 leading-tight text-muted">
                      then {whole(g.then)}
                      <span className="block font-semibold" style={{ color: move >= 400 ? UP : move <= -400 ? DOWN : "var(--ink)" }}>
                        now {whole(g.now)}
                      </span>
                    </span>
                  </div>
                );
              })}
            </div>
          );
        })}
      </div>
    </Surface>
  );
}


/** The mark over the wordmark, with the line its landing page opens on. */
export function LineupLabMark() {
  return (
    <Surface w={400} brand="lineup-lab" label="The Lineup Lab logo: a flask in the shape of a football, over the Lineup Lab wordmark with a football's laces for the I." className="bg-ground">
      <div className="flex flex-col items-center px-6 py-14">
        <LogoMark className="h-44 w-44" />
        <WordmarkArt className="mt-5 h-9" />
        <p className={cn(TITLE, "mt-8 t-32")}>
          Set your <span className="text-accent">best lineup.</span>
        </p>
      </div>
    </Surface>
  );
}

export const SURFACES: SurfaceDef[] = [
  {
    id: "lineup-lab-moves",
    title: "This week's moves",
    caption:
      "What to do this week, top to bottom: who to start over whom, then the best pickup, each with the points it adds and the kickoff it has to beat. Below it are the projection, the win chance as field position and the best lineup the roster can field.",
    tile: LineupLabMoves,
    full: LineupLabMovesFull,
  },
  {
    id: "lineup-lab-impact",
    title: "Trade lab",
    caption:
      "What a trade does to both starting lineups over the weeks you pick, with the change drawn week by week. Each total is the best legal lineup for that week, solved before and after the trade.",
    tile: LineupLabImpact,
    full: LineupLabImpactFull,
  },
  {
    id: "lineup-lab-matchup",
    title: "Live matchup",
    caption:
      "The week's game while it is being played. Each starter shows his points and his projected finish, and the win chance firms up as games end.",
    tile: LineupLabMatchup,
  },
  {
    id: "lineup-lab-power",
    title: "Power rankings",
    caption:
      "Every team's season played out 10,000 times, injuries included. Points a week is the average simulated score, so depth counts as well as the starting nine.",
    tile: LineupLabPower,
  },
  {
    id: "lineup-lab-dynasty",
    title: "Trade history, dynasty",
    caption:
      "A dynasty trade graded twice on market value, draft picks included: what each side got on the day, and what it is worth now.",
    tile: LineupLabDynasty,
  },
  {
    id: "lineup-lab-trade",
    title: "Trade builder",
    caption:
      "The players going each way, and the move each roster then needs. An open spot is filled with the best pickup and an extra player is cut where it costs the rest-of-season lineups least.",
    tile: LineupLabTrade,
  },
  {
    id: "lineup-lab-blend",
    title: "Projection blend",
    caption:
      "How one player's Lineup Lab projection is built from Sleeper's. ESPN's projection is averaged in, sportsbook props set the stats they price, and the game's line adjusts the rest.",
    tile: LineupLabBlend,
  },
  {
    id: "lineup-lab-mark",
    title: "Lineup Lab mark",
    caption: "A flask in the shape of a football, and a wordmark with the laces for its I.",
    tile: LineupLabMark,
  },
];
