import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";
import { BOARD, CITY, CITY_MARKS, CURVE, FAN, GRID, GRID_LEAGUE, HOVER, METROS, MINE, NOW, SPAN, TEAMS, TITLE_YEARS, VERSUS } from "./fandex-data";
import type { Cell, Chip, Spell } from "./fandex-data";
import { MAP } from "./fandex-map";
import { BOX, FandexMark, MIDDLE, hole, middle, seat, shoe } from "./fandex-mark";
import { Surface } from "./kit";
import type { SurfaceDef } from "./types";

/*
  Fandex, rebuilt from its own components (fandex src/components/*).

  The look is its src/app/globals.css in the light theme: a slate ground, navy
  ink and the green of a pitch, set in Gabarito throughout. A fan's seasons are
  the seats of a horseshoe that is also a stadium, red for bad years through
  white to green for good ones, and a title is a nail hole.

  Nothing on these screens is invented. Every figure is what the product's own
  engine returns for its own data; see fandex-data.ts for how it was produced.
  The fan is someone born in 2005 who follows the Denver clubs: one in each of
  the four big leagues, and the Rapids in MLS.

  One thing differs from the product on purpose. Fandex shows each club's logo,
  loaded from ESPN. This site shows no team logos, so a club is a chip in its
  own colour with its abbreviation, and a plain dot of that colour where the
  product's logo is too small to carry letters. The same goes for league marks:
  here a league's name stands alone. Highlights are the product's green: the
  "Use my team's colour for highlights" switch is drawn off.
*/

/* ─── src/app/globals.css, light theme ──────────────────────────────────── */

const GOOD = "#12824a";
const BAD = "#cf3d2a";
const HEAT_0 = "#ffffff";
/* --empty: a seat nobody sat in. */
const EMPTY = "rgb(18 34 45 / 0.07)";
/* --line-2, the stronger rule. */
const LINE_2 = "rgb(18 34 45 / 0.26)";
const STRONG = "border-[rgb(18_34_45/0.26)]";
const STRONG_BG = "bg-[rgb(18_34_45/0.26)]";
/* .display: the heavy cut of the same family. */
const DISPLAY = "font-display font-extrabold leading-none tracking-[-0.01em] tnum";
/* .num */
const NUM = "tnum";

const px = (n: number) => `calc(var(--px) * ${n})`;
const cols = (...tracks: (number | string)[]) => tracks.map((t) => (typeof t === "number" ? px(t) : t)).join(" ");

/* ─── src/lib/color.ts ──────────────────────────────────────────────────── */

/** Red to green fill for a season, from its z-score. */
function heat(z: number) {
  const p = Math.round(Math.min(1, Math.abs(z) / 2.2) ** 0.8 * 100);
  if (p < 4) return HEAT_0;
  return `color-mix(in oklab, ${z >= 0 ? GOOD : BAD} ${p}%, ${HEAT_0})`;
}

/** The same scale for a 0 to 100 score, neutral at the score of an average team. */
const heatIndex = (index: number, mid: number = FAN.middle) => heat(((index - mid) / Math.max(1, index > mid ? 100 - mid : mid)) * 2.2);

/* ─── src/components/ui.tsx, src/lib/engine.ts ──────────────────────────── */

/** Batting-average style: .575 */
function pct(v: number) {
  const s = v.toFixed(3);
  return v >= 1 ? s : s.replace(/^0/, "");
}

const record = (w: number, l: number, t = 0) => (t ? `${w}-${l}-${t}` : `${w}-${l}`);
const seasonLabel = (league: string, y: number) =>
  league === "NBA" || league === "NHL" ? `${y}-${String((y + 1) % 100).padStart(2, "0")}` : String(y);
const eraLabel = `since ${FAN.from}`;
const LUCK = Math.round(FAN.index);
const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;

/** The title mark: a nail hole for a championship, a small dot for a final that was lost. */
function TitleMark({ className, hollow }: { className?: string; hollow?: boolean }) {
  return (
    <svg viewBox="0 0 10 10" className={cn("shrink-0", className)}>
      {hollow ? <circle cx="5" cy="5" r="2.3" fill="currentColor" /> : <circle cx="5" cy="5" r="3.5" fill="none" stroke="currentColor" strokeWidth="2.2" />}
    </svg>
  );
}

