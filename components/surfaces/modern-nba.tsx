import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Headshot, Phone, StatusBar, Surface } from "./kit";
import type { SurfaceDef } from "./types";

/*
  The Modern NBA (lucasreydman/themodernnba), rebuilt from web/app/globals.css,
  web/app/app.css, web/components and src/card.ts. The stories are ones it
  published on December 24 and 25, 2026, word for word, and none is about an
  injury. The product uses full-body cutouts; this site uses headshots, turned
  black and white the way the product does it.
*/

const ORANGE = "#ff6700";
const BLACK = "#0a0b0c";

/* globals.css: display type is Archivo at weight 900 and width 125. Headlines are 750 at normal width. */
const LOUD: CSSProperties = { fontWeight: 900, fontStretch: "125%", letterSpacing: "-0.045em", wordSpacing: "0.08em", lineHeight: 0.9 };
const HEAD: CSSProperties = { fontWeight: 750, lineHeight: 1.1, letterSpacing: "-0.02em" };

const WEMBY = 5104157;
const LEBRON = 1966;
const TOWNS = 3136195;

function Tag({ children, dark }: { children: ReactNode; dark?: boolean }) {
  return (
    <span className={cn("inline-block px-2 pb-1 pt-1.25 t-11 leading-[1.1]", dark ? "bg-[#0a0b0c] text-white" : "bg-accent text-accent-ink")} style={{ fontWeight: 900, fontStretch: "125%" }}>
      {children}
    </span>
  );
}

/** art.tsx: the orange ball panel with its seams, and the player standing on its bottom edge. */
function Art({ id, className, photo, flat }: { id: number; className?: string; photo: string; flat?: boolean }) {
  return (
    <div className={cn("relative overflow-hidden", className)}>
      <svg viewBox="0 0 700 800" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
        <path fill={ORANGE} d={flat ? "M0 0H710V800H0Z" : "M130 0Q-60 400 130 800H710V0Z"} />
        <path fill="none" stroke={BLACK} strokeWidth="10" vectorEffect="non-scaling-stroke" d="M0 400H710M590 0Q380 400 590 800" />
      </svg>
      <Headshot league="nba" id={id} className={cn("absolute bottom-0 bg-transparent contrast-[1.15] grayscale", photo)} />
    </div>
  );
}

function CoverLine({ lines, className }: { lines: string[]; className?: string }) {
  return (
    <p className={cn("uppercase", className)} style={LOUD}>
      {lines.map((l) => (
        <span key={l} className="block">
          {l}
        </span>
      ))}
    </p>
  );
}

function Logo({ className }: { className?: string }) {
  return <Image src="/brand/modern-nba/line-on-dark.svg" alt="" width={297} height={30} unoptimized className={className} />;
}

/* ─── the feed, as the home-screen app ─────────────────────────────────── */

type Line = { time: string; teams: string[]; text: string; more?: string; per: string; figure?: string };

const FEED: Line[] = [
  { time: "11:40 PM", teams: ["Thunder", "Rockets"], text: "Shai Gilgeous-Alexander passed Kevin Durant for the most 30-point games in the Thunder's OKC era.", more: "He got No. 240 in the Christmas Day win.", per: "@NBA" },
  { time: "10:40 PM", teams: ["Sixers"], text: "LeBron is now the NBA's all-time Christmas leader in points, assists and steals.", per: "@NBAPR" },
  { time: "6:06 PM", teams: ["Celtics", "Heat"], text: "Celtics rout Heat 131-85 on Christmas for their 11th straight win", per: "Souichi Terada, MassLive", figure: "11" },
];

function Meta({ time, teams }: Pick<Line, "time" | "teams">) {
  return (
    <p className="flex gap-2.5 t-11.5 font-semibold leading-[1.3]">
      <span>{time}</span>
      {teams.map((t) => (
        <b key={t} className="font-extrabold text-accent">
          {t}
        </b>
      ))}
    </p>
  );
}

function Per({ children }: { children: string }) {
  return (
    <p className="t-11.5 font-semibold leading-[1.3]">
      Per <span className={cn(children.startsWith("@") && "underline decoration-accent decoration-2 underline-offset-2")}>{children}</span>
    </p>
  );
}

