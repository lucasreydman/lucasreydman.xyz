import type { Study } from "./types";

/**
 * GLUE Index, written from its committed code and the live site on 2026-12-25,
 * after version 1.1 (charges count again, in both the drawn and the committed
 * column).
 *
 * Every formula and constant below was read out of the code: `lib/formula.ts`
 * (the fourteen components, their weights and the thresholds),
 * `scripts/build-data.ts` (pools, z-scores, careers), `scripts/fetch.ts`,
 * `scripts/lib/nightly.ts`, `sync.ts` and `slate.ts` with
 * `.github/workflows/nightly.yml` (the pipeline), `scripts/lib/evidence.ts`
 * (the checks) and `app/method/page.tsx`. The site recomputes its evidence with
 * every build, so the figures quoted here carry the date they were read.
 */
export const glue: Study = {
  slug: "glue",
  name: "GLUE Index",
  meta: ["NBA", "Player index", "2026"],
  deck: "Who wins possessions and avoids mistakes without needing the ball?",
  intro: [
    "GLUE stands for Gritty, Low-Usage, Errorless, and the three words are the three parts of the calculation. Gritty is seven kinds of event that win a possession or points without a play being called for you. Low-usage is a penalty on the share of possessions a player finishes while he is on the floor. Errorless is six kinds of event that hand possessions or points back, each one a deduction. Few players are great at all three, and a high score can come from being far ahead in one.",
    "Zero is the average qualified player. A positive score means a player gave his team more than he cost it in these fourteen columns. It does not make him the better player: most franchise players land below zero, because carrying an offense costs usage and turnovers by definition.",
    "It scores every night since October 2025 and every season since 2005-06, the first one where play-by-play recorded who drew offensive and loose ball fouls. A job runs every hour, stays up until last night is complete, and publishes what it has as games come in. The site then writes the night up itself: a sentence on who led and why, checked against the data it came from.",
  ],
  steps: [
    {
      title: "Count fourteen things",
      body: "Seven credits and seven debits are read from play-by-play totals for each player. Every count is a raw total and usage is the one rate, so a player earns GLUE by being on the floor and doing these things. Three columns are defined narrowly: only blocks the defense recovers, only turnovers that are live, and only the fouls that put an opponent on the line. Offensive fouls include charges, taken and committed. The NBA has labelled those separately since 2010-11, version 1.0 missed them, and version 1.1 scored every season and night since then again.",
      math: [
        "credits: steals, recovered blocks, offensive fouls drawn, offensive rebounds, threes made, free throws made, loose ball fouls drawn",
        "debits: live-ball turnovers, usage rate, bad fouls, offensive fouls committed, missed free throws, shots blocked, loose ball fouls committed",
        "bad fouls = shooting fouls + non-shooting penalty fouls that are not take fouls",
        "offensive fouls = offensive fouls + charges,   drawn and committed",
        "missed free throws = FTA − FT made",
      ],
    },
    {
      title: "Choose the pool",
      body: "A score only means something against a comparison group. For a season it is every player over a minutes bar that scales with games played, so the board works in November and in shortened seasons. For a single game it is every player-game of at least 15 minutes in the season to date, that night included, so a two-game slate cannot make an ordinary line look historic. Early in a season the pool is topped up with the nearest games outside it until it holds 3,000 player-games.",
      math: [
        "season: minutes ≥ round(1000 × team games / 82)",
        "game: seconds ≥ 15 × 60",
        "night pool = season to date, extended to 3000 player-games when short",
      ],
    },
    {
      title: "Standardize each component",
      body: "Counts come in very different sizes: in 2025-26 the average qualified player had 60 steals and 10 offensive fouls drawn. Each component is turned into a z-score, the number of standard deviations a player sits above or below the pool's mean, using the sample standard deviation. A component with no spread in the pool contributes nothing.",
      math: ["z = (x − mean) / s", "s = sqrt(Σ (x − mean)^2 / (n − 1))"],
    },
    {
      title: "Weight and sum",
      body: "Each z-score is multiplied by its weight and the fourteen results are added. Weights descend by possession impact: events that flip a possession sit at 1.0 to 1.1, events that gift points at 0.8 to 0.9, and skill signals and carelessness taxes at 0.3 to 0.7. Usage carries the joint heaviest weight against, which keeps this a glue metric and stops high-minute stars from winning on volume. Each product is kept, so every score can be shown as a ledger of what helped and what hurt.",
      math: [
        "GLUE = Σ w × z   over the 14 components",
        "w credits = +1.0, +1.0, +0.9, +0.8, +0.7, +0.4, +0.4",
        "w debits = −1.1, −1.1, −0.8, −0.5, −0.3, −0.3, −0.3",
      ],
    },
    {
      title: "Check what one event is worth",
      body: "Dividing a weight by a season's standard deviation gives the GLUE one event was worth that year, which makes the weights auditable. The free throw pair is the clearest case: a make earns a little and a miss costs more, so there is a percentage where a trip to the line is worth nothing. In 2025-26 it was 74.5%, and the qualified players shot 78.9% between them, so drawing contact pays for an average shooter. Loose ball fouls drawn is held to 0.4 because it correlates with offensive rebounds at r = 0.78, and at full weight it paid rim-running bigs twice.",
      math: [
        "GLUE per event = w / s",
        "break-even FT% = (0.3 / s missed) / (0.4 / s made + 0.3 / s missed)",
      ],
    },
    {
      title: "Test whether it holds up",
      body: "The method page computes its own evidence from the same data as the boards, and prints the weak results next to the strong ones. As of December 23, 2026: a 2025-26 season scored from odd games agrees with the same season scored from even games at r = 0.86. One night says little, since two single nights by the same player agree at only 0.23, while averages of twenty nights agree at 0.86. The side with more GLUE won 68.8% of 1,682 games, which is a link and not proof, because threes and free throws feed both. Moving every weight at random by up to 20% keeps 17.8 of the same top 20. A margin of error beside each rank was built, missed the accuracy it needed in a backtest, and was left off.",
      figure: "glue-nights",
      caption: "How well two averages of the same player's nights agree (r), by how many nights are in each. 258 players, 2025-26.",
    },
    {
      title: "Careers, stars and value",
      body: "The season scores feed three more lists, and none of them changes a score. Career GLUE is the sum of a player's completed, qualified seasons, so with zero as an average season it works like a running balance. Gluiest stars keeps the players at 27% usage or more and ranks them among themselves. Usage is the heaviest debit in the formula, so they start a long way behind. Value divides GLUE by this season's salary in millions, for players with a positive score and a listed contract. Salaries come from Basketball Reference's contracts table, which lists current deals only, so the value view exists for the current season.",
      math: [
        "career = Σ GLUE over completed, qualified seasons",
        "star: usage ≥ 27",
        "value = GLUE / (salary / 1,000,000)   for GLUE > 0",
      ],
    },
  ],
  stack: ["Next.js 16", "React 19", "TypeScript", "Node 24", "GitHub Actions", "pbpstats API", "ESPN scoreboard", "Basketball Reference", "Vercel"],
};
