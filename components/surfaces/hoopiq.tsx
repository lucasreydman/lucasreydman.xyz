import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";
import { HoopiqQuestionFull, HoopiqQuestionTile } from "./hoopiq-live";
import { Dots, Icon, LEAN, TopBar, type IconName } from "./hoopiq-parts";
import { Surface } from "./kit";
import type { SurfaceDef } from "./types";

/*
  HoopIQ (lucasreydman/hoopiq), rebuilt from public/js/app.js, games.js and
  css/app.css. The product shows team logos; this site shows none, so teams are
  their abbreviations here. Usernames and scores are invented. Every XP figure
  is worked out from the game's own scoring.
*/

/* games.js: each game's name, blurb, icon and colour, in the order of the home screen. */
const GAMES: { name: string; blurb: string; icon: IconName; color: string; rank?: string; acc?: string }[] = [
  { name: "Who He Play For?", blurb: "See the player, name his current team.", icon: "shirt", color: "#5cc8ff", rank: "Starter", acc: "81% · 64 played" },
  { name: "Who’s That?", blurb: "A face, a team and a stat line. Name the player.", icon: "face", color: "#ff8fc7", rank: "Rotation", acc: "65% · 40 played" },
  { name: "Higher or Lower", blurb: "Two players, one season. Pick the bigger number.", icon: "updown", color: "#ffb347", rank: "Starter", acc: "74% · 50 played" },
  { name: "Career Path", blurb: "Every team in order. Whose career is it?", icon: "route", color: "#b89cff" },
  { name: "Common Thread", blurb: "Two players. Name a team they both suited up for.", icon: "blend", color: "#4de3b0" },
  { name: "Build the Path", blurb: "Put a player’s teams in order, first to latest.", icon: "list", color: "#ff7a59" },
  { name: "Trade Package", blurb: "A real trade with one name removed. Fill it in.", icon: "swap", color: "#f5e663" },
];

/* The court lines behind the daily card, from the identity block of app.css. */
function Arcs() {
  return (
    <svg viewBox="0 0 520 520" fill="none" stroke="#bbfa48" strokeOpacity="0.16" strokeWidth="2" className="absolute -right-38 top-1/2 h-130 w-130 -translate-y-1/2">
      <circle cx="260" cy="260" r="250" />
      <circle cx="260" cy="260" r="150" />
      <path d="M260 0v520" />
    </svg>
  );
}

/* Five days done and today still open: dayStreak() reads 5 until today is missed. */
const WEEK = ["S", "S", "M", "T", "W", "T", "F"];

function DailyCard({ wide }: { wide?: boolean }) {
  return (
    <div
      className={cn("relative overflow-hidden r-22 border border-[#33401c]", wide ? "flex items-center gap-6 p-7" : "p-5")}
      style={{ background: "linear-gradient(120deg, #1e2713, #14161b 60%)" }}
    >
      <Arcs />
      <div className="relative flex-1">
        <p className="flex items-center gap-1.5 t-11 font-bold uppercase tracking-[0.08em] text-[#aeb4c2]">
          <Icon name="calendar" className="h-3.75 w-3.75" />
          Daily challenge · Friday, Dec 25
        </p>
        <p className="mt-2.5 font-display t-46 font-extrabold uppercase leading-none" style={LEAN}>
          Today’s ten
        </p>
        <p className="mt-2 t-14 leading-[1.6] text-[#c9cdd8]">
          Ten questions across all seven games. Same set for everyone, about three minutes.
        </p>
        <span className="mt-4 inline-flex items-center gap-2 r-12 bg-accent px-5.5 py-3 t-15 font-bold text-accent-ink">
          Play today’s daily
          <Icon name="right" className="h-5 w-5" />
        </span>
      </div>
      <div className={cn("relative flex items-center border-[#ffffff22]", wide ? "flex-col border-l pl-6" : "mt-5 gap-2 border-t pt-4")}>
        <span className="flex items-center gap-1 font-display t-44 font-extrabold leading-none">
          <Icon name="flame" fill className="h-7 w-7 text-[#ff8a43]" />5
        </span>
        <span className="t-13 text-[#aeb4c2]">day streak</span>
        <span className={cn("flex gap-1", wide ? "mt-3" : "ml-auto")}>
          {WEEK.map((day, i) => (
            <span
              key={i}
              className={cn(
                "flex h-5.5 w-5.5 items-center justify-center r-6 t-10 font-bold",
                i > 0 && i < 6 ? "bg-accent text-accent-ink" : "bg-[#ffffff14] text-[#ffffff88]",
                i === 6 && "outline-1 outline-[#ffffff66]",
              )}
            >
              {day}
            </span>
          ))}
        </span>
      </div>
    </div>
  );
}