export function ModernNbaFeed() {
  return (
    <Surface w={400} brand="modern-nba" label="The Modern NBA feed on a phone: a poster of LeBron James's return to Los Angeles, then the day's news, each line credited to its reporter." className="bg-ground">
      <div className="px-8 pb-8 pt-10">
        <Phone className="flex h-168 flex-col bg-ground text-ink">
          <StatusBar />
          <div className="flex h-9 flex-none items-center justify-between px-4 t-11.5 font-bold">
            <Logo className="h-3.75 w-auto" />
            <span>Fri, Dec 25</span>
          </div>
          <div className="min-h-0 flex-1 overflow-hidden">
            <div className="border-b-3 border-white pb-3.5">
              <Art id={LEBRON} className="h-41" photo="left-[30%] h-38 w-52" />
              <CoverLine lines={["LA cheers,", "boos", "LeBron"]} className="mx-4 mt-3 t-37" />
              <p className="mx-4 mt-2 t-15.5" style={{ ...HEAD, fontWeight: 700, lineHeight: 1.18 }}>
                LeBron James gets cheers, boos and a tribute video in his return to LA
              </p>
              <div className="mx-4 mt-1.5 flex gap-2.5">
                <Meta time="5:36 PM" teams={["Sixers"]} />
                <Per>Dave McMenamin</Per>
              </div>
            </div>
            <div className="flex items-baseline justify-between px-4 pb-2 pt-3">
              <span className="t-22 text-accent" style={LOUD}>
                Today
              </span>
              <span className="t-11 font-bold">ET</span>
            </div>
            {FEED.map((l) => (
              <div key={l.time} className="mx-4 flex gap-3 border-t-2 border-white py-2.5">
                <div className="min-w-0 flex-1 space-y-1">
                  <Meta {...l} />
                  <p className="t-13.5 font-semibold leading-[1.3]">{l.text}</p>
                  {l.more && <p className="t-12 leading-[1.4]">{l.more}</p>}
                  <Per>{l.per}</Per>
                </div>
                {l.figure && (
                  <span className="flex h-18 w-16 flex-none items-center justify-center bg-accent t-32 text-accent-ink" style={LOUD}>
                    {l.figure}
                  </span>
                )}
              </div>
            ))}
          </div>
          <div className="relative grid h-13 flex-none grid-cols-2 border-t-3 border-white t-13" style={LOUD}>
            <span className="flex items-center justify-center bg-accent text-accent-ink">Feed</span>
            <span className="flex items-center justify-center">Stories</span>
          </div>
        </Phone>
      </div>
    </Surface>
  );
}

/* ─── the front page ───────────────────────────────────────────────────── */

function Stamp({ tag, time, dark }: { tag: string; time: string; dark?: boolean }) {
  return (
    <p className="flex items-center gap-3 t-12 font-bold">
      <Tag dark={dark}>{tag}</Tag>
      {time}
    </p>
  );
}

function TopBar({ wide }: { wide?: boolean }) {
  return (
    <div className={cn("flex items-center justify-between", wide ? "h-15 px-8" : "h-14 px-4.5")}>
      <Logo className={wide ? "h-5.5 w-auto" : "h-4.5 w-auto"} />
      <span className="bg-accent px-3.5 py-2 t-13 font-bold text-accent-ink">Follow on X</span>
    </div>
  );
}

const CELTICS = "Celtics rout Heat 131-85 on Christmas for their 11th straight win";
const KAT = "Karl-Anthony Towns takes less than his max to stay with the Knicks";
const WEMBY_HEAD = "Victor Wembanyama says Christmas win can’t match the Knicks’ Finals joy";
const WEMBY_SUM = "The Spurs star scored 41 points in a 93-91 win at Madison Square Garden, but said it was nothing like what New York felt in June.";

function Celtics({ className }: { className?: string }) {
  return (
    <div className={cn("flex flex-col justify-between gap-8 bg-white p-6 text-[#0a0b0c]", className)}>
      <div>
        <p className="t-64" style={LOUD}>
          11
        </p>
        <p className="mt-2 t-14 font-bold">Straight wins for the Celtics</p>
      </div>
      <div>
        <Stamp tag="REPORT" time="Dec 25, 6:06 PM ET" />
        <p className="mt-2.5 t-22" style={HEAD}>
          {CELTICS}
        </p>
      </div>
    </div>
  );
}

