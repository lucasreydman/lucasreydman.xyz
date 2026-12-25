/*
  Fandex's horseshoe, from its src/lib/shoe.ts and src/components/ui.tsx (Mark).

  It is a lucky horseshoe and a stadium seen from above: one tier per team, the
  first one outermost, and one seat per season from the left gate round to the
  right one. The logo is the same shape in seven blocks with a pitch inside.
*/

/** Half of the sweep, in degrees from the bottom. The rest is the opening at the top. */
const SWEEP = 147;
export const BOX = { w: 360, h: 396 };
export const MIDDLE = { x: 180, y: 194 };
const RX = 178;
const RY = 200;
/** From one tier to the next, by how many there are. */
const PITCH = [48, 38, 30, 24.5, 21, 18, 15.6, 13.7, 12.2];

export type Shoe = { tiers: number; seats: number; pitch: number; depth: number; inner: number };

export function shoe(tiers: number, seats: number): Shoe {
  const pitch = PITCH[Math.min(tiers, PITCH.length) - 1];
  const depth = pitch - (tiers > 6 ? 1.4 : 2.2);
  return { tiers, seats, pitch, depth, inner: RX - pitch * (tiers - 1) - depth };
}

const f = (n: number) => n.toFixed(1);
const at = (rx: number, ry: number, deg: number): [number, number] => {
  const q = (deg * Math.PI) / 180;
  return [MIDDLE.x + Math.sin(q) * rx, MIDDLE.y + Math.cos(q) * ry];
};
const step = (s: Shoe) => (2 * SWEEP) / s.seats;

/** The outline of one seat. */
export function seat(s: Shoe, tier: number, i: number): string {
  const st = step(s);
  const aisle = Math.min(0.9, st * 0.15);
  const from = -SWEEP + i * st + aisle / 2;
  const to = from + st - aisle;
  const out = tier * s.pitch;
  const n = Math.max(1, Math.ceil(st / 5));
  const edge = (d: number) => Array.from({ length: n + 1 }, (_, k) => at(RX - d, RY - d, from + ((to - from) * k) / n));
  return `M${[...edge(out), ...edge(out + s.depth).reverse()].map(([x, y]) => `${f(x)} ${f(y)}`).join("L")}Z`;
}

/** The middle of a seat, where a title leaves its nail hole. */
export function middle(s: Shoe, tier: number, i: number) {
  const d = tier * s.pitch + s.depth / 2;
  const [x, y] = at(RX - d, RY - d, -SWEEP + (i + 0.5) * step(s));
  return { x: f(x), y: f(y) };
}

/** A nail hole's radius: as big as the seat allows. */
export function hole(s: Shoe): number {
  const width = ((step(s) * Math.PI) / 180) * (RX - (s.tiers * s.pitch) / 2);
  return +Math.max(2.1, Math.min(6, s.depth * 0.27, width * 0.36)).toFixed(1);
}

const BLOCKS = Array.from({ length: 7 }, (_, i) => {
  const st = 292 / 7;
  const a = -146 + i * st + 1.8;
  const b = a + st - 3.6;
  const p = (rx: number, ry: number, d: number) => `${f(100 + Math.sin((d * Math.PI) / 180) * rx)} ${f(100 + Math.cos((d * Math.PI) / 180) * ry)}`;
  const m = (a + b) / 2;
  const x = 100 + Math.sin((m * Math.PI) / 180) * 65;
  const y = 100 + Math.cos((m * Math.PI) / 180) * 73;
  return `M${p(84, 92, a)}A84 92 0 0 0 ${p(84, 92, b)}L${p(46, 54, b)}A46 54 0 0 1 ${p(46, 54, a)}ZM${f(x - 7)} ${f(y)}a7 7 0 1 0 14 0a7 7 0 1 0 -14 0Z`;
}).join("");

/** The logo. The pitch is the product's green and its lines take the card colour. */
export function FandexMark({ className }: { className?: string }) {
  return (
    <svg viewBox="12 4 176 192" className={className} aria-hidden="true">
      <path d={BLOCKS} fill="currentColor" fillRule="evenodd" />
      <rect x="74" y="62" width="52" height="72" rx="4" fill="#12824a" />
      <path d="M74 98H90M110 98H126M88 62V73H112V62M88 134V123H112V134" fill="none" stroke="var(--card)" strokeWidth="4" />
      <circle cx="100" cy="98" r="10" fill="none" stroke="var(--card)" strokeWidth="4" />
    </svg>
  );
}
