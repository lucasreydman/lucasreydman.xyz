"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { Dots, Icon, LEAN, TopBar } from "./hoopiq-parts";
import { Headshot, Surface } from "./kit";

/*
  Higher or Lower, playable. The rules are HoopIQ's own, from public/js/app.js
  and public/js/data.js: difficulty by the gap between the two numbers, 100, 150
  or 200 XP plus 10 for each answer already in the streak, and a skill rating
  that starts at 30 and moves 2, 4 or 6 on a right answer and 6, 4 or 2 on a
  miss. The speed bonus is left out, so nothing runs against a reader.

  The averages are the ones in HoopIQ's own data file of 2026-12-24, for
  finished seasons, so they do not change. The game shows team logos under the
  names; here the team is its abbreviation.
*/

type Side = { id: number; name: string; team: string; v: number };
type Question = { stat: string; unit: string; season: string; sides: [Side, Side] };

const QUESTIONS: Question[] = [
  {
    stat: "rebounds", unit: "RPG", season: "2025–26",
    sides: [
      { id: 3112335, name: "Nikola Jokic", team: "DEN", v: 12.9 },
      { id: 3032977, name: "Giannis Antetokounmpo", team: "MIL", v: 9.8 },
    ],
  },
  {
    stat: "points", unit: "PPG", season: "2025–26",
    sides: [
      { id: 3934672, name: "Jalen Brunson", team: "NY", v: 26.0 },
      { id: 3908809, name: "Donovan Mitchell", team: "CLE", v: 27.9 },
    ],
  },
  {
    stat: "assists", unit: "APG", season: "2024–25",
    sides: [
      { id: 4396993, name: "Tyrese Haliburton", team: "IND", v: 9.2 },
      { id: 4277905, name: "Trae Young", team: "ATL", v: 11.6 },
    ],
  },
  {
    stat: "points", unit: "PPG", season: "2024–25",
    sides: [
      { id: 4594268, name: "Anthony Edwards", team: "MIN", v: 27.6 },
      { id: 4065648, name: "Jayson Tatum", team: "BOS", v: 26.8 },
    ],
  },
];

const BASE = [0, 100, 150, 200];
const DIFF = ["", "Easy", "Medium", "Hard"];
const DIFF_COLOR = ["", "#bbfa48", "#ffc857", "#ff92a6"];
const RANKS = ["Rookie", "Rotation", "Starter", "All-Star", "MVP"];
const GAME = "#ffb347";

const difficulty = ([a, b]: [Side, Side]) => {
  const gap = Math.abs(a.v - b.v) / Math.max(a.v, b.v);
  return gap >= 0.35 ? 1 : gap >= 0.12 ? 2 : 3;
};