function Towns({ photo, art }: { photo: string; art: string }) {
  return (
    <div className="bg-ground">
      <Art id={TOWNS} flat className={art} photo={photo} />
      <div className="p-6">
        <Stamp tag="REPORT" time="Dec 25, 7:00 AM ET" />
        <p className="mt-2.5 t-22" style={HEAD}>
          {KAT}
        </p>
      </div>
    </div>
  );
}

export function ModernNbaFront() {
  return (
    <Surface w={400} brand="modern-nba" label="The Modern NBA front page on a phone: Victor Wembanyama on the cover, then a story led by the number 11." className="bg-ground">
      <TopBar />
      <Art id={WEMBY} className="h-54" photo="left-[30%] h-50 w-68" />
      <div className="px-4.5 pb-6 pt-4">
        <Stamp tag="REPORT" time="Dec 25, 6:20 PM ET" />
        <CoverLine lines={["Wemby’s", "Finals", "scars"]} className="mt-3.5 t-50" />
        <p className="mt-3 t-21" style={HEAD}>
          {WEMBY_HEAD}
        </p>
      </div>
      <Celtics />
    </Surface>
  );
}

export function ModernNbaFrontFull() {
  return (
    <Surface w={920} brand="modern-nba" label="The Modern NBA front page: Victor Wembanyama on the cover, then two story panels, one led by a photo and one by the number 11." className="bg-ground">
      <TopBar wide />
      <div className="relative h-110">
        <Art id={WEMBY} className="absolute inset-y-0 right-0 w-[54%]" photo="left-[2%] h-94 w-128" />
        <div className="absolute bottom-8 left-8 w-104">
          <Stamp tag="REPORT" time="Dec 25, 6:20 PM ET" />
          <CoverLine lines={["Wemby’s", "Finals", "scars"]} className="mt-4 t-66" />
          <p className="mt-4 w-92 t-23" style={HEAD}>
            {WEMBY_HEAD}
          </p>
          <p className="mt-2.5 w-88 t-13.5 font-medium leading-normal">{WEMBY_SUM}</p>
        </div>
      </div>
      <div className="grid grid-cols-[1.35fr_1fr] gap-2.5 pt-2.5">
        <Towns art="h-62" photo="left-[20%] h-58 w-80" />
        <Celtics />
      </div>
    </Surface>
  );
}

/* ─── a story ──────────────────────────────────────────────────────────── */

const FACTS = [
  { value: "41", label: "Wembanyama’s points in the Christmas win" },
  { value: "4-1", label: "Knicks’ series win over the Spurs in the Finals" },
  { value: "29", label: "Points the Spurs led by before losing Game 4" },
];

function Facts({ wide }: { wide?: boolean }) {
  return (
    <div className={cn(wide ? "w-64 flex-none" : "mt-6")}>
      {FACTS.map((f) => (
        <div key={f.value} className="border-t-4 border-[#0a0b0c] py-3">
          <p className="t-42" style={LOUD}>
            {f.value}
          </p>
          <p className="mt-1.5 t-13 font-semibold leading-[1.35]">{f.label}</p>
        </div>
      ))}
    </div>
  );
}

function Quote() {
  return (
    <div className="my-5 border-l-6 border-accent pl-4.5">
      <p className="t-21" style={HEAD}>
        “It doesn’t compare at all. So it’s hard to find similarities, but, of course, we fought with very special anger.”
      </p>
      <p className="mt-2 t-13 font-semibold">Victor Wembanyama, via Tom Orsborn</p>
    </div>
  );
}

const LEDE = "Victor Wembanyama does not see the Spurs’ 93-91 Christmas win over the Knicks as payback on the scale of the NBA Finals. Beating New York at Madison Square Garden on Friday, he said, came nowhere near the satisfaction the Knicks probably had in June.";

function Sources() {
  return (
    <div className="mt-6 border-t-4 border-[#0a0b0c] pt-3">
      <p className="t-19" style={HEAD}>
        Sources
      </p>
      <p className="mt-2 t-13.5 font-semibold underline decoration-accent decoration-2 underline-offset-3">Tom Orsborn</p>
      <p className="mt-1.5 t-13.5 font-semibold leading-[1.4] underline decoration-accent decoration-2 underline-offset-3">
        ESPN: Wembanyama battles through physical Knicks defense for clutch win at MSG
      </p>
    </div>
  );
}