function GameCard({ game }: { game: (typeof GAMES)[number] }) {
  return (
    <div className="relative flex flex-col gap-1.5 overflow-hidden r-16 border border-line bg-[#181a20] p-3.5" style={{ "--g": game.color } as CSSProperties}>
      <span className="absolute inset-x-0 top-0 h-0.75 bg-[var(--g)]" />
      <span
        className="flex h-9 w-9 items-center justify-center r-11 text-[var(--g)]"
        style={{ background: "color-mix(in srgb, var(--g) 20%, transparent)" }}
      >
        <Icon name={game.icon} className="h-5.5 w-5.5" />
      </span>
      <span className="mt-1 font-display t-22 font-extrabold uppercase leading-none">{game.name}</span>
      <span className="flex-1 t-12 leading-[1.45] text-secondary">{game.blurb}</span>
      {game.rank ? (
        <span className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 t-11 text-muted">
          <span className="r-20 border border-[#353944] bg-[#272a33] px-2 py-0.5 font-bold text-[#eceef3]">{game.rank}</span>
          {game.acc}
        </span>
      ) : (
        <span className="mt-1 flex items-center gap-1.5 t-13 font-bold text-[var(--g)]">
          Play
          <Icon name="right" className="h-4 w-4" />
        </span>
      )}
    </div>
  );
}

function FreePlay({ wide }: { wide?: boolean }) {
  return (
    <>
      <p className="mb-3 mt-6 flex items-baseline gap-2.5 font-display t-26 font-extrabold uppercase leading-none">
        Free play
        <span className="font-sans t-12 font-medium normal-case text-muted">endless · adapts to you</span>
      </p>
      <div className={cn("grid gap-2.5", wide ? "grid-cols-4" : "grid-cols-2")}>
        {(wide ? GAMES : GAMES.slice(0, 4)).map((g) => (
          <GameCard key={g.name} game={g} />
        ))}
        {wide && (
          <div className="flex flex-col gap-1.5 r-16 border border-[#4c6420] p-3.5" style={{ background: "linear-gradient(160deg, #263212, #181a20 70%)" }}>
            <span className="flex h-9 w-9 items-center justify-center r-11 bg-[#bbfa4833] text-accent">
              <Icon name="swords" className="h-5.5 w-5.5" />
            </span>
            <span className="mt-1 font-display t-22 font-extrabold uppercase leading-none">Challenge a friend</span>
            <span className="flex-1 t-12 leading-[1.45] text-secondary">Pick a game, send a link. Same questions, compare scores.</span>
            <span className="mt-1 flex items-center gap-1.5 t-13 font-bold text-accent">
              Set one up
              <Icon name="right" className="h-4 w-4" />
            </span>
          </div>
        )}
      </div>
    </>
  );
}

function HomeTile() {
  return (
    <Surface w={400} brand="hoopiq" label="HoopIQ home: today’s ten questions, a five day streak, and the free play games" className="bg-ground">
      <TopBar streak={5} level={9} />
      <div className="px-4 pb-5 pt-4">
        <DailyCard />
        <FreePlay />
      </div>
    </Surface>
  );
}

function HomeFull() {
  return (
    <Surface w={920} brand="hoopiq" label="HoopIQ home: today’s ten questions, a five day streak, seven free play games and a friend challenge" className="bg-ground">
      <TopBar streak={5} level={9} wide />
      <div className="px-8 pb-8 pt-6">
        <DailyCard wide />
        <FreePlay wide />
        <p className="mt-6 text-center t-12 text-[#8b8d9e]">Rosters and stats refreshed Dec 24, 2026. Unofficial fan game.</p>
      </div>
    </Surface>
  );
}

/* ─── a friend challenge, finished ──────────────────────────────────────── */

/*
  Ten questions, all games, mixed: four Easy, three Medium, three Hard, the ramp
  challenge() builds. Each score is 100, 150 or 200 per right answer, 10 more
  for every answer already in the run, and up to 50 for speed. `speed` is the
  part that is invented.
*/
const RAMP = [1, 1, 1, 1, 2, 2, 2, 3, 3, 3];
const xpOf = (r: number[], speed: number) => {
  let run = 0;
  let xp = speed;
  r.forEach((ok, i) => {
    if (ok) xp += [0, 100, 150, 200][RAMP[i]] + 10 * Math.min(run, 10);
    run = ok ? run + 1 : 0;
  });
  return xp;
};
const BOARD = [
  { name: "hookshot", r: [1, 1, 1, 1, 1, 1, 0, 1, 1, 0], speed: 331, me: true },
  { name: "backdoor_cut", r: [1, 1, 1, 1, 0, 1, 1, 0, 1, 1], speed: 246 },
  { name: "sixthman41", r: [1, 1, 1, 0, 1, 0, 1, 0, 1, 0], speed: 188 },
]
  .map((p) => ({ ...p, score: p.r.filter(Boolean).length, xp: xpOf(p.r, p.speed) }))
  .sort((a, b) => b.score - a.score || b.xp - a.xp);

