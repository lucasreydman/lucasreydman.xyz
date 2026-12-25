import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";

/*
  Pieces the HoopIQ screens share, still or live. Icons are the Lucide ones the
  game ships in public/js/icons.js; colours are from public/css/app.css and the
  `color` of each game in public/js/games.js.
*/

const ICONS = {
  ball: <><path d="M19 4.9 5 19.1" /><path d="M2 12A10 10 0 0 0 12 2" /><path d="M22 12a10 10 0 0 0-10 10" /><path d="m5 4.9 14 14.2" /><circle cx="12" cy="12" r="10" /></>,
  flame: <path d="M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4" />,
  zap: <path d="M15.914 4a1.5 1.5 0 0 0-2.474-1.561l-9 9A1.5 1.5 0 0 0 5.5 14h4.002a.5.5 0 0 1 .471.666L8.086 20a1.5 1.5 0 0 0 2.475 1.56l9-9A1.5 1.5 0 0 0 18.5 10h-3.997a.5.5 0 0 1-.472-.667z" />,
  shirt: <path d="M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23" />,
  face: <><path d="M3 7V5a2 2 0 0 1 2-2h2" /><path d="M17 3h2a2 2 0 0 1 2 2v2" /><path d="M21 17v2a2 2 0 0 1-2 2h-2" /><path d="M7 21H5a2 2 0 0 1-2-2v-2" /><path d="M8 14s1.5 2 4 2 4-2 4-2" /><path d="M9 9h.01" /><path d="M15 9h.01" /></>,
  updown: <><path d="m21 16-4 4-4-4" /><path d="M17 20V4" /><path d="m3 8 4-4 4 4" /><path d="M7 4v16" /></>,
  route: <><path d="M9 5h8.5a1 1 0 0 1 0 7h-11a1 1 0 0 0 0 7H15" /><circle cx="18" cy="19" r="3" /><circle cx="6" cy="5" r="3" /></>,
  blend: <><circle cx="15" cy="9" r="7" /><circle cx="9" cy="15" r="7" /></>,
  list: <><path d="M11 5h10" /><path d="M11 12h10" /><path d="M11 19h10" /><path d="M4 4h1v5" /><path d="M4 9h2" /><path d="M6.5 20H3.4c0-1 2.6-1.925 2.6-3.5a1.5 1.5 0 0 0-2.6-1.02" /></>,
  swap: <><path d="M8 3 4 7l4 4" /><path d="M4 7h16" /><path d="m16 21 4-4-4-4" /><path d="M20 17H4" /></>,
  swords: <><path d="m13 19 6-6" /><path d="M14.5 17.5 3.586 6.586A2 2 0 0 1 3 5.172V3h2.172a2 2 0 0 1 1.414.586L17.5 14.5" /><path d="m14.828 6.172 2.586-2.586A2 2 0 0 1 18.828 3H21v2.172a2 2 0 0 1-.586 1.414l-2.586 2.586" /><path d="m16 16 4 4" /><path d="m19 21 2-2" /><path d="m5 14 4 4" /><path d="m5 21-2-2" /><path d="M7.5 16.5 4 20" /></>,
  check: <path d="M20 6 9 17l-5-5" />,
  x: <><path d="M18 6 6 18" /><path d="m6 6 12 12" /></>,
  right: <><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></>,
  left: <><path d="m12 19-7-7 7-7" /><path d="M19 12H5" /></>,
  crown: <><path d="M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z" /><path d="M5 21h14" /></>,
  copy: <><rect width="14" height="14" x="8" y="8" rx="2" ry="2" /><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" /></>,
  calendar: <><path d="M8 2v3" /><path d="M16 2v3" /><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M3 9h18" /></>,
} satisfies Record<string, ReactNode>;

export type IconName = keyof typeof ICONS;

export function Icon({ name, className, fill }: { name: IconName; className?: string; fill?: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill={fill ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn("shrink-0", className)}
      aria-hidden="true"
    >
      {ICONS[name]}
    </svg>
  );
}

/** The display face leans: headings are skewed 7 degrees in app.css. */
export const LEAN: CSSProperties = { transform: "skewX(-7deg)", transformOrigin: "left" };

/** The header: ball badge, wordmark, day streak and level. */
export function TopBar({ streak, level, wide }: { streak: number; level: number; wide?: boolean }) {
  return (
    <div className={cn("flex items-center gap-2 border-b border-[#232430]", wide ? "h-17 px-8" : "h-14 px-4")}>
      <span className="flex h-8 w-8 -rotate-16 items-center justify-center r-16 bg-accent p-0.75 text-[#0c0d10]">
        <Icon name="ball" className="h-full w-full" />
      </span>
      <span className="font-display t-28 font-black leading-none" style={{ transform: "skewX(-8deg)" }}>
        HOOP<span className="text-accent">IQ</span>
      </span>
      <span className="ml-auto flex items-center gap-1.5 t-13 font-bold">
        <Icon name="flame" fill className="h-4.5 w-4.5 text-[#ff8a43]" />
        {streak}
        {wide && <span className="font-medium text-muted">day streak</span>}
      </span>
      <span className="ml-3 flex items-center gap-1.5 t-13 font-bold text-accent">
        <Icon name="zap" fill className="h-4.5 w-4.5" />
        Lv {level}
      </span>
    </div>
  );
}

/** One bar per question: right, part right, missed, or still to come. */
export function Dots({ results, total = 10 }: { results: number[]; total?: number }) {
  return (
    <div className="flex gap-1.5">
      {Array.from({ length: total }, (_, i) => {
        const r = results[i];
        return (
          <span
            key={i}
            className="h-1.25 flex-1 r-3"
            style={{ background: r === undefined ? "#2a2d36" : r === 1 ? "#bbfa48" : r ? "#ffc857" : "#ff6782" }}
          />
        );
      })}
    </div>
  );
}
