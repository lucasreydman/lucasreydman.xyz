import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import {
  COMPARE,
  COMPARE_LINES,
  type Line,
  NIGHT,
  NIGHT_LINES,
  PLAYER,
  SEASON,
  SEASON_LINES,
  SEASON_TABLE_SCALE,
  VALUE,
  VALUE_LINES,
  type ValueLine,
} from "./glue-data";
import { Headshot, Surface } from "./kit";
import type { SurfaceDef } from "./types";
import "./glue.css";

/*
  GLUE Index, rebuilt from glue-index's own screens at version 1.1.

  The look is its app/globals.css: ledger paper, bottle-green ink for what a
  player added, red ink for what he gave back, one highlighter. Sofia Sans
  Extra Condensed for names and figures, Sofia Sans for text, Sometype Mono for
  numbers. Players have their faces; the site's team logos are left out here,
  because this portfolio shows no league or team marks.

  Nothing here is invented: every figure is in glue-data.ts, copied from the
  site's public JSON. Sums, bar widths and strip scales are computed below the
  way the site's components compute them.
*/

/* ─── lib/formula.ts ────────────────────────────────────────────────────── */

type Component = { label: string; short: string; weight: number; side: "credit" | "debit" };

const COMPONENTS: Component[] = [
  { label: "Steals", short: "STL", weight: 1.0, side: "credit" },
  { label: "Recovered blocks", short: "RBK", weight: 1.0, side: "credit" },
  { label: "Offensive fouls drawn", short: "OFD", weight: 0.9, side: "credit" },
  { label: "Offensive rebounds", short: "ORB", weight: 0.8, side: "credit" },
  { label: "Threes made", short: "3PM", weight: 0.7, side: "credit" },
  { label: "Free throws made", short: "FTM", weight: 0.4, side: "credit" },
  { label: "Loose ball fouls drawn", short: "LBD", weight: 0.4, side: "credit" },
  { label: "Live-ball turnovers", short: "LTO", weight: -1.1, side: "debit" },
  { label: "Usage rate", short: "USG", weight: -1.1, side: "debit" },
  { label: "Bad fouls", short: "BDF", weight: -0.8, side: "debit" },
  { label: "Offensive fouls committed", short: "OFC", weight: -0.5, side: "debit" },
  { label: "Missed free throws", short: "MFT", weight: -0.3, side: "debit" },
  { label: "Shots blocked", short: "BKD", weight: -0.3, side: "debit" },
  { label: "Loose ball fouls committed", short: "LBC", weight: -0.3, side: "debit" },
];
const USAGE_INDEX = 8;
const ACRONYM = "Gritty, Low-Usage, Errorless";
const CREDIT_INDEXES = COMPONENTS.flatMap((c, i) => (c.side === "credit" ? [i] : []));
const DEBIT_INDEXES = COMPONENTS.flatMap((c, i) => (c.side === "debit" ? [i] : []));
const ORDER = [...CREDIT_INDEXES, ...DEBIT_INDEXES];

/* ─── lib/format.ts ─────────────────────────────────────────────────────── */

function signed(x: number, places = 2) {
  const fixed = Math.abs(x).toFixed(places);
  if (Number(fixed) === 0) return fixed;
  return (x < 0 ? "−" : "+") + fixed;
}

const count = (x: number) => Math.round(x).toLocaleString("en-US");
const componentValue = (i: number, value: number) => (i === USAGE_INDEX ? value.toFixed(1) : String(value));

/** Sum of the contributions that helped and the ones that hurt. */
function split(c: number[]) {
  let up = 0;
  let down = 0;
  for (const x of c) {
    if (x > 0) up += x;
    else down += x;
  }
  return { up, down };
}

/** components/Strip.tsx: one shared scale for a list of strips, so rows compare by eye. */
function stripScale(lines: { c: number[] }[]) {
  let max = 1;
  for (const l of lines) {
    const { up, down } = split(l.c);
    max = Math.max(max, up, -down);
  }
  return max;
}

const NIGHT_LEADER = NIGHT_LINES[0];
const NIGHT_RUNNERS = NIGHT_LINES.slice(1, 10);
const NIGHT_LAST = NIGHT_LINES.slice(10);
const SEASON_LEADER = SEASON_LINES[0];

function ordinal(n: number) {
  const tens = n % 100;
  const suffix = tens > 10 && tens < 14 ? "th" : (["th", "st", "nd", "rd"][n % 10] ?? "th");
  return `${n}${suffix}`;
}

/* lib/format.ts money, and the ratio the value page sorts by. */
const money = (x: number) => `$${(x / 1e6).toFixed(1)}M`;
const perMillion = (l: ValueLine) => l.glue / (l.salary / 1e6);

/* ─── shared pieces ─────────────────────────────────────────────────────── */

/* --line-strong and --debit in app/globals.css. Credit green is the accent token. */
const STRONG = "border-[rgb(20_32_27/0.24)]";
const STRONG_BG = "bg-[rgb(20_32_27/0.24)]";
const DEBIT = "text-[#b3261e]";
const DEBIT_BG = "bg-[#b3261e]";
/* The site underlines every link to a player, a night or a season with the strong rule colour. */
const LINK =
  "underline decoration-[rgb(20_32_27/0.24)] underline-offset-[calc(var(--px)*3)] [text-decoration-thickness:max(1px,calc(var(--px)*1))]";

const px = (n: number) => `calc(var(--px) * ${n})`;

/** The mark as app/layout.tsx draws it: two credits right of the axis, one debit left. */
function Mark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" className={cn("shrink-0", className)}>
      <rect x="10" y="2" width="9" height="4" fill="#1b5e4b" />
      <rect x="10" y="8" width="5" height="4" fill="#1b5e4b" />
      <rect x="3" y="14" width="7" height="4" fill="#b3261e" />
    </svg>
  );
}

const Meta = ({ children, className }: { children: ReactNode; className?: string }) => (
  <p className={cn("font-mono t-12 leading-[1.35] text-muted", className)}>{children}</p>
);

const SECTIONS = ["Nights", "Seasons", "Teams", "Careers", "Compare", "Method"] as const;

/** The site header: mark, wordmark, the acronym, the six sections and the search, which / opens. */
function SiteHeader({ current }: { current: (typeof SECTIONS)[number] }) {
  return (
    <div className="flex h-14 items-center justify-between border-b border-line px-6">
      <span className="flex items-center gap-2">
        <Mark className="h-5 w-5" />
        <span className="font-display t-28 font-semibold leading-none tracking-[0.02em]">GLUE</span>
        <span className="ml-1 whitespace-nowrap t-13 text-muted">{ACRONYM}</span>
      </span>
      <span className="flex items-center t-14.5">
        {SECTIONS.map((l) => (
          <span
            key={l}
            className={cn(
              "flex h-8 items-center px-2.5",
              l === current ? "font-medium text-ink shadow-[inset_0_calc(var(--px)*-2)_0_var(--ink)]" : "text-secondary"
            )}
          >
            {l}
          </span>
        ))}
        <span className={cn("ml-3 flex h-8.5 items-center gap-2 r-8 border bg-card pl-2.5 pr-1.5 t-14 text-secondary", STRONG)}>
          <Icon d={SEARCH} className="h-4 w-4" />
          Search
          <span className={cn("ml-2 grid h-5.5 w-5.5 place-items-center r-4 border font-mono t-11 text-muted", STRONG)}>/</span>
        </span>
      </span>
    </div>
  );
}