function Challenge({ wide }: { wide?: boolean }) {
  const me = BOARD.find((p) => p.me)!;
  return (
    <>
      <div className="mb-3 flex items-center gap-2">
        <Icon name="swords" className="h-5 w-5 text-accent" />
        <span className="t-15 font-bold">Challenge</span>
        <span className="ml-auto r-20 border border-[#353944] bg-[#272a33] px-2.25 py-0.75 t-12 font-bold">10 × All games · Mixed</span>
      </div>
      <Dots results={me.r} />
      <div className={cn("mt-4 r-22 border border-line bg-[#16181d] text-center", wide ? "px-20 py-9" : "px-3 py-7")}>
        <Icon name="crown" className="mx-auto h-14 w-14 text-accent" />
        <p className="mt-3 font-display t-68 font-extrabold leading-none">
          {me.score} / {me.r.length}
        </p>
        <p className="mt-3 font-display t-30 font-extrabold uppercase leading-none">You’re on top</p>
        <p className="mt-2 t-14 text-secondary">{BOARD.length} players so far.</p>
        <div className="mx-auto mt-4 max-w-115 space-y-1 text-left">
          {BOARD.map((p) => (
            <div
              key={p.name}
              className={cn("flex items-center gap-2.5 r-10 border px-3 py-2.5 t-13 font-bold", p.me ? "border-[#4c6420] bg-[#263212]" : "border-transparent")}
            >
              <span className="flex-1">{p.name}</span>
              <span className="flex gap-0.5">
                {p.r.map((ok, i) => (
                  <span key={i} className="h-2 w-2 r-2" style={{ background: ok ? "#bbfa48" : "#ff6782" }} />
                ))}
              </span>
              <span className="tabular-nums text-accent">
                {p.score}/{p.r.length}
              </span>
              <span className="w-17 text-right font-medium tabular-nums text-muted">{p.xp.toLocaleString("en-US")} XP</span>
            </div>
          ))}
        </div>
        <p className="mt-5 t-11 font-bold uppercase tracking-[0.08em] text-[#aeb4c2]">Send it to someone else</p>
        <span className="mt-3 inline-flex items-center gap-2 r-12 bg-accent px-5.5 py-3 t-15 font-bold text-accent-ink">
          <Icon name="copy" className="h-4.5 w-4.5" />
          Copy link
        </span>
      </div>
    </>
  );
}

function ChallengeTile() {
  return (
    <Surface w={400} brand="hoopiq" label="A finished friend challenge: three players, ranked by score and then by XP" className="bg-ground">
      <TopBar streak={6} level={9} />
      <div className="px-4 pb-5 pt-4">
        <Challenge />
      </div>
    </Surface>
  );
}

function ChallengeFull() {
  return (
    <Surface w={800} brand="hoopiq" label="A finished friend challenge: three players, ranked by score and then by XP" className="bg-ground">
      <TopBar streak={6} level={9} wide />
      <div className="px-14 pb-8 pt-6">
        <Challenge wide />
      </div>
    </Surface>
  );
}

export const SURFACES: SurfaceDef[] = [
  {
    id: "hoopiq-home",
    title: "Today’s ten",
    caption: "The daily leads: the same ten questions for everyone, one attempt, and a streak for coming back. Under it are the seven games in free play, each with its own rank once you have played it.",
    tile: HomeTile,
    full: HomeFull,
  },
  {
    id: "hoopiq-question",
    title: "Higher or Lower",
    caption: "This one works: pick a player. The averages are real and from finished seasons. The closer the two numbers, the harder the question and the more it is worth, and the bar above follows your skill rating.",
    tile: HoopiqQuestionTile,
    full: HoopiqQuestionFull,
  },
  {
    id: "hoopiq-challenge",
    title: "Friend challenge",
    caption: "Everyone who opens the link gets the same questions and one try. Two players on the same score are split by XP, which counts difficulty, streaks and speed. No account is needed, only a username.",
    tile: ChallengeTile,
    full: ChallengeFull,
  },
];