/* Icons from lucide, the set the product uses, at its 1.5 stroke. */
const Icon = ({ d, className }: { d: string[]; className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={cn("shrink-0", className)}>
    {d.map((p) => (
      <path key={p} d={p} />
    ))}
  </svg>
);
const SLIDERS = ["M21 4h-7", "M10 4H3", "M21 12h-9", "M8 12H3", "M21 20h-5", "M12 20H3", "M14 2v4", "M8 10v4", "M16 18v4"];
const MOON = ["M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"];
const DOWNLOAD = ["M12 15V3", "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", "m7 10 5 5 5-5"];
const SHARE = ["M12 2v13", "m16 6-4-4-4 4", "M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"];
const DELETE = ["M10 5a2 2 0 0 0-1.344.519l-6.328 5.74a1 1 0 0 0 0 1.481l6.328 5.741A2 2 0 0 0 10 19h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2z", "m12 9 6 6", "m18 9-6 6"];
const ARROW_RIGHT = ["M5 12h14", "m12 5 7 7-7 7"];
const CHECK = ["M20 6 9 17l-5-5"];
const SEARCH = ["M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16z", "m21 21-4.34-4.34"];
const CHEVRON_DOWN = ["m6 9 6 6 6-6"];
const ARROW_DOWN = ["M12 5v14", "m19 12-7 7-7-7"];
const MINUS = ["M5 12h14"];
const PLUS = ["M5 12h14", "M12 5v14"];
const X = ["M18 6 6 18", "m6 6 12 12"];
const ROTATE = ["M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", "M3 3v5h5"];

/** A club where the product shows its logo: its own colour and its abbreviation. */
function TeamChip({ t, className }: { t: Chip; className?: string }) {
  return (
    <span className={cn("grid shrink-0 place-items-center font-display font-extrabold leading-none", className)} style={{ background: t.color, color: t.ink }}>
      {t.abbr}
    </span>
  );
}

/** The same club where the logo is too small for letters. */
const TeamDot = ({ t, className }: { t: Chip; className?: string }) => (
  <span className={cn("block shrink-0 rounded-full", className)} style={{ background: t.color }} />
);

/** The page header: mark and name, the Scoring button and the theme switch. */
function SiteHeader() {
  return (
    <div className="flex h-14 items-center justify-between border-b px-8">
      <span className="flex items-center gap-2">
        <FandexMark className="h-8 w-8" />
        <span className="font-display t-24 font-black leading-none tracking-[-0.02em]">Fandex</span>
      </span>
      <span className="flex items-center gap-1 text-secondary">
        <span className="flex h-9 items-center gap-2 px-3 t-14">
          <Icon d={SLIDERS} className="h-4 w-4" /> Scoring
        </span>
        <span className="grid h-9 w-9 place-items-center">
          <Icon d={MOON} className="h-4.5 w-4.5" />
        </span>
      </span>
    </div>
  );
}

/** Segmented control from ui.tsx: a raised track with the chosen option on a card. */
function Segmented({ options, value, small }: { options: ReactNode[]; value: number; small?: boolean }) {
  return (
    <span className="inline-flex shrink-0 r-10 bg-raised p-1">
      {options.map((o, i) => (
        <span
          key={i}
          className={cn(
            "flex items-center whitespace-nowrap r-6 px-3 font-semibold",
            small ? "h-7 t-13" : "h-8 t-14",
            i === value ? "bg-card text-ink shadow-[0_0_0_1px_var(--line)]" : "text-secondary"
          )}
        >
          {o}
        </span>
      ))}
    </span>
  );
}

function Switch({ on, children, className }: { on: boolean; children: ReactNode; className?: string }) {
  return (
    <span className={cn("flex items-center gap-2 whitespace-nowrap t-14 text-secondary", className)}>
      <span className={cn("relative h-5 w-8 shrink-0 r-10", on ? "bg-ink" : STRONG_BG)}>
        <span className="absolute top-0.5 h-4 w-4 rounded-full bg-card" style={{ left: px(on ? 14 : 2) }} />
      </span>
      {children}
    </span>
  );
}

/** The three views under the scorecard, with the pool and era on the right. */
function Tabs({ current }: { current: "Rankings" | "Every season" | "Cities" }) {
  return (
    <div className="flex gap-6 border-b">
      {(["Rankings", "Every season", "Cities"] as const).map((l) => (
        <span
          key={l}
          className={cn("flex h-11 items-center t-15", l === current ? "font-semibold text-ink shadow-[inset_0_calc(var(--px)*-2)_0_var(--ink)]" : "text-secondary")}
        >
          {l}
        </span>
      ))}
      <span className={cn(NUM, "ml-auto self-center t-12 text-muted")}>
        {TEAMS} teams · {eraLabel}
      </span>
    </div>
  );
}

const SearchBox = ({ className }: { className?: string }) => (
  <span className={cn("flex h-9 items-center gap-2 r-10 bg-raised px-3 t-14 text-muted", className)}>
    <Icon d={SEARCH} className="h-4 w-4" /> Search
  </span>
);

/* ─── the season tape: src/components/Tape.tsx ──────────────────────────── */

/**
 * One cell per season, with a nail hole over every title and a dot over every
 * lost final. A year the club did not play, or has not finished, is a dashed
 * cell, so columns line up across clubs.
 */
function Tape({ series, first, last, cell }: { series: Cell[]; first: number; last: number; cell: string }) {
  const byYear = new Map(series.map((c) => [c[0], c]));
  const years: number[] = [];
  for (let y = first; y <= last; y++) years.push(y);
  return (
    <div className="flex items-end gap-0.5 pt-3">
      {years.map((y) => {
        const c = byYear.get(y);
        if (!c) return <span key={y} className={cn("min-w-0 flex-1 r-2 border border-dashed", cell)} />;
        return (
          <span key={y} className={cn("relative min-w-0 flex-1 r-2", cell)} style={{ background: heat(c[1]) }}>
            {c[2] > 0 && (
              <TitleMark hollow={c[2] === 2} className={cn("absolute left-1/2 top-[calc(var(--px)*-11)] h-2.25 w-2.25 -translate-x-1/2", c[2] === 1 ? "text-ink" : "text-secondary")} />
            )}
          </span>
        );
      })}
    </div>
  );
}

/** The first and last season under a tape, named the way that league names them. */
function TapeEnds({ league, series, first, last }: { league: string; series: Cell[]; first: number; last: number }) {
  return (
    <div className={cn(NUM, "mt-1 flex justify-between t-12 leading-[1.33] text-muted")}>
      <span>{seasonLabel(league, Math.max(first, series[0][0]))}</span>
      <span>{seasonLabel(league, Math.min(last, series[series.length - 1][0]))}</span>
    </div>
  );
}

function HeatLegend({ className }: { className?: string }) {
  return (
    <span className={cn("flex items-center gap-x-3 whitespace-nowrap t-12 leading-[1.33] text-muted", className)}>
      <span className="flex items-center gap-2">
        <span>Awful</span>
        <span className="flex gap-0.5">
          {[-2.2, -1.4, -0.7, 0, 0.7, 1.4, 2.2].map((z) => (
            <span key={z} className="h-3 w-3 r-2" style={{ background: heat(z) }} />
          ))}
        </span>
        <span>Great</span>
      </span>
      <span className="flex items-center gap-1 text-secondary">
        <TitleMark className="h-2.25 w-2.25" /> title
      </span>
      <span className="flex items-center gap-1 text-secondary">
        <TitleMark hollow className="h-2.25 w-2.25" /> lost the final
      </span>
    </span>
  );
}

/* ─── the horseshoe: src/components/Horseshoe.tsx ───────────────────────── */

/** Every season of every club as a seat, with the fan's number in the middle. */
function Horseshoe({ className }: { className?: string }) {
  const s = shoe(MINE.length, FAN.last - FAN.first + 1);
  const r = hole(s);
  const size = Math.round(Math.min(144, s.inner * 1.1));
  const words = Math.min(21, s.inner * 0.195);
  return (
    <div className={className}>
      <svg viewBox={`0 0 ${BOX.w} ${BOX.h}`} className="block w-full">
        {MINE.map((m, t) => {
          const byYear = new Map(m.series.map((c) => [c[0], c]));
          return (
            <g key={m.name}>
              {Array.from({ length: s.seats }, (_, i) => {
                const c = byYear.get(FAN.first + i);
                return <path key={i} d={seat(s, t, i)} style={{ fill: c ? heat(c[1]) : EMPTY }} />;
              })}
              {m.series.map(([y, , flag]) => {
                if (!flag) return null;
                const at = middle(s, t, y - FAN.first);
                return flag === 1 ? (
                  <circle key={y} cx={at.x} cy={at.y} r={r} fill="var(--card)" stroke="var(--ink)" strokeWidth={Math.max(1.3, r * 0.42)} />
                ) : (
                  <circle key={y} cx={at.x} cy={at.y} r={Math.max(1.2, r * 0.5)} fill="var(--ink)" />
                );
              })}
            </g>
          );
        })}
        <g fill="var(--ink)" fontWeight="600" style={{ fontFamily: "var(--display)" }}>
          <text x="72" y="15" textAnchor="end" fontSize="14">
            {FAN.first}
          </text>
          <text x="288" y="15" fontSize="14">
            {FAN.last}
          </text>
          <text x={MIDDLE.x} y={MIDDLE.y - size * 0.47} textAnchor="middle" fontSize={words}>
            Luckier than
          </text>
          <text x={MIDDLE.x} y={MIDDLE.y + size * 0.34} textAnchor="middle" fontSize={size} fontWeight="900">
            {LUCK}
            <tspan dx={size * 0.05} fontSize={size * 0.42}>
              %
            </tspan>
          </text>
          <text x={MIDDLE.x} y={MIDDLE.y + size * 0.34 + words * 1.5} textAnchor="middle" fontSize={words}>
            of fans
          </text>
        </g>
      </svg>
      {/* The key: the clubs in the order of their tiers. */}
      <div className="mt-2 flex h-7 items-center justify-center gap-2 t-13 text-secondary">
        <span>Outer</span>
        {MINE.map((m) => (
          <TeamChip key={m.name} t={m} className="h-6 w-6 r-6 t-9" />
        ))}
        <span>Inner</span>
      </div>
      <HeatLegend className="mt-2 justify-center" />
    </div>
  );
}

/* ─── the scorecard: src/components/Scorecard.tsx ───────────────────────── */

/**
 * Where the fan lands among the cities, on the same line as the number. A
 * city's mark is the number a fan of its own teams would have in these leagues.
 */
function CityScale() {
  return (
    <div>
      <div className="relative h-15">
        <span className={cn("absolute inset-x-0 bottom-0 h-px", STRONG_BG)} />
        {CITY_MARKS.map((m, i) => (
          <span key={i} className="absolute bottom-0 h-3.5 w-0.5 -translate-x-1/2 bg-muted" style={{ left: `${m}%` }} />
        ))}
        <span className="absolute inset-y-0 flex -translate-x-1/2 flex-col items-center" style={{ left: `${FAN.index}%` }}>
          <span className="r-4 bg-accent px-1.5 t-12 leading-[1.67] text-accent-ink">You</span>
          <span className="w-0.5 flex-1 bg-accent" />
        </span>
      </div>
      <div className={cn(NUM, "mt-1 flex justify-between t-12 leading-[1.33] text-muted")}>
        <span>0%</span>
        <span>50%</span>
        <span>100%</span>
      </div>
      <p className="mt-2 t-12 leading-[1.33] text-muted">Each mark is a city</p>
      <p className="mt-2 text-pretty t-13 leading-[1.54] text-secondary">
        You’ve lived like <span className="text-ink">{FAN.twin}</span>
      </p>
    </div>
  );
}

/** Under the verdict: the club whose season stands out most, on its way to the rows below. */
const LEAD = NOW.find((s) => s.nick === FAN.headline.nick)!;
const SeasonLine = ({ className }: { className?: string }) => (
  <p className={cn("flex items-center gap-2.5 t-15 leading-[1.33]", className)}>
    <TeamChip t={LEAD} className="h-7 w-7 r-6 t-10.5" />
    <span className="underline decoration-[rgb(18_34_45/0.26)] underline-offset-4">
      {LEAD.name} {LEAD.record}, {LEAD.note}
    </span>
    <Icon d={ARROW_DOWN} className="h-4 w-4 text-secondary" />
  </p>
);

const CardHead = () => (
  <div className="flex items-center justify-between gap-3">
    <span className="t-13 leading-[1.54] text-secondary">Fan luck, {eraLabel}</span>
    <span className="flex items-center gap-2 whitespace-nowrap t-14 font-semibold">
      <span className={cn("flex h-9 items-center gap-2 r-10 border px-3", STRONG)}>
        <Icon d={DOWNLOAD} className="h-4 w-4" /> Save picture
      </span>
      <span className="flex h-9 items-center gap-2 r-10 bg-ink px-3 text-ground">
        <Icon d={SHARE} className="h-4 w-4" /> Share
      </span>
    </span>
  </div>
);

const COUNTS = [
  { label: "Finals lost", value: FAN.finalsLost, note: "" },
  { label: "Great seasons", value: FAN.elite, note: "Best 1 in 6" },
  { label: "Awful seasons", value: FAN.dud, note: "Worst 1 in 6" },
];

function Counts({ className }: { className: string }) {
  return (
    <div className={cn("grid gap-x-6 border-t", className)}>
      <div className="col-span-3 py-4">
        <div className="t-13 leading-[1.54] text-secondary">Titles</div>
        <div className={cn(DISPLAY, "mt-2 flex h-10 items-center gap-2 t-36")}>
          {FAN.titles} <TitleMark className="h-4.5 w-4.5 text-accent" />
        </div>
        <div className="mt-2 t-15 leading-[1.33]">{FAN.share}</div>
        <div className="mt-0.5 t-12 leading-[1.33] text-muted">{FAN.average}</div>
      </div>
      {COUNTS.map((s) => (
        <div key={s.label} className="min-w-0 py-4">
          <div className="whitespace-nowrap t-13 leading-[1.54] text-secondary">{s.label}</div>
          <div className={cn(DISPLAY, "mt-2 flex h-10 items-center t-36")}>{s.value}</div>
          <div className="mt-2 t-12 leading-[1.33] text-muted">{s.note}</div>
        </div>
      ))}
    </div>
  );
}

const names = `${MINE.slice(0, -1).map((m) => m.nick).join(", ")} and ${MINE[MINE.length - 1].nick}`;
const scorecardLabel = `Fandex scorecard for a fan born in ${FAN.from} who follows the ${names}: luckier than ${LUCK}% of fans, ${FAN.verdict}. ${FAN.titles} titles, ${FAN.finalsLost} finals lost, ${FAN.elite} great seasons and ${FAN.dud} awful ones. Every season is a seat in a horseshoe with one tier per club, red for bad years through green for good ones.`;

/** The page as a visitor with five teams sees it: the header and their scorecard. */
export function FandexScorecardFull() {
  return (
    <Surface w={960} brand="fandex" label={scorecardLabel} className="bg-ground">
      <SiteHeader />
      <div className="px-8 pb-10 pt-8">
        <div className="r-16 border bg-card">
          <div className="p-8">
            <CardHead />
            <div className="mt-2 grid grid-cols-2 items-center gap-12">
              <Horseshoe />
              <div>
                <p className={cn(DISPLAY, "t-36")}>{FAN.verdict}</p>
                <p className="mt-2 t-16 leading-[1.5] text-secondary">{FAN.line}</p>
                <SeasonLine className="mt-4" />
                <div className="mt-6">
                  <CityScale />
                </div>
                <div className="mt-6 grid gap-y-3 text-pretty t-17 leading-[1.41]">
                  {FAN.story.map((l) => (
                    <p key={l}>{l}</p>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <Counts className="grid-cols-[repeat(3,minmax(0,0.667fr))_repeat(3,minmax(0,1fr))] px-8" />

          <div className="border-t p-8">
            <div className="flex items-center justify-between gap-3">
              <span className="t-15 font-semibold">Season by season</span>
              <HeatLegend />
            </div>
            <div className="mt-4 grid gap-4">
              {MINE.map((s) => (
                <div key={s.name} className="grid grid-cols-[calc(var(--px)*300)_minmax(0,1fr)] items-center gap-x-6">
                  <div className="flex min-w-0 items-center gap-3">
                    <TeamChip t={s} className="h-9 w-9 r-8 t-13" />
                    <div className="min-w-0">
                      <div className="t-15 leading-[1.33]">{s.name}</div>
                      <div className="mt-0.5 t-13 leading-[1.38] text-secondary">{s.line}</div>
                      <div className={cn(NUM, "flex gap-x-3 t-12 leading-[1.33] text-muted")}>
                        <span>{s.place}</span> <span>{record(s.w, s.l, s.t)}</span>
                      </div>
                    </div>
                  </div>
                  <div className="min-w-0">
                    <Tape series={s.series} first={FAN.first} last={FAN.last} cell="h-7" />
                    <TapeEnds league={s.league} series={s.series} first={FAN.first} last={FAN.last} />
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-4 t-12 leading-[1.33] text-muted">Overtime losses count as losses in these hockey records. A third number is ties</p>
          </div>
        </div>
      </div>
    </Surface>
  );
}

/** The scorecard on a phone: the horseshoe, the verdict, where it sits among the cities and the counts. */
export function FandexScorecard() {
  return (
    <Surface w={420} brand="fandex" label={scorecardLabel} className="bg-ground p-3">
      <div className="r-16 border bg-card">
        <div className="p-5">
          <CardHead />
          <Horseshoe className="mt-3" />
          <p className={cn(DISPLAY, "mt-5 t-32")}>{FAN.verdict}</p>
          <p className="mt-2 text-pretty t-15 leading-[1.4] text-secondary">{FAN.line}</p>
          <div className="mt-4">
            <CityScale />
          </div>
        </div>
        <Counts className="grid-cols-3 px-5" />
      </div>
    </Surface>
  );
}

/* ─── this season so far: src/components/ThisSeason.tsx ─────────────────── */

/** A row for each of the fan's clubs that is playing now, and what a title would do. */
export function FandexThisSeason() {
  return (
    <Surface
      w={420}
      brand="fandex"
      label={`Fandex, this season so far, for the same fan. ${NOW.map((s) => `${s.name} ${s.record}, ${s.note}: a title would take the fan from ${LUCK}% to ${Math.round(s.title!)}%`).join(". ")}.`}
      className="bg-ground p-3"
    >
      <div className="r-16 border bg-card p-5">
        <p className="t-15 font-semibold leading-[1.33]">This season so far</p>
        <p className="mt-0.5 t-13 leading-[1.38] text-secondary">{FAN.through}. Not in your number until it ends</p>
        <div className="mt-4 grid gap-4">
          {NOW.map((s) => (
            <div key={s.name} className="flex items-center gap-3">
              <TeamChip t={s} className="h-9 w-9 r-8 t-13" />
              <div className="min-w-0 flex-1">
                <div className="whitespace-nowrap t-15 leading-[1.33]">
                  {s.name} <span className={cn(NUM, "t-14")}>{s.record}</span>
                </div>
                <div className="t-13 leading-[1.38] text-secondary">{s.note}</div>
              </div>
              <div className="flex shrink-0 flex-col items-end gap-0.5 text-secondary">
                <span className={cn(DISPLAY, "t-28 text-ink")}>
                  {Math.round(s.title!)}
                  <span className="t-18 text-muted">%</span>
                </span>
                <span className="t-13 leading-[1.23]">from {LUCK}% with a title</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Surface>
  );
}

/* ─── two fans side by side: src/components/Versus.tsx ──────────────────── */

const VS_ROWS: { name: string; key: "titles" | "finalsLost" | "awful"; unit?: string; better: 0 | 1 | null }[] = [
  { name: "Titles", key: "titles", better: VERSUS[0].titles > VERSUS[1].titles ? 0 : 1 },
  { name: "Finals lost", key: "finalsLost", better: null },
  { name: "Share of seasons that were awful", key: "awful", unit: "%", better: VERSUS[0].awful < VERSUS[1].awful ? 0 : 1 },
];

/** A friend's result with the visitor's own next to it. */
export function FandexVersus() {
  const [a, b] = VERSUS;
  return (
    <Surface
      w={420}
      brand="fandex"
      label={`Two fans compared on Fandex. You, born in 2005 with five Denver clubs, are luckier than ${a.n}% of fans. They, born in 1990 with the ${b.names.join(" and the ")}, are luckier than ${b.n}%. ${VS_ROWS.map((r) => `${r.name}: ${a[r.key]}${r.unit ?? ""} against ${b[r.key]}${r.unit ?? ""}`).join(". ")}.`}
      className="bg-ground p-3"
    >
      <div className="r-16 border bg-card p-5">
        <p className="t-20 font-semibold leading-[1.4]">You had it better, by {a.n - b.n} points</p>
        <div className="mt-5 grid grid-cols-2 gap-x-6">
          {VERSUS.map((s, i) => (
            <div key={s.years} className="min-w-0">
              <div className="t-17 font-semibold leading-[1.41]">{i ? "Them" : "You"}</div>
              <div className="t-13 leading-[1.54] text-secondary">{s.years}</div>
              <div className="mt-2 flex gap-1">
                {s.teams.map((t) => (
                  <TeamChip key={t.nick} t={t} className="h-6 w-6 r-6 t-9" />
                ))}
              </div>
              <p className="mt-3 t-15 leading-[1.47]">Luckier than</p>
              <p className={cn(DISPLAY, "my-2 t-84")}>
                {s.n}
                <span className="t-34 text-muted">%</span>
              </p>
              <p className="t-15 leading-[1.47]">of fans</p>
              <p className="mt-2 t-17 font-semibold leading-[1.41]">{s.title}</p>
            </div>
          ))}
        </div>
        <div className="mt-4">
          {VS_ROWS.map((r) => (
            <div key={r.name} className="grid grid-cols-2 gap-x-6 border-t pt-2">
              <span className="col-span-2 t-13 leading-[1.54] text-secondary">{r.name}</span>
              {VERSUS.map((s, i) => (
                <span key={s.years} className={cn(DISPLAY, "flex h-10 items-center gap-2 pb-1 t-28", r.better === i && "text-accent")}>
                  {s[r.key]}
                  {r.unit}
                  {r.better === i && <Icon d={CHECK} className="h-4.5 w-4.5 [stroke-width:2]" />}
                </span>
              ))}
            </div>
          ))}
        </div>
        <p className="border-t pt-3 t-13 leading-[1.54] text-secondary">Each fan is measured against fans of the same leagues, over their own years</p>
        <div className="mt-5 flex h-14 items-center justify-center gap-2 r-12 bg-ink t-18 font-semibold text-ground">
          <Icon d={SHARE} className="h-5 w-5" /> Send it back
        </div>
      </div>
    </Surface>
  );
}

/* ─── rankings: src/components/Rankings.tsx ─────────────────────────────── */

/* src/lib/types.ts: the big four, which every view leads with, then the other five. */
const LEAGUES = ["All", "NFL", "NBA", "MLB", "NHL", "MLS", "WNBA", "NWSL", "PWHL", "CFL"];
const isMine = (name: string) => MINE.some((m) => m.name === name);
const rankingsLabel = `Fandex rankings ${eraLabel}: ${TEAMS} franchises of nine leagues by team score, from 0 to 100. ${BOARD[0].name} are first, then ${BOARD[1].name} and ${BOARD[2].name}.`;

const ScoreNote = ({ children, className }: { children: ReactNode; className?: string }) => (
  <p className={cn("text-pretty t-13 leading-[1.54] text-secondary", className)}>
    {children} An average team is at {Math.round(FAN.middle)}. Not the % on your card, which is how many fans had it worse
  </p>
);

/** The score column: a bar on the red to green scale, then the number. */
function Score({ index, bar }: { index: number; bar: boolean }) {
  return (
    <span className="flex items-center justify-end gap-2">
      {bar && (
        <span className="h-2 flex-1 overflow-hidden r-2 bg-raised">
          <span className="block h-full r-2" style={{ width: `${Math.max(2, index)}%`, background: heatIndex(index) }} />
        </span>
      )}
      <span className={cn(NUM, "w-7 text-right t-13 text-ink")}>{Math.round(index)}</span>
      {bar && <Icon d={CHEVRON_DOWN} className="h-3.5 w-3.5 text-muted" />}
    </span>
  );
}

const Titles = ({ n }: { n: number }) => (
  <span className={cn(NUM, "flex items-center justify-end gap-1 t-13", n ? "text-ink" : "text-muted")}>
    {n > 0 && <TitleMark className="h-2.5 w-2.5 text-accent" />}
    {n}
  </span>
);

const MineBar = () => <span className="absolute inset-y-2 left-0 w-0.75 r-0.5 bg-accent" />;

/** The Rankings tab at desk width: every column, sorted by score. */
export function FandexRankingsFull() {
  const grid: CSSProperties = { gridTemplateColumns: cols(40, "minmax(0,1fr)", 56, 80, 64, 80, 180) };
  return (
    <Surface w={960} brand="fandex" label={rankingsLabel} className="bg-ground">
      <div className="px-8 pb-8 pt-4">
        <Tabs current="Rankings" />
        <div className="mt-6 flex items-center gap-3">
          <Segmented options={LEAGUES} value={0} small />
          <SearchBox className="min-w-0 flex-1" />
          <Switch on className="t-13">
            Inactive franchises
          </Switch>
        </div>
        <ScoreNote className="mt-4">Team score, from 0 for the worst team in these years to 100 for the best.</ScoreNote>

        <div className="mt-2">
          <div className={cn("grid h-10 items-center gap-x-3 border-b px-2 t-12 text-muted", STRONG)} style={grid}>
            <span className="text-right">#</span>
            <span>Team</span>
            {["Yrs", "Win rate", "Titles", "Lost final"].map((h) => (
              <span key={h} className="whitespace-nowrap text-right">
                {h}
              </span>
            ))}
            {/* The score sits left of the row chevron, so its header stops there too. */}
            <span className="flex items-center justify-end gap-1 pr-5.5 text-ink">
              <Icon d={ARROW_DOWN} className="h-3 w-3" /> Score
            </span>
          </div>
          {BOARD.map((s) => (
            <div key={s.name} className="border-b">
              <div className={cn("relative grid h-12 items-center gap-x-3 r-8 px-2", isMine(s.name) && "bg-raised")} style={grid}>
                {isMine(s.name) && <MineBar />}
                <span className={cn(NUM, "text-right t-13 text-muted")}>{s.rank}</span>
                <span className="flex min-w-0 items-center gap-3">
                  <TeamChip t={s} className="h-7 w-7 r-6 t-10.5" />
                  <span className="min-w-0">
                    <span className="block truncate t-14 leading-[1.43]">{s.name}</span>
                    <span className="block truncate t-12 leading-[1.33] text-muted">
                      {s.league} · {s.metro}
                    </span>
                  </span>
                </span>
                <span className={cn(NUM, "text-right t-13 text-secondary")}>{s.seasons}</span>
                <span className={cn(NUM, "text-right t-13 text-ink")}>{pct(s.pct)}</span>
                <Titles n={s.titles} />
                <span className={cn(NUM, "text-right t-13 text-secondary")}>{s.finalsLost}</span>
                <Score index={s.index} bar />
              </div>
            </div>
          ))}
        </div>
      </div>
    </Surface>
  );
}

/** The top of the board on a phone: rank, club, win rate, titles and score. */
export function FandexRankings() {
  const grid: CSSProperties = { gridTemplateColumns: cols(20, "minmax(0,1fr)", 52, 44, 52) };
  return (
    <Surface w={420} brand="fandex" label={rankingsLabel} className="bg-ground px-4 pb-0 pt-4">
      {/* Ten options do not fit a phone, so the control scrolls sideways and runs off the edge. */}
      <div className="-mr-4 overflow-hidden">
        <Segmented options={LEAGUES} value={0} small />
      </div>
      <ScoreNote className="mt-3">Team score, from 0 for the worst team in these years to 100 for the best.</ScoreNote>
      <div className="mt-2">
        <div className={cn("grid h-9 items-center gap-x-2 border-b px-2 t-12 text-muted", STRONG)} style={grid}>
          <span className="text-right">#</span>
          <span>Team</span>
          <span className="whitespace-nowrap text-right">Win rate</span>
          <span className="text-right">Titles</span>
          <span className="flex items-center justify-end gap-0.5 text-ink">
            <Icon d={ARROW_DOWN} className="h-3 w-3" /> Score
          </span>
        </div>
        {BOARD.slice(0, 10).map((s) => (
          <div key={s.name} className="grid h-12 items-center gap-x-2 border-b px-2" style={grid}>
            <span className={cn(NUM, "text-right t-13 text-muted")}>{s.rank}</span>
            <span className="flex min-w-0 items-center gap-2">
              <TeamChip t={s} className="h-7 w-7 r-6 t-10.5" />
              <span className="min-w-0">
                <span className="block truncate t-14 leading-[1.43]">{s.nick}</span>
                {/* A phone row has no room for the city, so the product shows the league alone. */}
                <span className="block t-11 leading-[1.33] text-muted">{s.league}</span>
              </span>
            </span>
            <span className={cn(NUM, "text-right t-13 text-ink")}>{pct(s.pct)}</span>
            <Titles n={s.titles} />
            <Score index={s.index} bar={false} />
          </div>
        ))}
      </div>
    </Surface>
  );
}

/* ─── every season: src/components/Seasons.tsx ──────────────────────────── */

const GRID_SPAN = SPAN[GRID_LEAGUE as keyof typeof SPAN];
const GRID_YEARS: number[] = [];
for (let y = GRID_SPAN.first; y <= GRID_SPAN.last; y++) GRID_YEARS.push(y);
const seasonsLabel = `Fandex, every ${GRID_LEAGUE} season ${eraLabel}: one row per club, best to worst over the span, one cell per season red for a bad year through green for a good one, with a nail hole on each title. The ${HOVER.name}' ${HOVER.y} season is picked out: ${record(HOVER.w, HOVER.l, HOVER.t)} and champions.`;

/** ui.tsx rating: the plain word for a season a full standard deviation clear of the league either way. */
const rating = (z: number) => (z >= 1 ? " · great season" : z <= -1 ? " · awful season" : "");

/** The line above the grid, reading the season under the pointer. */
const HOVER_TAIL = `${rating(HOVER.z)}${HOVER.champ ? " · champions" : HOVER.runnerUp ? " · lost the final" : ""}`;

/** On a phone the line is too long for one row, so it breaks before the words about the season. */
const HoverLine = ({ className, stack }: { className?: string; stack?: boolean }) => (
  <p className={cn(NUM, "whitespace-nowrap leading-[1.54] text-secondary", className)}>
    <span className="text-ink">{HOVER.name}</span> · {seasonLabel(GRID_LEAGUE, HOVER.y)} · {record(HOVER.w, HOVER.l, HOVER.t)} · {pct(HOVER.pct)}
    {stack ? <span className="block">{HOVER_TAIL.replace(/^ · /, "")}</span> : HOVER_TAIL}
  </p>
);

function SeasonGrid({ rows, label, row, cell, text, mark, dot, every }: { rows: typeof GRID; label: string; row: string; cell: string; text: string; mark: string; dot: string; every: number }) {
  return (
    <div>
      <div className="flex h-6 items-end">
        <span className={cn("shrink-0", label)} />
        <div className="flex flex-1 gap-0.5">
          {GRID_YEARS.map((y) => (
            <span key={y} className={cn(NUM, "relative h-4 min-w-0 flex-1 t-11 leading-[1.45] text-muted")}>
              {y % every === 0 && y <= GRID_SPAN.last - 2 && <span className="absolute left-0">{y}</span>}
            </span>
          ))}
        </div>
      </div>
      {rows.map((s) => {
        const byYear = new Map(s.series.map((c) => [c[0], c]));
        const mine = isMine(s.name);
        return (
          <div key={s.name} className={cn("flex items-center", row)}>
            <span className={cn("flex shrink-0 items-center gap-2 pr-3", label)}>
              <span className={cn(NUM, "w-5 shrink-0 text-right t-12 text-muted")}>{s.leagueRank}</span>
              <TeamDot t={s} className={dot} />
              <span className={cn("truncate", text, mine ? "font-semibold text-ink" : "text-secondary")}>{s.nick}</span>
              {mine && <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />}
            </span>
            <div className="flex flex-1 gap-0.5">
              {GRID_YEARS.map((y) => {
                const c = byYear.get(y);
                if (!c) return <span key={y} className={cn("min-w-0 flex-1", cell)} />;
                const picked = mine && y === HOVER.y;
                return (
                  <span
                    key={y}
                    className={cn("grid min-w-0 flex-1 place-items-center r-2", cell, picked && "shadow-[0_0_0_calc(var(--px)*1.5)_var(--ink)]")}
                    style={{ background: heat(c[1]) }}
                  >
                    {c[2] > 0 && <TitleMark hollow={c[2] === 2} className={cn(mark, Math.abs(c[1]) > 1.2 ? "text-white" : "text-ink")} />}
                  </span>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}

/** The Every season tab: all 32 clubs of one league against every season in the span. */
export function FandexSeasonsFull() {
  return (
    <Surface w={960} brand="fandex" label={seasonsLabel} className="bg-ground">
      <div className="px-8 pb-8 pt-4">
        <Tabs current="Every season" />
        <div className="mt-6 flex items-center justify-between gap-3">
          <Segmented options={LEAGUES.slice(1)} value={0} small />
          <HeatLegend />
        </div>
        <HoverLine className="mt-4 whitespace-nowrap t-13" />
        <div className="mt-2">
          <SeasonGrid rows={GRID} label="w-47" row="h-7" cell="h-6" text="t-13" mark="h-2.5 w-2.5" dot="h-5 w-5" every={2} />
        </div>
      </div>
    </Surface>
  );
}

/** The top half of the same grid on a phone. */
export function FandexSeasons() {
  return (
    <Surface w={420} brand="fandex" label={seasonsLabel} className="bg-ground px-4 pb-0 pt-4">
      <Segmented options={LEAGUES.slice(1)} value={0} small />
      <HoverLine className="mt-3 t-11" stack />
      <div className="mt-1">
        <SeasonGrid rows={GRID.slice(0, 16)} label="w-33" row="h-6.5" cell="h-5.5" text="t-12" mark="h-2 w-2" dot="h-3.5 w-3.5" every={4} />
      </div>
    </Surface>
  );
}

/* ─── cities: src/components/Cities.tsx ─────────────────────────────────── */

const radius = (n: number) => 5 + Math.sqrt(n) * 4.5;
const ACTIVE = METROS.find((m) => m.name === CITY.name)!;
/* Big circles first, so a small city is drawn on top of a large neighbour. */
const DRAW_ORDER = [...METROS].sort((a, b) => b.teams.length - a.teams.length);
const citiesLabel = `Fandex cities ${eraLabel}: ${METROS.length} metro areas ranked by the seasons their teams played there. ${METROS[0].name} is first at ${Math.round(METROS[0].index)}, ${METROS[1].name} second. ${ACTIVE.name} is number ${ACTIVE.rank} at ${Math.round(ACTIVE.index)}, with ${plural(ACTIVE.titles, "title", "titles")}.`;

/** The line under a club on a city card: its record there, then where the franchise stands or where it went. */
function spellLine(s: Spell) {
  if (s.current) return `${pct(s.pct)} · #${s.rank} of ${TEAMS}${s.seasons < s.franchiseSeasons ? ` · since ${s.first}` : ""}`;
  return `${pct(s.pct)} · ${s.first === s.last ? s.first : `${s.first} to ${s.last}`} · now ${s.now}`;
}

function CityRow({ m }: { m: (typeof METROS)[number] }) {
  const on = m.name === ACTIVE.name;
  /* Only clubs still in town. */
  const here = m.teams.filter((t) => t.current);
  return (
    <div className={cn("relative grid h-10 grid-cols-[calc(var(--px)*28)_minmax(0,1fr)_auto_calc(var(--px)*32)] items-center gap-3 r-8 px-2", on && "bg-raised")}>
      {on && <MineBar />}
      <span className={cn(NUM, "text-right t-12 text-muted")}>{m.rank}</span>
      <span className="truncate t-14">{m.name}</span>
      <span className="flex -space-x-1">
        {here.slice(0, 5).map((t, i) => (
          <TeamDot key={i} t={t} className="h-4.5 w-4.5 shadow-[0_0_0_calc(var(--px)*1.5)_var(--ground)]" />
        ))}
        {here.length === 0 && <span className="t-12 text-muted">No team now</span>}
      </span>
      <span className={cn(NUM, "text-right t-13 text-ink")}>{Math.round(m.index)}</span>
    </div>
  );
}

/** The chosen city: its rank and totals, then each of its clubs with its place on the full board. */
function CityCard({ columns, className, short }: { columns: string; className?: string; short?: boolean }) {
  return (
    <div className={cn("r-16 border bg-card", className)}>
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <span className="t-20 font-semibold leading-[1.4]">{ACTIVE.name}</span>
        <span className={cn(NUM, "t-13 text-secondary")}>
          #{ACTIVE.rank} of cities · city score {Math.round(ACTIVE.index)} · {pct(ACTIVE.pct)} · {plural(ACTIVE.titles, "title", "titles")}
          {!short && ` · ${ACTIVE.finalsLost} finals lost`}
        </span>
      </div>
      <div className={cn("mt-4 grid gap-x-6 gap-y-2", columns)}>
        {CITY.teams.map((s) => (
          <div key={s.name} className="flex h-10 items-center gap-3">
            <TeamChip t={s} className={cn("h-7 w-7 r-6 t-10.5", !s.current && "opacity-60")} />
            <span className="min-w-0 flex-1">
              <span className="block truncate t-14 leading-[1.43]">{s.name}</span>
              <span className={cn(NUM, "block truncate t-12 leading-[1.33] text-muted")}>{spellLine(s)}</span>
            </span>
            {s.titles > 0 && (
              <span className={cn(NUM, "flex items-center gap-1 t-13")}>
                <TitleMark className="h-2.5 w-2.5 text-accent" /> {s.titles}
              </span>
            )}
            <span className={cn(NUM, "w-7 text-right t-13 text-secondary")}>{Math.round(s.index)}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/** The Cities tab: the map, the chosen city's card, and the ranked list beside them. */
export function FandexCitiesFull() {
  return (
    <Surface w={960} brand="fandex" label={citiesLabel} className="bg-ground">
      <div className="px-8 pb-8 pt-4">
        <Tabs current="Cities" />
        <ScoreNote className="mt-6">City score, from 0 to 100, counting every team a city has had in these years.</ScoreNote>
        <div className="mt-4 grid grid-cols-[minmax(0,1fr)_calc(var(--px)*340)] gap-6">
          <div className="min-w-0">
            <div className="overflow-hidden r-16 border bg-card">
              <svg viewBox={`0 0 ${MAP.w} ${MAP.h}`} className="block w-full">
                <path d={MAP.other} fill="var(--raised)" opacity="0.5" />
                <path d={MAP.land} fill="var(--raised)" />
                <path d={MAP.lakes} fill="var(--card)" />
                <path d={MAP.states} fill="none" stroke={LINE_2} strokeWidth="0.6" vectorEffect="non-scaling-stroke" />
                {DRAW_ORDER.map((m) => {
                  const on = m.name === ACTIVE.name;
                  const r = radius(m.teams.length);
                  return (
                    <g key={m.name} transform={`translate(${m.x} ${m.y})`}>
                      {on && <circle r={r + 4} fill="none" stroke="var(--accent)" strokeWidth="1.5" />}
                      <circle r={r} style={{ fill: heatIndex(m.index) }} stroke={on ? "var(--ink)" : "var(--card)"} strokeWidth={on ? 1.75 : 1} />
                    </g>
                  );
                })}
                {/* The product sets this label at 13 map units. The map is drawn smaller here, so it is set larger to read the same size. */}
                <text
                  transform={`translate(${ACTIVE.x} ${ACTIVE.y - radius(ACTIVE.teams.length) - 12})`}
                  textAnchor="middle"
                  fontSize="22"
                  fontWeight="600"
                  fill="var(--ink)"
                  stroke="var(--card)"
                  strokeWidth="6"
                  paintOrder="stroke"
                  strokeLinejoin="round"
                >
                  {ACTIVE.name} · city score {Math.round(ACTIVE.index)}
                </text>
              </svg>
            </div>
            <div className="mt-3 flex items-center gap-x-4 t-12 leading-[1.33] text-muted">
              <span className="flex items-center gap-2">
                Cursed
                <span className="flex gap-0.5">
                  {[2, 18, 34, 50, 66, 82, 98].map((v) => (
                    <span key={v} className="h-3 w-3 rounded-full" style={{ background: heatIndex(v, 50) }} />
                  ))}
                </span>
                Charmed
              </span>
              <span>Bigger circle, more teams</span>
              <span className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full border-accent bw-1.5" /> Your cities
              </span>
            </div>
            {/* One column: at this width two would cut the club names short. */}
            <CityCard columns="grid-cols-1" className="mt-4 p-8" />
          </div>

          {/* The list scrolls in the product. It is drawn scrolled to where the chosen city sits. */}
          <div>
            {METROS.slice(ACTIVE.rank - 18, ACTIVE.rank + 3).map((m) => (
              <CityRow key={m.name} m={m} />
            ))}
          </div>
        </div>
      </div>
    </Surface>
  );
}

/** Cities on a phone: the chosen city's card over the top of the ranked list. */
export function FandexCities() {
  return (
    <Surface w={420} brand="fandex" label={citiesLabel} className="bg-ground px-4 pb-0 pt-4">
      <CityCard columns="grid-cols-1" className="p-5" short />
      <div className="mt-3">
        {METROS.slice(0, 7).map((m) => (
          <CityRow key={m.name} m={m} />
        ))}
      </div>
    </Surface>
  );
}

/* ─── the birth-year chart: src/components/Curve.tsx ────────────────────── */

const settled = CURVE.filter((p) => p[2]);
const UNTIL = settled[settled.length - 1][0];
const titlesSince = (y: number) => TITLE_YEARS.filter((t) => t >= y).length;
/* Of years that read the same, the luckiest is the one with the most titles, then the latest. */
const BEST = settled.reduce((a, p) => ((Math.round(p[1]) - Math.round(a[1]) || titlesSince(p[0]) - titlesSince(a[0])) >= 0 ? p : a));
const WORST = settled.reduce((a, p) => (Math.round(p[1]) <= Math.round(a[1]) ? p : a));
/* The second birthday starts a generation before the fan's own. */
const OTHER = CURVE.find((p) => p[0] === FAN.from - 30)!;
const YOU: [number, number, number] = [FAN.from, FAN.index, 1];

const BIRTHDAYS = [
  { label: "You, born", p: YOU, fill: "var(--accent)", stroke: "var(--card)" },
  { label: "Someone born", p: OTHER, fill: "var(--card)", stroke: "var(--ink)" },
  { label: "Luckiest, born", p: BEST, fill: GOOD, stroke: "var(--card)" },
];

/** The same clubs from another birthday: the fan's own, a second year to try, and the luckiest. */
export function FandexCurve() {
  const W = 352;
  const H = 190;
  const pad = { l: 38, r: 6, t: 10, b: 26 };
  const min = CURVE[0][0];
  const max = CURVE[CURVE.length - 1][0];
  const x = (y: number) => pad.l + ((y - min) / (max - min)) * (W - pad.l - pad.r);
  const yy = (v: number) => pad.t + (1 - v / 100) * (H - pad.t - pad.b);
  const line = (points: typeof CURVE) => points.map((p, i) => `${i ? "L" : "M"}${x(p[0]).toFixed(1)} ${yy(p[1]).toFixed(1)}`).join(" ");
  const ticks: number[] = [];
  for (let y = Math.ceil(min / 20) * 20; y <= max; y += 20) ticks.push(y);
  return (
    <Surface
      w={420}
      brand="fandex"
      label={`Fandex, luck by birth year for the same Denver clubs. ${BIRTHDAYS.map((b) => `${b.label} ${b.p[0]}: ${Math.round(b.p[1])}%, ${plural(titlesSince(b.p[0]), "title", "titles")} seen`).join(". ")}. Unluckiest year to be born: ${WORST[0]}, at ${Math.round(WORST[1])}%.`}
      className="bg-ground p-3"
    >
      <div className="r-16 border bg-card p-5">
        <p className="t-15 font-semibold leading-[1.33]">Same teams, another birthday</p>
        <p className="mt-1 t-13 leading-[1.54] text-secondary">Try a parent, a child or a friend. Type a year, or tap the chart</p>
        <div className="mt-2">
          {BIRTHDAYS.map((b, i) => (
            <div key={b.label} className={cn("flex items-center justify-between py-3", i > 0 && "border-t")}>
              <div>
                <div className="flex items-center gap-2 t-13 leading-[1.54] text-secondary">
                  <svg viewBox="0 0 12 12" className="h-3 w-3">
                    <circle cx="6" cy="6" r="5" fill={b.fill} stroke={b.stroke} strokeWidth="1.5" />
                  </svg>
                  {b.label}
                </div>
                <div className="mt-1 flex h-9 items-center gap-2">
                  <span className={cn(DISPLAY, "t-28", i === 1 && cn("mr-1 border-b-[calc(var(--px)*2)] border-dashed", STRONG))}>{b.p[0]}</span>
                  {i === 1 &&
                    [MINUS, PLUS].map((d, k) => (
                      <span key={k} className={cn("grid h-9 w-9 place-items-center r-10 border text-secondary", STRONG)}>
                        <Icon d={d} className="h-4 w-4" />
                      </span>
                    ))}
                </div>
              </div>
              <div className="flex flex-col items-end gap-1">
                <span className={cn(DISPLAY, "t-44")}>
                  {Math.round(b.p[1])}
                  <span className="t-24 text-muted">%</span>
                </span>
                <span className="t-13 leading-[1.54] text-secondary">{plural(titlesSince(b.p[0]), "title", "titles")} seen</span>
              </div>
            </div>
          ))}
        </div>
        <svg viewBox={`0 0 ${W} ${H}`} className="mt-4 block w-full">
          {[0, 50, 100].map((v) => (
            <g key={v}>
              <line x1={pad.l} x2={W - pad.r} y1={yy(v)} y2={yy(v)} stroke="var(--line)" strokeDasharray={v === 50 ? undefined : "2 4"} />
              <text x={0} y={yy(v) + 4} fontSize="12" fill="var(--muted)">
                {v}%
              </text>
            </g>
          ))}
          {ticks.map((y) => (
            <text key={y} x={x(y)} y={H - 5} textAnchor="middle" fontSize="12" fill="var(--muted)">
              {y}
            </text>
          ))}
          <path d={line(settled)} fill="none" stroke="var(--ink)" strokeWidth="1.75" strokeLinejoin="round" strokeLinecap="round" />
          {/* The line fades where the years are too recent to count. */}
          <path d={line(CURVE.filter((p) => p[0] >= UNTIL))} fill="none" stroke="var(--ink)" strokeOpacity="0.3" strokeWidth="1.75" strokeLinejoin="round" />
          {[...BIRTHDAYS].reverse().map((b) => (
            <circle key={b.label} cx={x(b.p[0])} cy={yy(b.p[1])} r="5.5" fill={b.fill} stroke={b.stroke} strokeWidth="2" />
          ))}
        </svg>
        <p className="mt-2 t-13 leading-[1.54] text-secondary">
          Unluckiest year to be born: {WORST[0]} ({Math.round(WORST[1])}%). Years after {UNTIL} are too short to call
        </p>
      </div>
    </Surface>
  );
}

/* ─── the first question: src/components/Welcome.tsx, YearDial.tsx ──────── */

/** The setup's first step on a phone: the horseshoe has just taken a seat for every season since the year typed. */
export function FandexSetup() {
  const s = shoe(1, FAN.last - FAN.from + 1);
  const key = "grid h-11 place-items-center r-10 t-22";
  const step = cn("absolute bottom-0 grid h-11 w-11 place-items-center r-10 border bg-card text-secondary", STRONG);
  return (
    <Surface
      w={390}
      brand="fandex"
      label={`Fandex setup, first question: what year were you born. ${FAN.from} is typed inside a horseshoe with one seat for each season from ${FAN.from} to ${FAN.last}, above a number pad and the buttons Just browse, Use all time and Next.`}
      className="bg-card"
    >
      <div className="flex h-14 items-center justify-between border-b px-4">
        <span className="flex items-center gap-2">
          <FandexMark className="h-8 w-8" />
          <span className="font-display t-24 font-black leading-none tracking-[-0.02em]">Fandex</span>
        </span>
      </div>
      <div className="px-4 pb-4 pt-5 text-center">
        <p className={cn(DISPLAY, "t-27")}>What year were you born</p>
        <p className="mx-auto mt-2 text-balance t-15 leading-[1.47] text-secondary">
          Fandex adds up every season your teams have played since. You can switch to all time or any span of years afterwards
        </p>
        <div className="relative mt-4">
          <svg viewBox={`0 0 ${BOX.w} ${BOX.h}`} className="mx-auto block w-62">
            {Array.from({ length: s.seats }, (_, i) => (
              <path key={i} d={seat(s, 0, i)} fill="var(--ink)" />
            ))}
            <g fill="var(--ink)" style={{ fontFamily: "var(--display)" }}>
              <text x="72" y="15" textAnchor="end" fontSize="17" fontWeight="600">
                {FAN.from}
              </text>
              <text x="288" y="15" fontSize="17" fontWeight="600">
                {FAN.last}
              </text>
              <text x={MIDDLE.x} y={MIDDLE.y + 28} textAnchor="middle" fontSize="85" fontWeight="800" letterSpacing="-0.85">
                {FAN.from}
              </text>
            </g>
            <line x1="92" x2="268" y1={MIDDLE.y + 44} y2={MIDDLE.y + 44} stroke="var(--ink)" strokeWidth="3" />
          </svg>
          <span className={cn(step, "left-0")}>
            <Icon d={MINUS} className="h-4 w-4" />
          </span>
          <span className={cn(step, "right-0")}>
            <Icon d={PLUS} className="h-4 w-4" />
          </span>
        </div>
        <div className={cn(NUM, "mt-6 grid grid-cols-3 gap-2")}>
          {["1", "2", "3", "4", "5", "6", "7", "8", "9"].map((d) => (
            <span key={d} className={cn(key, "bg-raised")}>
              {d}
            </span>
          ))}
          <span className={cn(key, "col-start-2 bg-raised")}>0</span>
          <span className={cn(key, "text-secondary")}>
            <Icon d={DELETE} className="h-5.5 w-5.5" />
          </span>
        </div>
      </div>
      <div className="flex h-17 items-center gap-1 border-t px-4 t-15 font-semibold">
        <span className="px-2 text-secondary">Just browse</span>
        <span className="ml-auto px-3 text-secondary">Use all time</span>
        <span className="flex h-11 items-center gap-2 r-10 bg-ink px-5 text-ground">
          Next <Icon d={ARROW_RIGHT} className="h-4 w-4" />
        </span>
      </div>
    </Surface>
  );
}

/* ─── scoring: src/components/Tune.tsx ──────────────────────────────────── */

/* src/lib/engine.ts DEFAULT_WEIGHTS, with the notes the panel prints under each. */
const PARTS = [
  { label: "Overall record", weight: 50, note: "Total wins and losses across the whole span" },
  { label: "Typical season", weight: 30, note: "How good an ordinary year was, so ten great years and ten terrible ones don’t cancel out" },
  { label: "Championships", weight: 20, note: "Titles won against what an average club would have won" },
];
const WEIGHT_SUM = PARTS.reduce((a, p) => a + p.weight, 0);

/** The Scoring panel: the three weights, the leagues counted, recency, and the buttons that close it. */
export function FandexScoring() {
  return (
    <Surface
      w={420}
      brand="fandex"
      label="The Fandex scoring panel: overall record at 50%, typical season at 30% and championships at 20%, each on a slider, all nine leagues counted, inactive franchises included, recency set to all seasons counting equally, and seasons in progress left out."
      className="bg-card"
    >
      <div className="flex h-14 items-center justify-between border-b px-6">
        <span className="t-15 font-semibold">Scoring</span>
        <Icon d={X} className="h-4.5 w-4.5 text-secondary" />
      </div>
      <div className="px-6 py-6">
        <p className="t-13 text-secondary">What counts as a good life as a fan</p>
        <div className="mt-4 grid gap-5">
          {PARTS.map((p) => (
            <div key={p.label}>
              <div className="flex items-baseline justify-between">
                <span className="t-14">{p.label}</span>
                <span className={cn(NUM, "t-13 text-secondary")}>{Math.round((p.weight / WEIGHT_SUM) * 100)}%</span>
              </div>
              <div className="relative mt-2 h-5">
                <span className={cn("absolute inset-x-0 top-1/2 h-1 -translate-y-1/2 r-2", STRONG_BG)} />
                <span className="absolute left-0 top-1/2 h-1 -translate-y-1/2 r-2 bg-ink" style={{ width: `${p.weight}%` }} />
                <span
                  className="absolute top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-ink bg-card bw-1.5"
                  style={{ left: `${p.weight}%` }}
                />
              </div>
              <p className="mt-1 t-12 leading-[1.33] text-muted">{p.note}</p>
            </div>
          ))}
        </div>

        <p className="mt-7 t-13 text-secondary">Leagues counted</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {LEAGUES.slice(1).map((l) => (
            <span key={l} className={cn(NUM, "flex h-8 items-center r-8 bg-ink px-3 t-13 text-ground")}>
              {l}
            </span>
          ))}
        </div>
        <p className="mt-2 t-12 leading-[1.33] text-muted">Switch a league off to leave it out of the rankings, the cities and your number</p>

        <p className="mt-7 t-13 text-secondary">Franchises</p>
        <Switch on className="mt-3">
          Include inactive franchises
        </Switch>

        <p className="mt-7 t-13 text-secondary">Recency</p>
        <div className="mt-3">
          <Segmented options={["All equal", "Lean recent", "Only lately"]} value={0} small />
        </div>
        <p className="mt-2 t-12 leading-[1.33] text-muted">A season from decades ago weighs the same as last year</p>

        <p className="mt-7 t-13 text-secondary">Seasons</p>
        <Switch on={false} className="mt-3">
          Count seasons in progress
        </Switch>
      </div>
      <div className="flex h-16 items-center justify-between border-t px-6">
        <span className="flex h-9 items-center gap-2 px-3 t-14 text-secondary opacity-40">
          <Icon d={ROTATE} className="h-4 w-4" /> Reset
        </span>
        <span className="flex h-9 items-center r-10 bg-ink px-4 t-14 font-semibold text-ground">Done</span>
      </div>
    </Surface>
  );
}

export const SURFACES: SurfaceDef[] = [
  {
    id: "fandex-scorecard",
    title: "The scorecard",
    caption:
      "One fan's number: born in 2005, following Denver's club in each of the four big leagues and the Rapids in MLS. The number is the share of fans who had it worse, out of everyone who could follow one current team in each of the same five leagues. The horseshoe is also a stadium: a tier per club, a seat per season from red to green, a nail hole for every title and a dot for every lost final. Every figure is what the product's engine returns for its own data.",
    tile: FandexScorecard,
    full: FandexScorecardFull,
  },
  {
    id: "fandex-rankings",
    title: "Rankings",
    caption: `Every franchise of the nine leagues that played in the years set, in one list: ${TEAMS} of them since ${FAN.from}. The score runs from 0 for the worst club in the span to 100 for the best, and blends the record, the typical season and titles. A row opens to that club's seasons and its place in its own league.`,
    tile: FandexRankings,
    full: FandexRankingsFull,
  },
  {
    id: "fandex-seasons",
    title: "Every season",
    caption:
      "One league on one sheet: every club against every season in the span, sorted best to worst, with titles and lost finals marked in their cells. Pointing at a cell reads out that season's record, and says when it was a great or an awful one.",
    tile: FandexSeasons,
    full: FandexSeasonsFull,
  },
  {
    id: "fandex-cities",
    title: "Cities",
    caption:
      "A city is scored on the seasons actually played there, so a club that has since moved still counts for the city it left. On the map a circle grows with the number of teams and takes its colour from the score, and the fan's own city is ringed. The base map is drawn once by a script and stored as plain paths.",
    tile: FandexCities,
    full: FandexCitiesFull,
  },
  {
    id: "fandex-versus",
    title: "Two fans, side by side",
    caption:
      "A shared result has its own page, and someone who opens it can put theirs next to it. This one sets the Denver fan against a Jets and Knicks fan born in 1990. Both are scored the same way, each against fans of the same leagues over their own years.",
    tile: FandexVersus,
  },
  {
    id: "fandex-season-now",
    title: "This season so far",
    caption:
      "A row for each picked club whose season is under way: its record, where that ranks among the fan's own seasons, and what the number would become if the club won it all. The engine adds the title and scores the fan again.",
    tile: FandexThisSeason,
  },
  {
    id: "fandex-curve",
    title: "Another birthday",
    caption: "The same clubs for someone born in another year: a parent, a child or a friend. The luckiest year is named, and birth years with too few seasons behind them are faded and never called.",
    tile: FandexCurve,
  },
  {
    id: "fandex-setup",
    title: "The first question",
    caption: "A first visit asks for a birth year, then for teams. The horseshoe takes a seat for every season since the year typed. On a phone the number keys are part of the sheet, so the phone's own keyboard never covers it.",
    tile: FandexSetup,
  },
  {
    id: "fandex-scoring",
    title: "Scoring",
    caption: "What counts as a good life as a fan is adjustable: the three weights, which leagues and franchises are counted, and how much recent seasons count. Every change rescores every franchise in the browser.",
    tile: FandexScoring,
  },
];