/* Icons from lucide, the set the product uses, at its 1.5 stroke. */
const Icon = ({ d, className }: { d: string[]; className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={cn("shrink-0", className)}
  >
    {d.map((p) => (
      <path key={p} d={p} />
    ))}
  </svg>
);
const CHEVRON_LEFT = ["m15 18-6-6 6-6"];
const CHEVRON_RIGHT = ["m9 18 6-6-6-6"];
const CHEVRON_DOWN = ["m6 9 6 6 6-6"];
const ARROW_DOWN = ["M12 5v14", "m19 12-7 7-7-7"];
const LINK_ICON = ["M9 17H7A5 5 0 0 1 7 7h2", "M15 7h2a5 5 0 1 1 0 10h-2", "M8 12h8"];
const PICTURE = ["M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z", "M9 11a2 2 0 1 0 0-4 2 2 0 0 0 0 4z", "m21 15-3.09-3.09a2 2 0 0 0-2.82 0L6 21"];
const SWAP = ["M8 3 4 7l4 4", "M4 7h16", "m16 21 4-4-4-4", "M20 17H4"];
const SEARCH = ["M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16z", "m21 21-4.34-4.34"];

/** components/Pickers.tsx: step back, jump, step forward. An arrow with nowhere to go is dimmed. */
function Picker({ value, prevDisabled, nextDisabled }: { value: string; prevDisabled?: boolean; nextDisabled?: boolean }) {
  const step = cn("grid h-9 w-9 place-items-center r-8 border bg-card text-secondary", STRONG);
  return (
    <span className="flex shrink-0 items-center gap-1">
      <span className={cn(step, prevDisabled && "opacity-35")}>
        <Icon d={CHEVRON_LEFT} className="h-4 w-4" />
      </span>
      <span className={cn("flex h-9 items-center gap-6 r-8 border bg-card pl-3 pr-2 font-mono t-13", STRONG)}>
        {value}
        <Icon d={CHEVRON_DOWN} className="h-4 w-4 text-secondary" />
      </span>
      <span className={cn(step, nextDisabled && "opacity-35")}>
        <Icon d={CHEVRON_RIGHT} className="h-4 w-4" />
      </span>
    </span>
  );
}

/* ─── the ledger: components/Ledger.tsx ─────────────────────────────────── */

type LedgerSize = {
  /** Grid columns: label, count, the hurt and helped track, the signed contribution. */
  cols: string;
  row: string;
  head: string;
  text: string;
  num: string;
  small: string;
  gap: string;
  total: string;
};

const LEDGER_FULL: LedgerSize = {
  cols: "grid-cols-[calc(var(--px)*178)_calc(var(--px)*40)_minmax(0,1fr)_calc(var(--px)*56)] gap-x-4",
  row: "h-8",
  head: "h-8",
  text: "t-14",
  num: "t-13",
  small: "t-12",
  gap: "mt-4",
  total: "mt-4 h-11 t-15",
};

const LEDGER_TILE: LedgerSize = {
  cols: "grid-cols-[minmax(0,1fr)_calc(var(--px)*34)_calc(var(--px)*104)_calc(var(--px)*50)] gap-x-2.5",
  row: "h-5.25",
  head: "h-7",
  text: "t-12.5",
  num: "t-12",
  small: "t-10.5",
  gap: "mt-2",
  total: "mt-2 h-9 t-14",
};

const LEDGER_LARGE: LedgerSize = {
  cols: "grid-cols-[minmax(0,1fr)_calc(var(--px)*36)_calc(var(--px)*84)_calc(var(--px)*54)] gap-x-2.5",
  row: "h-7",
  head: "h-7.5",
  text: "t-13.5",
  num: "t-12.5",
  small: "t-10.5",
  gap: "mt-3.5",
  total: "mt-3.5 h-11 t-15",
};

/**
 * A score written out as a two-ink ledger: seven credits, seven debits, each
 * row with its raw count and what it moved the score by. Bars share one scale,
 * the largest contribution in the ledger, and fill half the track at most.
 */
function Ledger({ v, c, glue, size }: { v: number[]; c: number[]; glue: number; size: LedgerSize }) {
  const scale = Math.max(1, ...c.map(Math.abs));
  const sum = (indexes: number[]) => indexes.reduce((a, i) => a + c[i], 0);

  const group = (title: string, indexes: number[], first: boolean) => (
    <div className={cn(!first && size.gap)}>
      <div className={cn("grid items-center border-b font-medium", STRONG, size.cols, size.head, size.num)}>
        <span>{title}</span>
        <span className={cn("text-right font-mono font-normal text-muted", size.small)}>Count</span>
        <span className={cn("whitespace-nowrap text-center font-mono font-normal text-muted", size.small)}>
          Hurt · Helped
        </span>
        <span className="text-right font-mono font-normal tnum">{signed(sum(indexes))}</span>
      </div>
      {indexes.map((i) => {
        const value = c[i];
        const width = `${(Math.abs(value) / scale) * 50}%`;
        return (
          <div key={COMPONENTS[i].short} className={cn("grid items-center border-b border-line text-secondary", size.cols, size.row, size.text)}>
            <span className="truncate">{COMPONENTS[i].label}</span>
            <span className={cn("text-right font-mono text-ink tnum", size.num)}>{componentValue(i, v[i])}</span>
            <span className="relative self-stretch">
              <span className={cn("absolute inset-y-0 left-1/2 w-px", STRONG_BG)} />
              <span
                className={cn("absolute top-1/2 h-2 -translate-y-1/2", value < 0 ? cn("right-1/2", DEBIT_BG) : "left-1/2 bg-accent")}
                style={{ width }}
              />
            </span>
            <span className={cn("text-right font-mono tnum", size.num, value < 0 ? DEBIT : "text-accent")}>{signed(value)}</span>
          </div>
        );
      })}
    </div>
  );

  return (
    <div className="leading-none">
      {group("Credits", CREDIT_INDEXES, true)}
      {group("Debits", DEBIT_INDEXES, false)}
      <div className={cn("glue-total flex items-center justify-between font-medium", size.total)}>
        <span>GLUE</span>
        <span className="font-mono tnum">{signed(glue)}</span>
      </div>
    </div>
  );
}

/** components/Strip.tsx: what hurt drawn left in red, what helped drawn right in green. */
function Strip({ c, sums, scale, className }: { c?: number[]; sums?: { up: number; down: number }; scale: number; className?: string }) {
  const { up, down } = sums ?? split(c ?? []);
  const pct = (x: number) => `${Math.min(100, (Math.abs(x) / scale) * 100)}%`;
  return (
    <span className={cn("relative grid h-4 shrink-0 grid-cols-2 items-center", className)}>
      <span className={cn("h-2 justify-self-end", DEBIT_BG)} style={{ width: pct(down) }} />
      <span className="h-2 bg-accent" style={{ width: pct(up) }} />
      <span className={cn("absolute inset-y-0 left-1/2 w-px", STRONG_BG)} />
    </span>
  );
}

const where = (l: Line) => (l.opp ? `${l.team} ${l.home ? "vs" : "at"} ${l.opp}` : l.team);

/** components/Face.tsx: a round photo beside a name on every list. */
const Face = ({ line, className }: { line: { espn: number }; className?: string }) => (
  <Headshot league="nba" id={line.espn} className={cn("h-10 w-10 r-20", className)} />
);

/** components/Hero.tsx: the name over two lines, the score under it, and a bust that stands on the rule. */
function Hero({
  espn,
  words,
  kicker,
  glue,
  note,
  marked,
  name,
  figure,
  bust,
  className,
}: {
  espn: number;
  words: string[];
  kicker: string;
  glue: number;
  note?: string;
  /** The highlighter, for whoever leads a board. */
  marked?: boolean;
  name: string;
  figure: string;
  /** Width of the photo. It overlaps the text column, under the type. */
  bust: string;
  className?: string;
}) {
  return (
    <div className={cn("relative border-b-[calc(var(--px)*2)] border-ink", className)}>
      <Headshot league="nba" id={espn} className={cn("absolute bottom-0 right-0 aspect-[600/436] bg-transparent", bust)} />
      <div className="relative">
        <Meta>{kicker}</Meta>
        <p className={cn("mt-2 font-display font-semibold leading-[0.95] tracking-[-0.01em]", name)}>
          {words.map((w) => (
            <span key={w} className="block">
              <span className={cn(marked && "glue-hl glue-hl-pad")}>{w}</span>
            </span>
          ))}
        </p>
        <div className="mt-3 grid gap-1.5">
          <span className={cn("font-display font-medium leading-[0.9] tnum", figure, glue < 0 ? DEBIT : "text-accent")}>{signed(glue)}</span>
          {note && <Meta>{note}</Meta>}
        </div>
      </div>
    </div>
  );
}

/** The first name on its own line, the rest under it, as the site breaks a name. */
const nameLines = (name: string) => {
  const at = name.indexOf(" ");
  return [name.slice(0, at), name.slice(at + 1)];
};

/** components/ShareButton.tsx on a desk: the address, or the page's picture, to the clipboard. */
function ShareActions({ className }: { className?: string }) {
  const button = cn("flex h-8.5 items-center gap-2 r-8 border bg-card px-3 t-13.5 text-secondary", STRONG);
  return (
    <div className={cn("flex gap-2", className)}>
      <span className={button}>
        <Icon d={LINK_ICON} className="h-4 w-4" />
        Copy link
      </span>
      <span className={button}>
        <Icon d={PICTURE} className="h-4 w-4" />
        Copy image
      </span>
    </div>
  );
}

const nightContext = (l: Line) => `${where(l)} · ${Math.round(l.min)} min · ${l.pts} pts, ${l.reb} reb, ${l.ast} ast`;

/* ─── nights: components/NightView.tsx, Lead.tsx ────────────────────────── */

function Runners({ title, lines, scale }: { title: string; lines: Line[]; scale: number }) {
  return (
    <div>
      <p className="t-15 font-medium leading-[1.6]">{title}</p>
      <div className={cn("mt-2 border-t", STRONG)}>
        {lines.map((l) => (
          <div
            key={l.rank}
            className="grid h-14 grid-cols-[calc(var(--px)*24)_calc(var(--px)*40)_minmax(0,1fr)_calc(var(--px)*76)_calc(var(--px)*52)] items-center gap-x-2.5 border-b border-line"
          >
            <span className="text-right font-mono t-13 text-muted tnum">{l.rank}</span>
            <Face line={l} />
            <span className="grid min-w-0 leading-[1.35]">
              <span className={cn("w-fit max-w-full truncate t-15 font-medium", LINK)}>
                {l.name}
              </span>
              <span className="t-13 text-muted">{where(l)}</span>
            </span>
            <Strip c={l.c} scale={scale} />
            <span className={cn("text-right font-mono t-14 tnum", l.glue < 0 && DEBIT)}>{signed(l.glue)}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/** The home page: the latest night with its scores, the leader's ledger, the next nine and the bottom three. */
export function GlueNightFull() {
  const scale = stripScale(NIGHT_LINES);
  return (
    <Surface
      w={960}
      brand="glue"
      label={`GLUE Index, ${NIGHT.title}, ${NIGHT.year}: ${NIGHT_LEADER.name} leads the night at ${signed(NIGHT_LEADER.glue)}, with his photo, a sentence on why, his ledger of seven credits and seven debits, the next nine players and the bottom three.`}
      className="bg-ground"
    >
      <SiteHeader current="Nights" />
      <div className="px-6 pb-9 pt-8">
        <div className="flex items-end justify-between gap-6">
          <div>
            <Meta>Glue guys of the night</Meta>
            <p className="mt-1 font-display t-64 font-medium leading-none tracking-[-0.01em]">
              {NIGHT.title} <span className="font-normal text-muted">{NIGHT.year}</span>
            </p>
            <p className="mt-3 t-14 leading-[1.6] text-secondary">
              <span className={LINK}>GLUE</span> is gritty, low-usage, errorless play: possessions won, minus mistakes. Zero is average
            </p>
            <p className="t-14 leading-[1.6] text-secondary">
              {NIGHT.games.length} games · {NIGHT.players} players at 15+ minutes
            </p>
          </div>
          <Picker value={NIGHT.short} nextDisabled />
        </div>

        <div className="mt-6 flex flex-wrap gap-x-6 gap-y-1 border-y border-line py-3 font-mono t-12 leading-[1.65] text-muted tnum">
          {NIGHT.games.map((g) => (
            <span key={g.home} className="flex gap-2">
              <span className={cn(g.awayPts > g.homePts && "text-ink")}>
                {g.away} {g.awayPts}
              </span>
              <span className={cn(g.homePts > g.awayPts && "text-ink")}>
                {g.home} {g.homePts}
              </span>
            </span>
          ))}
        </div>

        <div className="mt-6 grid grid-cols-[minmax(0,7fr)_minmax(0,5fr)] items-start gap-7">
          <div className="r-12 border border-line bg-card p-6">
            <Hero
              espn={NIGHT_LEADER.espn}
              words={nameLines(NIGHT_LEADER.name)}
              kicker="Rank 1 by GLUE"
              glue={NIGHT_LEADER.glue}
              marked
              name="t-88"
              figure="t-72"
              bust="w-80"
              className="pb-4"
            />
            <p className="mt-3 t-14 leading-[1.5] text-secondary">{nightContext(NIGHT_LEADER)}</p>
            <p className="mb-6 mt-3 text-pretty t-19 leading-[1.4]">{NIGHT.verdict}</p>
            <Ledger v={NIGHT_LEADER.v} c={NIGHT_LEADER.c} glue={NIGHT_LEADER.glue} size={LEDGER_FULL} />
            <ShareActions className="mt-2" />
          </div>
          <div className="grid gap-8 pt-6">
            <Runners title="Next nine" lines={NIGHT_RUNNERS} scale={scale} />
            <Runners title="Bottom three" lines={NIGHT_LAST} scale={scale} />
          </div>
        </div>
        <Meta className="mt-6">{NIGHT.baseline}</Meta>
      </div>
    </Surface>
  );
}

/** The night's lead as a fragment: the leader's card, with the sentence the site writes and the whole ledger. */
export function GlueNight() {
  return (
    <Surface
      w={440}
      brand="glue"
      label={`GLUE Index, ${NIGHT.short}: ${NIGHT_LEADER.name} ranks first at ${signed(NIGHT_LEADER.glue)}. His ledger lists seven credits and seven debits with each count and what it moved his score by.`}
      className="bg-ground"
    >
      <div className="px-3.5 pb-4 pt-3.5">
        <div className="flex items-baseline justify-between px-1 pb-2.5">
          <Meta className="t-11">Glue guys of the night</Meta>
          <Meta className="t-11">{NIGHT.short}</Meta>
        </div>
        <div className="r-12 border border-line bg-card px-4 pb-2 pt-4">
          <Hero
            espn={NIGHT_LEADER.espn}
            words={nameLines(NIGHT_LEADER.name)}
            kicker="Rank 1 by GLUE"
            glue={NIGHT_LEADER.glue}
            marked
            name="t-54"
            figure="t-48"
            bust="w-58"
            className="pb-3"
          />
          <p className="mt-2.5 t-12.5 leading-[1.5] text-secondary">{nightContext(NIGHT_LEADER)}</p>
          <p className="mb-2.5 mt-1.5 text-pretty t-14.5 leading-[1.4]">{NIGHT.verdict}</p>
          <Ledger v={NIGHT_LEADER.v} c={NIGHT_LEADER.c} glue={NIGHT_LEADER.glue} size={LEDGER_TILE} />
        </div>
      </div>
    </Surface>
  );
}

/* ─── one ledger: the worked example on app/method/page.tsx ─────────────── */

/** A season's ledger alone: the 2025-26 leader, the one the method page works through. */
export function GlueLedger() {
  const l = SEASON_LEADER;
  return (
    <Surface
      w={400}
      brand="glue"
      label={`${l.name}'s ${SEASON.season} ledger: fourteen rows, each with a raw count and a weighted z-score, adding up to ${signed(l.glue)}.`}
      className="bg-card"
    >
      <div className="px-5 pb-3 pt-5">
        <div className="mb-4 flex items-end justify-between gap-3">
          <div>
            <p className="font-display t-30 font-medium leading-none">{l.name}</p>
            <Meta className="mt-1.5 t-11">
              {l.team} · {SEASON.season} · rank {l.rank} of {SEASON.players}
            </Meta>
          </div>
          <Meta className="t-11">{count(l.min)} min</Meta>
        </div>
        <Ledger v={l.v} c={l.c} glue={l.glue} size={LEDGER_LARGE} />
      </div>
    </Surface>
  );
}

/* ─── seasons: app/season/[season]/page.tsx, components/BoardTable.tsx ──── */

/** components/SeasonHead.tsx: the label, the season as the title, and the line under it. */
function SeasonHead({ label, season, inProgress, title, sub, children }: { label: string; season: string; inProgress?: boolean; title: string; sub: string; children: ReactNode }) {
  return (
    <div className="min-w-0">
      <Meta>{label}</Meta>
      <p className={cn("mt-1 whitespace-nowrap font-display font-medium leading-none tracking-[-0.01em]", title)}>
        {season}
        {inProgress && <span className="font-normal text-muted"> in progress</span>}
      </p>
      <p className={cn("mt-2 leading-[1.6] text-secondary", sub)}>{children}</p>
    </div>
  );
}

const SEASON_SUB = `${SEASON.players} players at ${count(SEASON.minMinutes)}+ minutes`;

/** The Everyone, Stars and Value switch. Value is offered only for a season that has contract data. */
function Views({ current, value, size, className }: { current: "Everyone" | "Stars" | "Value"; value?: boolean; size: string; className?: string }) {
  const views = value ? ["Everyone", "Stars", "Value"] : ["Everyone", "Stars"];
  return (
    <div className={cn("flex", className)}>
      {views.map((v, i) => (
        <span
          key={v}
          className={cn(
            "flex items-center border leading-none",
            size,
            i === 0 && "rounded-l-[calc(var(--px)*8)]",
            i === views.length - 1 && "rounded-r-[calc(var(--px)*8)]",
            i > 0 && "border-l-0",
            v === current ? "border-ink bg-ink text-ground" : cn("bg-card text-secondary", STRONG)
          )}
        >
          {v}
        </span>
      ))}
    </div>
  );
}

const SearchBox = ({ className }: { className?: string }) => (
  <span className={cn("flex h-9 items-center gap-2 r-8 border bg-card px-3 t-15 text-muted", STRONG, className)}>
    <Icon d={SEARCH} className="h-4 w-4" />
    Player or team
  </span>
);

/** The season page's table: every counted column for each qualified player, sorted by GLUE. */
export function GlueSeasonFull() {
  const cell = "pr-1.5 text-right font-mono tnum";
  const start = cn("border-l border-line");
  const isStart = (n: number) => n === 0 || n === CREDIT_INDEXES.length;
  return (
    <Surface
      w={960}
      brand="glue"
      label={`GLUE Index ${SEASON.season} season leaderboard: the top fourteen of ${SEASON.players} qualified players with games, minutes, GLUE and all fourteen component counts. ${SEASON_LEADER.name} leads at ${signed(SEASON_LEADER.glue)}.`}
      className="bg-ground"
    >
      <SiteHeader current="Seasons" />
      <div className="px-5 pb-8 pt-8">
        <div className="flex items-end justify-between gap-6 px-1">
          <SeasonHead label="Season leaderboard" season={SEASON.season} title="t-64" sub="t-15">
            {SEASON_SUB}
          </SeasonHead>
          <Picker value={SEASON.season} />
        </div>
        <Views current="Everyone" size="h-9 px-3 t-15" className="mt-4 px-1" />

        <div className="mt-7 flex items-center justify-between px-1">
          <p className="t-15 font-medium">Every qualified player</p>
          <SearchBox className="w-60" />
        </div>

        <div className="mt-3 overflow-hidden r-12 border border-line bg-card t-13 leading-none">
          <div className="glue-board h-8 font-sans t-13 font-medium">
            <span className="col-span-7" />
            <span className={cn("col-span-7 flex h-full items-center pl-3 text-accent", start)}>Credits</span>
            <span className={cn("col-span-7 flex h-full items-center pl-3", DEBIT, start)}>Debits</span>
          </div>
          <div className={cn("glue-board h-8 border-b font-mono t-12 text-muted", STRONG)}>
            <span className="pr-2 text-right">#</span>
            <span className="font-sans t-14">Player</span>
            <span className="flex items-center justify-end gap-1 pr-1.5 text-ink">
              GLUE
              <Icon d={ARROW_DOWN} className="h-3 w-3" />
            </span>
            <span />
            <span className="font-sans t-13">Team</span>
            <span className="pr-1.5 text-right">GP</span>
            <span className="pr-1.5 text-right">Min</span>
            {ORDER.map((i, n) => (
              <span key={i} className={cn("flex h-full items-center justify-end pr-1.5 t-11.5", isStart(n) && start)}>
                {COMPONENTS[i].short}
              </span>
            ))}
          </div>
          {SEASON_LINES.map((l, r) => (
            <div key={l.rank} className={cn("glue-board h-9", r < SEASON_LINES.length - 1 && "border-b border-line")}>
              <span className="pr-2 text-right font-mono text-muted tnum">{l.rank}</span>
              <span className="flex min-w-0 items-center gap-2 pr-1 t-14 font-medium leading-[1.6]">
                <Face line={l} className="h-7 w-7 r-14" />
                <span className={cn("whitespace-nowrap", LINK)}>{l.name}</span>
              </span>
              <span className={cn(cell, "font-medium")}>{signed(l.glue)}</span>
              <span className="flex justify-center">
                <Strip c={l.c} scale={SEASON_TABLE_SCALE} className="w-15" />
              </span>
              <span className="text-secondary">{l.team}</span>
              <span className={cell}>{l.gp}</span>
              <span className={cell}>{count(l.min)}</span>
              {ORDER.map((i, n) => (
                <span
                  key={i}
                  className={cn("flex h-full items-center justify-end pr-1.5 font-mono t-12 tnum", isStart(n) && start, l.v[i] === 0 && "text-muted opacity-60")}
                >
                  {componentValue(i, l.v[i])}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </Surface>
  );
}

/** The season board as a fragment: the top eight with the hurt and helped strip beside each score. */
export function GlueSeason() {
  const rows = SEASON_LINES.slice(0, 8);
  const cols = "grid grid-cols-[calc(var(--px)*26)_minmax(0,1fr)_calc(var(--px)*34)_calc(var(--px)*60)_calc(var(--px)*56)] items-center";
  return (
    <Surface
      w={400}
      brand="glue"
      label={`GLUE Index ${SEASON.season} season leaderboard: the top eight of ${SEASON.players} qualified players, led by ${SEASON_LEADER.name} at ${signed(SEASON_LEADER.glue)}.`}
      className="bg-ground"
    >
      <div className="px-4 pb-4 pt-5">
        <div className="px-1">
          <SeasonHead label="Season leaderboard" season={SEASON.season} title="t-52" sub="t-13.5">
            {SEASON_SUB}
          </SeasonHead>
          <Views current="Everyone" size="h-7.5 px-2.5 t-12.5" className="mt-3" />
        </div>
        <div className="mt-4 overflow-hidden r-12 border border-line bg-card leading-none">
          <div className={cn(cols, "h-8 border-b font-mono t-11 text-muted", STRONG)}>
            <span className="pr-2 text-right">#</span>
            <span className="font-sans t-13">Player</span>
            <span className="font-sans t-12">Team</span>
            <span />
            <span className="flex items-center justify-end gap-1 pr-3.5 text-ink">
              GLUE
              <Icon d={ARROW_DOWN} className="h-2.5 w-2.5" />
            </span>
          </div>
          {rows.map((l, r) => (
            <div key={l.rank} className={cn(cols, "h-9", r < rows.length - 1 && "border-b border-line")}>
              <span className="pr-2 text-right font-mono t-12 text-muted tnum">{l.rank}</span>
              <span className="flex min-w-0 items-center gap-2 t-13.5 font-medium leading-[1.5]">
                <Face line={l} className="h-6.5 w-6.5 r-14" />
                <span className="whitespace-nowrap">{l.name}</span>
              </span>
              <span className="t-12.5 text-secondary">{l.team}</span>
              <Strip c={l.c} scale={SEASON_TABLE_SCALE} className="w-14" />
              <span className="pr-3.5 text-right font-mono t-12.5 font-medium tnum">{signed(l.glue)}</span>
            </div>
          ))}
        </div>
      </div>
    </Surface>
  );
}

/* ─── value: app/season/[season]/value/page.tsx, components/ValueTable.tsx ─ */

const VALUE_SUB = `${VALUE.players} players by GLUE per $1M of this season’s salary`;

/** The value view: positive scores with a listed contract, ranked by GLUE per $1M of salary. */
export function GlueValueFull() {
  const num = "pr-3 text-right font-mono tnum";
  return (
    <Surface
      w={960}
      brand="glue"
      label={`GLUE Index ${VALUE.season} value view: ${VALUE.players} players with a positive score and a listed contract, ranked by GLUE per one million dollars of salary. ${VALUE_LINES[0].name} leads at ${signed(perMillion(VALUE_LINES[0]))}.`}
      className="bg-ground"
    >
      <SiteHeader current="Seasons" />
      <div className="px-5 pb-8 pt-8">
        <div className="flex items-end justify-between gap-6 px-1">
          <SeasonHead label="Most GLUE per dollar" season={VALUE.season} inProgress title="t-64" sub="t-15">
            {VALUE_SUB}
          </SeasonHead>
          <Picker value={VALUE.season} prevDisabled nextDisabled />
        </div>
        <Views current="Value" value size="h-9 px-3 t-15" className="mt-4 px-1" />

        <div className="mt-7 flex items-center justify-between px-1">
          <p className="t-15 font-medium">Best value</p>
          <SearchBox className="w-60" />
        </div>

        <div className="mt-3 overflow-hidden r-12 border border-line bg-card t-13 leading-none">
          <div className={cn("glue-value h-8 border-b font-mono t-12 text-muted", STRONG)}>
            <span className={num}>#</span>
            <span className="font-sans t-14">Player</span>
            <span className="flex items-center justify-end gap-1 whitespace-nowrap pr-4 text-ink">
              GLUE per $1M
              <Icon d={ARROW_DOWN} className="h-3 w-3" />
            </span>
            <span className="font-sans t-13">Team</span>
            <span className={num}>Min</span>
            <span className={num}>GLUE</span>
            <span />
            <span className={num}>Overall</span>
            <span className={num}>Salary</span>
            <span className={num}>AAV</span>
          </div>
          {VALUE_LINES.map((l, r) => (
            <div key={l.rank} className={cn("glue-value h-9", r < VALUE_LINES.length - 1 && "border-b border-line")}>
              <span className={cn(num, "text-muted")}>{l.rank}</span>
              <span className="flex min-w-0 items-center gap-2 pr-1 t-14 font-medium leading-[1.6]">
                <Face line={l} className="h-7 w-7 r-14" />
                <span className={cn("whitespace-nowrap", LINK)}>{l.name}</span>
              </span>
              <span className="pr-4 text-right font-mono font-medium tnum">{signed(perMillion(l))}</span>
              <span className="text-secondary">{l.team}</span>
              <span className={num}>{count(l.min)}</span>
              <span className={num}>{signed(l.glue)}</span>
              <span className="flex justify-center">
                <Strip sums={l} scale={VALUE.scale} className="w-24" />
              </span>
              <span className={num}>{l.overall}</span>
              <span className={num}>{money(l.salary)}</span>
              <span className={num}>{money(l.aav)}</span>
            </div>
          ))}
        </div>
        <p className="mt-3 px-1 t-13 leading-[1.5] text-muted">
          Players above zero with a listed contract. {VALUE.unlisted} qualified players have none, mostly two-way deals. Contracts from
          Basketball Reference, {VALUE.asOf}
        </p>
      </div>
    </Surface>
  );
}

/** The value view as a fragment: the top eight, with the score, the salary and the ratio between them. */
export function GlueValue() {
  const rows = VALUE_LINES.slice(0, 8);
  const cols = "grid grid-cols-[calc(var(--px)*26)_minmax(0,1fr)_calc(var(--px)*50)_calc(var(--px)*52)_calc(var(--px)*110)] items-center";
  const num = "text-right font-mono tnum";
  return (
    <Surface
      w={420}
      brand="glue"
      label={`GLUE Index ${VALUE.season} value view: the top eight of ${VALUE.players} players by GLUE per one million dollars of salary, led by ${VALUE_LINES[0].name} at ${signed(perMillion(VALUE_LINES[0]))}.`}
      className="bg-ground"
    >
      <div className="px-4 pb-4 pt-5">
        <div className="px-1">
          <SeasonHead label="Most GLUE per dollar" season={VALUE.season} inProgress title="t-48" sub="t-13">
            {VALUE_SUB}
          </SeasonHead>
          <Views current="Value" value size="h-7.5 px-2.5 t-12.5" className="mt-3" />
        </div>
        <div className="mt-4 overflow-hidden r-12 border border-line bg-card leading-none">
          <div className={cn(cols, "h-8 border-b font-mono t-11 text-muted", STRONG)}>
            <span className="pr-2 text-right">#</span>
            <span className="font-sans t-13">Player</span>
            <span className="text-right">GLUE</span>
            <span className="text-right">Salary</span>
            <span className="flex items-center justify-end gap-1 whitespace-nowrap pr-3.5 text-ink">
              GLUE per $1M
              <Icon d={ARROW_DOWN} className="h-2.5 w-2.5" />
            </span>
          </div>
          {rows.map((l, r) => (
            <div key={l.rank} className={cn(cols, "h-9", r < rows.length - 1 && "border-b border-line")}>
              <span className="pr-2 text-right font-mono t-12 text-muted tnum">{l.rank}</span>
              <span className="flex min-w-0 items-center gap-2 t-13.5 font-medium leading-[1.5]">
                <Face line={l} className="h-6.5 w-6.5 r-14" />
                <span className="whitespace-nowrap">{l.name}</span>
              </span>
              <span className={cn(num, "t-12")}>{signed(l.glue)}</span>
              <span className={cn(num, "t-12")}>{money(l.salary)}</span>
              <span className={cn(num, "pr-3.5 t-12.5 font-medium")}>{signed(perMillion(l))}</span>
            </div>
          ))}
        </div>
      </div>
    </Surface>
  );
}

/* ─── player: app/player/[id]/page.tsx ──────────────────────────────────── */

const CHART_HEIGHT = 112;

/** SeasonChart from the player page: one bar per qualified season, the season in progress hatched. */
function SeasonChart() {
  const seasons = PLAYER.seasons;
  const top = Math.max(0, ...seasons.map((s) => s.glue));
  const bottom = Math.max(0, ...seasons.map((s) => -s.glue));
  const span = top + bottom || 1;
  /* A season still being played is nobody's best yet. */
  const best = seasons.filter((s) => !s.inProgress).reduce((a, s) => (s.glue > a.glue ? s : a)).season;
  const upHeight = Math.round((top / span) * CHART_HEIGHT);
  return (
    <div className="grid justify-start gap-2" style={{ gridTemplateColumns: `repeat(${seasons.length}, ${px(64)})` }}>
      {seasons.map((s) => {
        const size = Math.max(2, Math.round((Math.abs(s.glue) / span) * CHART_HEIGHT));
        return (
          <div key={s.season} className="grid">
            <span className={cn("flex flex-col justify-end border-b", STRONG)} style={{ height: px(upHeight + 20) }}>
              <span className={cn("text-center font-mono t-11.5 leading-[1.7] tnum", s.season === best ? "bg-[#f4c430] text-ink" : "text-accent")}>{signed(s.glue, 1)}</span>
              <span className={cn("block w-full", s.inProgress ? "glue-bar-open" : "bg-accent")} style={{ height: px(size) }} />
            </span>
            <span className="mt-2 text-center font-mono t-11.5 leading-[1.35] text-muted tnum">{s.season.slice(2)}
              {s.season === best && <span className="block">best</span>}
            </span>
          </div>
        );
      })}
    </div>
  );
}

/** components/RankBar.tsx: where a season sits among everyone who qualified, better to the right. */
function RankBar() {
  const { rank, of, above } = PLAYER;
  const at = (n: number) => `${((of - n) / (of - 1)) * 100}%`;
  const zero = at(above + 0.5);
  return (
    <div className="mt-3">
      <div className="relative h-4">
        <span className={cn("absolute left-0 top-1/2 h-[calc(var(--px)*3)] -translate-y-1/2", DEBIT_BG)} style={{ width: zero }} />
        <span className="absolute right-0 top-1/2 h-[calc(var(--px)*3)] -translate-y-1/2 bg-accent" style={{ left: zero }} />
        <span className="absolute inset-y-0 w-1.5 -translate-x-1/2 border border-ink bg-[#f4c430]" style={{ left: at(rank) }} />
      </div>
      <div className="relative mt-1 flex justify-between font-mono t-11 leading-[1.35] text-muted">
        <span>{ordinal(of)}</span>
        <span className="absolute -translate-x-1/2" style={{ left: zero }}>
          average
        </span>
        <span>1st</span>
      </div>
    </div>
  );
}

/** components/FormStrip.tsx: ten nights as ten bars, oldest first. */
function FormStrip() {
  const top = Math.max(1, ...PLAYER.last10);
  const bottom = Math.max(0, ...PLAYER.last10.map((x) => -x));
  const pct = (x: number) => `${(x / (top + bottom)) * 100}%`;
  return (
    <div className="mt-2 grid h-14 grid-cols-10">
      {PLAYER.last10.map((x, i) => (
        <span key={i} className="relative">
          <span className={cn("absolute inset-x-0 h-px", STRONG_BG)} style={{ bottom: pct(bottom) }} />
          <span
            className={cn("absolute inset-x-[15%]", x < 0 ? DEBIT_BG : "bg-accent")}
            style={x < 0 ? { top: pct(top), height: pct(-x) } : { bottom: pct(bottom), height: pct(x) }}
          />
        </span>
      ))}
    </div>
  );
}

/** A player page as a fragment: his score and why, where it ranks, GLUE by season and his last ten nights. */
export function GluePlayer() {
  return (
    <Surface
      w={420}
      brand="glue"
      label={`GLUE Index player page for ${PLAYER.name.join(" ")}: ${signed(PLAYER.glue)}, ${PLAYER.verdict} Under it a bar for each of his four qualified seasons and one for each of his last ten games.`}
      className="bg-ground"
    >
      <div className="px-5 pb-5 pt-5">
        <Hero
          espn={PLAYER.espn}
          words={PLAYER.name}
          kicker={PLAYER.team}
          glue={PLAYER.glue}
          note="Season score"
          name="t-62"
          figure="t-48"
          bust="w-58"
          className="pb-3"
        />
        <p className="mt-3 text-pretty t-15 leading-[1.4]">{PLAYER.verdict}</p>
        <RankBar />

        <div className="mt-4 r-12 border border-line bg-card px-4 pb-3 pt-3.5">
          <p className="t-13.5 font-medium">GLUE by season</p>
          <p className="t-12.5 text-secondary">{PLAYER.career}</p>
          <div className="mt-1">
            <SeasonChart />
          </div>
        </div>

        <p className="mt-4 t-13.5 font-medium">Last 10 games</p>
        <p className="t-12.5 text-secondary">
          <span className="font-mono text-accent tnum">{signed(PLAYER.last10Avg)}</span> average night score
        </p>
        <FormStrip />
      </div>
    </Surface>
  );
}

/* ─── compare: components/Compare.tsx, CompareSide.tsx, BridgeTable.tsx ─── */

/*
  lib/compare.ts: the gap between two scores as a staircase, in hundredths, so
  the rows on screen add up to the gap on screen. Columns worth under a quarter
  of a point are folded into one row.
*/
function bridge(a: Line, b: Line) {
  const start = Math.round(a.glue * 100);
  const gap = Math.round(b.glue * 100) - start;
  const steps = COMPONENTS.map((_, i) => ({ i, gap: Math.round((b.c[i] - a.c[i]) * 100) })).sort(
    (x, y) => Math.abs(y.gap) - Math.abs(x.gap) || x.i - y.i
  );
  const big = steps.filter((s) => Math.abs(s.gap) >= 25).length;
  const main = steps.slice(0, Math.min(9, Math.max(3, big)));
  const folded = steps.length - main.length;
  const rows = [
    ...main.map((s) => ({
      label: COMPONENTS[s.i].label,
      note: `${componentValue(s.i, a.v[s.i])} → ${componentValue(s.i, b.v[s.i])}`,
      gap: s.gap,
    })),
    { label: "Everything else", note: `${folded} more columns`, gap: gap - main.reduce((t, s) => t + s.gap, 0) },
  ];
  const stands = rows.reduce((at, r) => [...at, at[at.length - 1] + r.gap], [start]);
  return { gap, rows, stands };
}

const lastWord = (l: Line) => nameLines(l.name)[1];

function CompareSide({ line, ahead, className }: { line: Line; ahead: boolean; className?: string }) {
  const [first, last] = nameLines(line.name);
  return (
    <div className={cn("min-w-0", className)}>
      <Face line={line} className="h-18 w-18 r-36" />
      <p className="mt-3 font-display font-medium leading-none">
        <span className="block t-22 leading-[1.1] text-secondary">{first}</span>
        <span className={cn("t-36", ahead && "glue-hl glue-hl-pad")}>{last}</span>
      </p>
      <p className={cn("mt-2 font-display t-64 font-medium leading-[0.9] tnum", line.glue < 0 ? DEBIT : "text-accent")}>{signed(line.glue)}</p>
      <p className="mt-2 t-13.5 leading-[1.45] text-secondary">
        <span className="block">
          {line.team} · {COMPARE.season}
        </span>
        <span className="block">
          {ordinal(line.rank)} of {COMPARE.of}
        </span>
        <span className="block">
          {line.gp} games, {count(line.min)} min
        </span>
      </p>
    </div>
  );
}

/* What lib/compare.ts writes for this pair. */
const COMPARE_VERDICT =
  "Victor Wembanyama beats Luka Dončić by 12.13 GLUE so far in 2026-27. Most of the gap is more recovered blocks. Dončić wins back 1.66 with more threes.";

/** The staircase: it starts at one score, each column moves it, and it lands on the other. */
function Bridge({ a, b, row, cols }: { a: Line; b: Line; row: string; cols: string }) {
  const { gap, rows, stands } = bridge(a, b);
  const low = Math.min(...stands);
  const span = Math.max(1, Math.max(...stands) - low);
  const at = (x: number) => ((x - low) / span) * 100;
  const line = cn("grid items-center gap-x-3 border-b border-line", cols);
  const end = (l: Line) => (
    <div className={cn(line, "h-9 font-medium")}>
      <span className="t-14">{lastWord(l)}</span>
      <span className="relative self-stretch">
        <span
          className="absolute top-1/2 h-3.5 w-1.5 -translate-x-1/2 -translate-y-1/2 border border-ink bg-[#f4c430]"
          style={{ left: `${at(Math.round(l.glue * 100))}%` }}
        />
      </span>
      <span className={cn("text-right font-mono t-13 tnum", l.glue < 0 ? DEBIT : "text-accent")}>{signed(l.glue)}</span>
    </div>
  );
  return (
    <div className={cn("border-t leading-none", STRONG)}>
      {end(a)}
      {rows.map((r, n) => {
        const [x, y] = [at(stands[n]), at(stands[n + 1])];
        return (
          <div key={r.label} className={cn(line, row)}>
            <span className="grid gap-1">
              <span className="whitespace-nowrap t-14">{r.label}</span>
              <span className="font-mono t-11.5 text-muted">{r.note}</span>
            </span>
            <span className="relative self-stretch">
              <span className={cn("absolute -top-1/2 h-full w-px", STRONG_BG)} style={{ left: `${x}%` }} />
              <span
                className={cn("absolute top-1/2 h-3 -translate-y-1/2", r.gap < 0 ? DEBIT_BG : "bg-accent")}
                style={{ left: `${Math.min(x, y)}%`, width: `max(calc(var(--px) * 2), ${Math.abs(y - x)}%)` }}
              />
            </span>
            <span className={cn("text-right font-mono t-13 tnum", r.gap < 0 ? DEBIT : "text-accent")}>{signed(r.gap / 100)}</span>
          </div>
        );
      })}
      {end(b)}
      <div className="glue-total flex h-10 items-center justify-between t-14 font-medium">
        <span>Gap</span>
        <span className="font-mono tnum">{signed(gap / 100)}</span>
      </div>
    </div>
  );
}

const COMPARE_LABEL = `GLUE Index comparison: ${COMPARE_VERDICT} Each column between the two scores is a step on a staircase.`;

/** The compare page: both players and the sentence on the left, the staircase between their scores on the right. */
export function GlueCompareFull() {
  const [a, b] = COMPARE_LINES;
  const button = cn("flex h-8.5 items-center gap-2 r-8 border bg-card px-3 t-13.5 text-secondary", STRONG);
  return (
    <Surface w={960} brand="glue" label={COMPARE_LABEL} className="bg-ground">
      <SiteHeader current="Compare" />
      <div className="px-6 pb-9 pt-8">
        <p className="font-display t-64 font-medium leading-none tracking-[-0.01em]">Compare two players</p>
        <div className="mt-6 grid grid-cols-[minmax(0,5fr)_minmax(0,7fr)] items-start gap-6">
          <div className="r-12 border border-line bg-card p-5">
            <div className="grid grid-cols-2">
              <CompareSide line={a} ahead={a.glue > b.glue} />
              <CompareSide line={b} ahead={b.glue > a.glue} className="border-l border-line pl-5" />
            </div>
            <p className={cn("mt-5 text-pretty border-t pt-4 t-18 leading-[1.4]", STRONG)}>{COMPARE_VERDICT}</p>
            <div className="mt-4 flex gap-2">
              <span className={cn(button, "font-mono t-13")}>
                {COMPARE.season}
                <Icon d={CHEVRON_DOWN} className="h-4 w-4" />
              </span>
              <span className={button}>
                <Icon d={SWAP} className="h-4 w-4" />
                Swap
              </span>
            </div>
            <ShareActions className="mt-2" />
          </div>
          <div className="r-12 border border-line bg-card px-6 pb-3 pt-5">
            <p className="t-15 font-medium">
              From {lastWord(a)} to {lastWord(b)}
            </p>
            <p className="mb-3 mt-1 t-13 text-secondary">
              Season counts, {lastWord(a)} then {lastWord(b)}, and what each difference is worth
            </p>
            <Bridge a={a} b={b} row="h-12" cols="grid-cols-[calc(var(--px)*178)_minmax(0,1fr)_calc(var(--px)*56)]" />
          </div>
        </div>
      </div>
    </Surface>
  );
}

/** The comparison as a fragment: the two scores, and the staircase from one to the other. */
export function GlueCompare() {
  const [a, b] = COMPARE_LINES;
  return (
    <Surface w={420} brand="glue" label={COMPARE_LABEL} className="bg-card">
      <div className="px-5 pb-2 pt-5">
        <div className="mb-4 grid grid-cols-2">
          <CompareSide line={a} ahead={a.glue > b.glue} />
          <CompareSide line={b} ahead={b.glue > a.glue} className="border-l border-line pl-5" />
        </div>
        <Bridge a={a} b={b} row="h-10" cols="grid-cols-[calc(var(--px)*166)_minmax(0,1fr)_calc(var(--px)*48)]" />
      </div>
    </Surface>
  );
}

/* ─── method: app/method/page.tsx ───────────────────────────────────────── */

/* The page's own MathML for the z-score and the weighted sum, set the same way. */
const Z_SCORE = `<math display="block"><mrow>
  <msub><mi>z</mi><mrow><mi>p</mi><mo>,</mo><mi>i</mi></mrow></msub><mo>=</mo>
  <mfrac>
    <mrow><msub><mi>x</mi><mrow><mi>p</mi><mo>,</mo><mi>i</mi></mrow></msub><mo>−</mo><msub><mover><mi>x</mi><mo>¯</mo></mover><mi>i</mi></msub></mrow>
    <msub><mi>s</mi><mi>i</mi></msub>
  </mfrac>
</mrow></math>`;

const GLUE_SUM = `<math display="block"><mrow>
  <msub><mi>GLUE</mi><mi>p</mi></msub><mo>=</mo>
  <munderover><mo>∑</mo><mrow><mi>i</mi><mo>=</mo><mn>1</mn></mrow><mn>14</mn></munderover>
  <msub><mi>w</mi><mi>i</mi></msub><mo>&#x2062;</mo><msub><mi>z</mi><mrow><mi>p</mi><mo>,</mo><mi>i</mi></mrow></msub>
</mrow></math>`;

const Equation = ({ mathml }: { mathml: string }) => (
  <div
    className="glue-math flex items-center justify-center r-12 border border-line bg-card px-2 py-3 t-16 text-ink"
    dangerouslySetInnerHTML={{ __html: mathml }}
  />
);

function WeightList({ title, indexes, tone }: { title: string; indexes: number[]; tone: string }) {
  return (
    <div>
      <p className={cn("flex h-7 items-center border-b t-13 font-medium", STRONG, tone)}>{title}</p>
      {indexes.map((i) => (
        <p key={i} className="flex h-7 items-center justify-between gap-2 border-b border-line t-12.5 leading-none text-secondary">
          <span className="truncate">{COMPONENTS[i].label}</span>
          <span className={cn("font-mono t-12 tnum", tone)}>{signed(COMPONENTS[i].weight, 1)}</span>
        </p>
      ))}
    </div>
  );
}

/** The formula as the method page states it: standardize each component, weight it, add the fourteen. */
export function GlueMethod() {
  const hl = (b: string) => <b className="glue-hl font-semibold">{b}</b>;
  return (
    <Surface
      w={420}
      brand="glue"
      label="How GLUE is calculated: each of fourteen components is turned into a z-score, multiplied by its weight and summed. Seven credits carry weights from +1.0 to +0.4 and seven debits from −1.1 to −0.3."
      className="bg-ground"
    >
      <div className="px-5 pb-5 pt-5">
        <Meta className="t-11">Method, version 1.1</Meta>
        <p className="mt-1 font-display t-40 font-medium leading-none tracking-[-0.01em]">How GLUE works</p>
        <p className="mt-3.5 flex gap-x-5 whitespace-nowrap font-display t-34 font-medium leading-none text-secondary">
          <span>{hl("G")}ritty</span>
          <span>
            {hl("L")}ow-{hl("U")}sage
          </span>
          <span>{hl("E")}rrorless</span>
        </p>

        <div className="mt-4 grid grid-cols-2 gap-2.5">
          <Equation mathml={Z_SCORE} />
          <Equation mathml={GLUE_SUM} />
        </div>
        <p className="mt-2.5 t-12 leading-[1.5] text-secondary">
          Each raw count becomes a z-score against its comparison pool. Multiply each z-score by its weight and add the
          fourteen results. Credits carry positive weights, debits negative.
        </p>

        <div className="mt-3.5 grid grid-cols-[minmax(0,10fr)_minmax(0,13fr)] gap-x-5">
          <WeightList title="Credits" indexes={CREDIT_INDEXES} tone="text-accent" />
          <WeightList title="Debits" indexes={DEBIT_INDEXES} tone={DEBIT} />
        </div>
      </div>
    </Surface>
  );
}

/* ─── mark ──────────────────────────────────────────────────────────────── */

/** The ledger mark large, with the wordmark and the acronym as the header sets them. */
export function GlueMark() {
  return (
    <Surface
      w={400}
      brand="glue"
      label="The GLUE Index mark: two green credit bars to the right of an axis and one red debit bar to the left, beside the GLUE wordmark and the line Gritty, Low-Usage, Errorless."
      className="bg-ground"
    >
      <div className="flex flex-col items-center px-8 pb-13 pt-14">
        <div className="flex items-center gap-5">
          <Mark className="h-22 w-22" />
          <span className="font-display t-124 font-semibold leading-[0.8] tracking-[0.02em]">GLUE</span>
        </div>
        <p className="mt-7 whitespace-nowrap t-16 text-muted">{ACRONYM}</p>
      </div>
    </Surface>
  );
}

export const SURFACES: SurfaceDef[] = [
  {
    id: "glue-night",
    title: "Glue guys of the night",
    caption:
      "The home page for the night of December 23, 2026. The leader stands over a sentence the site writes from the numbers, then his score itemised as a ledger, with the next nine and the bottom three beside it.",
    tile: GlueNight,
    full: GlueNightFull,
  },
  {
    id: "glue-compare",
    title: "Compare two players",
    caption:
      "Any two player seasons, side by side. The staircase starts at one score, moves by what each column is worth and lands on the other, so the whole gap is accounted for. Every pair has its own address and preview picture.",
    tile: GlueCompare,
    full: GlueCompareFull,
  },
  {
    id: "glue-ledger",
    title: "The ledger",
    caption:
      "One score, itemised. Each of the fourteen rows shows the raw count and the weighted z-score it produced, drawn right in green when it helped and left in red when it hurt, and the rows add up to the total.",
    tile: GlueLedger,
  },
  {
    id: "glue-season",
    title: "Season leaderboard",
    caption:
      "Every player with at least 1,000 minutes in a season, ranked by GLUE, with all fourteen counts beside the score. On the site any row opens to that player's ledger in place. The strip in each row is the sum of what hurt and what helped, on one scale for the whole board.",
    tile: GlueSeason,
    full: GlueSeasonFull,
  },
  {
    id: "glue-value",
    title: "Best value",
    caption:
      "The value view of the current season: players with a positive score and a listed contract, ranked by GLUE per $1M of this season's salary. Salaries and average annual value come from Basketball Reference's contracts table, refreshed by the nightly job.",
    tile: GlueValue,
    full: GlueValueFull,
  },
  {
    id: "glue-player",
    title: "Player page",
    caption:
      "One page per player: his score with the reason in a sentence, where it ranks among everyone who qualified, a bar for each season with the one in progress hatched, and his last ten nights.",
    tile: GluePlayer,
  },
  {
    id: "glue-method",
    title: "The formula",
    caption:
      "Two of the method page's equations and the fourteen weights. Each component is z-scored against its pool, multiplied by its weight and summed, with credits positive and debits negative.",
    tile: GlueMethod,
  },
  {
    id: "glue-mark",
    title: "Ledger mark",
    caption: "The mark is a small ledger: two credits to the right of an axis and one debit to the left, set beside the wordmark as the site's header sets it.",
    tile: GlueMark,
  },
];