export function ModernNbaStory() {
  return (
    <Surface w={400} brand="modern-nba" label="A story on The Modern NBA: key numbers, a quote and the list of sources." className="bg-white text-[#0a0b0c]">
      <div className="px-5 pb-6 pt-5">
        <p className="t-16 font-medium leading-normal">{LEDE}</p>
        <Facts />
        <Quote />
        <Sources />
      </div>
    </Surface>
  );
}

export function ModernNbaStoryFull() {
  return (
    <Surface w={920} brand="modern-nba" label="A story on The Modern NBA: key numbers beside the text, a quote and the list of sources." className="bg-white text-[#0a0b0c]">
      <div className="flex gap-14 px-12 py-10">
        <Facts wide />
        <div className="flex-1">
          <p className="t-17 font-medium leading-[1.55]">{LEDE}</p>
          <Quote />
          <p className="t-17 font-medium leading-[1.55]">
            New York won last season’s Finals 4-1. San Antonio’s previous trip to the Garden was Game 4 of that series, when the Spurs lost after leading by 29 points.
          </p>
          <Sources />
        </div>
      </div>
    </Surface>
  );
}

/* ─── a post card, and the mark ────────────────────────────────────────── */

/** card.ts draws this at 1200 by 675. It is a third of that here. */
export function ModernNbaCard() {
  return (
    <Surface w={400} brand="modern-nba" label="A news card: TOWNS, tagged REPORT, taking less than his max to stay with the Knicks." className="bg-ground">
      <div className="relative h-56.25">
        <div className="absolute inset-y-0 right-0 w-[49%]">
          <Art id={TOWNS} className="h-full" photo="-left-4 h-44 w-60" />
        </div>
        <div className="absolute left-4.5 top-5">
          <p className="t-38 uppercase" style={LOUD}>
            Towns
          </p>
          <div className="mt-2.5">
            <Tag>REPORT</Tag>
          </div>
          <p className="mt-2.5 w-44 t-17" style={HEAD}>
            Takes less than his max to stay with the Knicks
          </p>
        </div>
        <div className="absolute bottom-3 left-4 flex items-center gap-2 t-10 font-bold">
          <Image src="/brand/modern-nba/ball.svg" alt="" width={100} height={100} unoptimized className="h-6.5 w-6.5" />
          @TheModernNBA
        </div>
      </div>
    </Surface>
  );
}

export function ModernNbaMark() {
  return (
    <Surface w={400} brand="modern-nba" label="The Modern NBA name ball: a basketball whose panels are the letters of its name." className="bg-ground">
      <div className="flex h-90 items-center justify-center">
        <Image src="/brand/modern-nba/ball.svg" alt="" width={400} height={400} unoptimized className="h-64 w-64" />
      </div>
    </Surface>
  );
}

export const SURFACES: SurfaceDef[] = [
  {
    id: "modern-nba-front",
    title: "Front page",
    caption: "Black seams divide the page like the panels of a ball. A story leads with a player, or with one number big enough to be the picture.",
    tile: ModernNbaFront,
    full: ModernNbaFrontFull,
  },
  {
    id: "modern-nba-story",
    title: "A story",
    caption: "Key numbers first, then the reporting, then every source by name. These stories are the ones the site ran at Christmas 2026.",
    tile: ModernNbaStory,
    full: ModernNbaStoryFull,
  },
  {
    id: "modern-nba-feed",
    title: "The feed",
    caption: "The site on a home screen: one poster, then the day in single lines, each with the reporter who had it.",
    tile: ModernNbaFeed,
  },
  {
    id: "modern-nba-card",
    title: "Post card",
    caption: "News about one player goes out on X with a card like this, drawn by the software from the same facts as the post.",
    tile: ModernNbaCard,
  },
  {
    id: "modern-nba-mark",
    title: "Mark",
    caption: "The name ball. The letters are the panels, and the gaps between them are the seams.",
    tile: ModernNbaMark,
  },
];
