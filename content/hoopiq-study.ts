import type { Study } from "./types";

/**
 * HoopIQ, written from lucasreydman/hoopiq (the clone in ~/dev/codex-nba) as of
 * its data refresh of 2026-12-24.
 *
 * Every constant below is in the code: `public/js/data.js` (difficulty, the
 * daily plan, question keys), `public/js/app.js` (the difficulty draw, the
 * skill steps, scoring and the speed bonus), `public/js/store.js` (starting
 * skill, bonuses, levels), `scripts/build-data.mjs`, `scripts/validate-data.mjs`
 * and `.github/workflows/refresh-data.yml`. The player and question counts are
 * what that code returns for the 2026-12-24 data file.
 */
export const hoopiq: Study = {
  slug: "hoopiq",
  name: "HoopIQ",
  meta: ["NBA", "Daily trivia", "2026"],
  deck: "How well do you actually know the NBA, and can a game work that out as you play?",
  intro: [
    "HoopIQ is a daily NBA trivia game. Ten questions a day, the same for everyone, across seven games: name a player's team, put a face to a stat line, pick the higher average, read a career from its teams. After that there is endless free play that gets harder as you get better.",
    "Nobody writes the questions or tags how hard they are. Both come out of the data each time the game loads: 973 players, every season of their careers and 32 real trades. Rosters and stats refresh every morning, and a refresh only goes live if it passes its own checks.",
    "It is an unofficial fan project, free to play, and not affiliated with the NBA or its teams.",
  ],
  steps: [
    {
      title: "Work out how hard a question is",
      body: "Most of the games lean on one number for how well known a player is: career minutes in thousands plus three times his best scoring season, with 25% more if he played this season or last. Each game sorts its questions by a score like that and cuts the list in thirds, so Easy, Medium and Hard are always relative to today's players. Higher or Lower is graded on the gap between the two averages instead: 35% or more is easy and under 12% is hard. Build the Path is graded on the number of stops, one step harder if the player is obscure.",
      math: [
        "fame = (career minutes / 1000 + 3 × peak PPG) × 1.25 if active",
        "easy: top 34%   medium: next 34%   hard: the rest",
        "gap = |a − b| / max(a, b)",
      ],
    },
    {
      title: "Follow the player",
      body: "Free play keeps a skill rating from 0 to 100 for each game, starting at 30. The rating sets a target between Easy and Hard, and the next question is drawn from a bell curve around it, so there is always some variety. A right answer moves the rating more on a hard question, and a miss costs more on an easy one. A missed question is due again six questions later.",
      math: [
        "target = 1 + skill / 50",
        "weight(d) = e^(−(d − target)² / 0.45)   for d = 1, 2, 3",
        "right: +2, +4, +6   wrong: −6, −4, −2   (easy, medium, hard)",
      ],
      figure: "hq-draw",
      caption: "Chance of each difficulty coming up next, by skill rating. A new player starts at 30.",
    },
    {
      title: "Give everyone the same ten",
      body: "The daily always climbs: four easy, three medium, three hard. All seven games appear, three of them twice, in an order seeded by the date that avoids putting the same game back to back. The morning job fixes each date up to three days ahead and stores it, and a stored date keeps its questions, so a data refresh in the middle of the day cannot split players onto different sets. New dates take questions that have never run first, then the ones that ran longest ago.",
      math: ["plan = shuffle(7 games + 3 repeats), seeded by the date", "difficulty = 1 1 1 1 2 2 2 3 3 3"],
    },
    {
      title: "Break ties with speed",
      body: "A right answer is worth 100, 150 or 200 XP by difficulty, plus 10 for every answer already in the streak, up to 100. On top of that is a speed bonus of up to 50. It holds for the first few seconds, then drains in a straight line, and how long it lasts depends on how much there is to do. Two players on the same score are ranked by XP.",
      math: ["bonus = 50 × clamp((gone − t) / (gone − full), 0, 1)", "full, gone = 3, 12 s to pick   5, 20 s to type   10, 40 s to order"],
      figure: "hq-speed",
      caption: "Speed bonus by seconds taken, for the three kinds of answer.",
    },
    {
      title: "Refuse bad data",
      body: "Each morning a job pulls all 30 rosters and every listed player's career, then has to get past a gatekeeper before anything is published. It checks that every roster has 12 to 24 players, that the player count has not dropped by more than 3%, that no more than three players lost seasons from their history, and that every game can still make a question at every difficulty. Then the unit and browser tests run against the new data. If any of it fails, nothing is committed and yesterday's data stays live.",
      math: ["publish only if players ≥ 0.97 × yesterday and lost histories ≤ 3"],
    },
  ],
  stack: ["JavaScript", "HTML and CSS", "Supabase", "Node.js", "Playwright", "GitHub Actions", "ESPN API", "Vercel"],
};