export function HoopiqQuestion({ wide }: { wide?: boolean }) {
  const [at, setAt] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [results, setResults] = useState<number[]>([]);
  const [streak, setStreak] = useState(0);
  const [skill, setSkill] = useState(30);
  const [earned, setEarned] = useState(0);

  const q = QUESTIONS[at % QUESTIONS.length];
  const d = difficulty(q.sides);
  const best = q.sides[0].v > q.sides[1].v ? q.sides[0] : q.sides[1];
  const other = best === q.sides[0] ? q.sides[1] : q.sides[0];
  const worth = BASE[d] + 10 * Math.min(streak, 10);
  const done = picked !== null;
  const right = picked === best.id;

  const answer = (id: number) => {
    if (done) return;
    const ok = id === best.id;
    setPicked(id);
    setEarned(ok ? worth : 0);
    setResults((r) => [...r, ok ? 1 : 0].slice(-10));
    setStreak((s) => (ok ? s + 1 : 0));
    setSkill((s) => Math.max(0, Math.min(100, s + (ok ? [0, 2, 4, 6][d] : -[0, 6, 4, 2][d]))));
  };
  const next = () => {
    setPicked(null);
    setAt((n) => n + 1);
  };

  return (
    <Surface w={wide ? 800 : 400} brand="hoopiq" interactive label="HoopIQ, Higher or Lower: pick the player with the bigger number" className="bg-ground">
      <TopBar streak={5} level={9} wide={wide} />
      <div className={wide ? "px-14 pb-8 pt-6" : "px-4 pb-5 pt-4"}>
        <div className="flex items-center gap-2">
          <Icon name="updown" className="h-5 w-5 text-[#ffb347]" />
          <span className="t-15 font-bold">Higher or Lower</span>
          <span className="ml-auto flex gap-0.5 r-12 border border-line bg-[#111317] p-0.75 t-12 font-bold text-[#a5a6b7]">
            {["Auto", "Easy", "Med", "Hard"].map((v, i) => (
              <span key={v} className={cn("r-8 px-2.25 py-1.25", i === 0 && "bg-[#f4f5f7] text-[#0c0d10]")}>
                {v}
              </span>
            ))}
          </span>
        </div>

        <div className="mt-3 flex items-center gap-3 t-13 text-[#bcbccc]">
          <span className="r-20 border border-[#353944] bg-[#272a33] px-2.25 py-0.75 t-12 font-bold text-[#eceef3]">
            {RANKS[Math.min(4, Math.floor(skill / 20))]}
          </span>
          <span className="h-1.5 flex-1 overflow-hidden r-6 bg-line">
            <span
              className="block h-full r-6 transition-[width] duration-400 ease-out"
              style={{ width: `${skill}%`, background: "linear-gradient(90deg, #dfe3ec, #bbfa48)" }}
            />
          </span>
          <span className="flex items-center gap-1 tabular-nums">
            <Icon name="flame" fill className="h-3.75 w-3.75 text-[#ff8a43]" />
            {streak}
          </span>
        </div>
        <div className="mt-2.5">
          <Dots results={results} />
        </div>

        <div className="mt-4 flex items-center justify-between gap-3">
          <p className={cn("font-display font-extrabold uppercase leading-none", wide ? "t-40" : "t-27")} style={LEAN}>
            Who averaged more {q.stat}?
          </p>
          <span className="font-display t-24 font-extrabold leading-none text-accent">{String(at + 1).padStart(2, "0")}</span>
        </div>
        <p className="mt-3 text-center t-11 font-bold uppercase tracking-[0.08em] text-[#aeb4c2]">
          {q.season} regular season · {q.unit}
        </p>

        <div className="mt-2.5 grid grid-cols-[1fr_auto_1fr] items-stretch gap-2.5">
          {q.sides.map((s, i) => {
            const isBest = s.id === best.id;
            const state = !done ? "open" : isBest ? "right" : s.id === picked ? "wrong" : "dim";
            return [
              i === 1 && (
                <span key="vs" className="self-center font-display t-20 font-extrabold uppercase text-[#8a90a0]">
                  vs
                </span>
              ),
              <button
                key={s.id}
                type="button"
                disabled={done}
                onClick={() => answer(s.id)}
                aria-label={done ? `${s.name}, ${s.v.toFixed(1)}` : s.name}
                className={cn(
                  "flex min-w-0 flex-col items-center gap-2 r-18 border bg-[#16181d] px-2 pb-4 pt-5 text-center",
                  state === "open" && "cursor-pointer border-line hover:border-accent hover:bg-[#1c1f26]",
                  state === "right" && "border-[#bbfa48]",
                  state === "wrong" && "border-[#ff6782]",
                  state === "dim" && "border-line opacity-60",
                )}
              >
                <span
                  className={cn("overflow-hidden r-60 bw-2 border-[#ffffff30]", wide ? "h-30 w-30" : "h-23 w-23")}
                  style={{ background: `radial-gradient(circle at 50% 70%, color-mix(in srgb, ${GAME} 72%, #fff), color-mix(in srgb, ${GAME} 55%, #14161b))` }}
                >
                  <Headshot league="nba" id={s.id} className="mt-1.5 h-full w-full scale-125 bg-transparent" />
                </span>
                <span className={cn("flex min-h-12 items-center font-display font-extrabold uppercase leading-none", wide ? "t-28" : "t-21")}>{s.name}</span>
                <span className="t-12 font-bold text-muted">{s.team}</span>
                <span
                  className="font-display t-36 font-extrabold leading-none tabular-nums"
                  style={{ color: !done ? "#4a4e5a" : isBest ? "#bbfa48" : "#f4f5f7" }}
                >
                  {done ? s.v.toFixed(1) : "?"}
                </span>
              </button>,
            ];
          })}
        </div>

        <div className="mt-3 flex min-h-13 items-center justify-between gap-3" aria-live="polite">
          {done ? (
            <>
              <span className="t-14 font-bold" style={{ color: right ? "#bbfa48" : "#ff92a6" }}>
                {right ? `Correct! +${earned} XP` : `Missed · ${best.name} ${best.v.toFixed(1)} to ${other.v.toFixed(1)}`}
              </span>
              <button type="button" onClick={next} className="flex shrink-0 cursor-pointer items-center gap-2 r-12 bg-accent px-5 py-3 t-15 font-bold text-accent-ink hover:brightness-105">
                Next
                <Icon name="right" className="h-5 w-5" />
              </button>
            </>
          ) : (
            <span className="flex items-center gap-1.5 t-14 font-bold text-accent">
              <Icon name="zap" fill className="h-4 w-4" />+{worth} XP
              <span className="ml-1.5 r-20 border px-2 py-0.5 t-11" style={{ color: DIFF_COLOR[d], borderColor: DIFF_COLOR[d] }}>
                {DIFF[d]}
              </span>
            </span>
          )}
        </div>
      </div>
    </Surface>
  );
}

export function HoopiqQuestionTile() {
  return <HoopiqQuestion />;
}
export function HoopiqQuestionFull() {
  return <HoopiqQuestion wide />;
}
