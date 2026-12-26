import type { Study } from "./types";

/**
 * The Modern NBA, written from lucasreydman/themodernnba as of 2026-12-25.
 *
 * The rules and constants are in `src/news.ts`, `src/checks.ts`,
 * `src/articles.ts`, `src/index.ts` and `src/posts.ts`. This page describes what
 * the software does and what it refuses to publish. How the account is run day
 * to day stays off it.
 */
export const modernNba: Study = {
  slug: "modern-nba",
  name: "The Modern NBA",
  meta: ["NBA", "News site and X account", "2026"],
  deck: "The biggest NBA news in one clean feed, with credit to the reporter every time.",
  intro: [
    "The Modern NBA is a news brand I built from nothing: the name, the look, an X account, and a site you can add to your phone's home screen. Behind it is a news desk in software. It reads reporters, teams and outlets around the clock, picks the story most fans would send to a friend, checks it against its source and publishes it with the reporter's name on it.",
    "Most of the work is in what it refuses to post. A number, a quote or a level of certainty that the source does not back stops a post before it goes out.",
    "It launched in December 2026. It is independent and not affiliated with the NBA.",
  ],
  steps: [
    {
      title: "Pick one story",
      body: "Few posts go out, so choosing is the job. Everything from the last five hours is compared, and the biggest story goes first, ahead of the newest. A good one that loses comes back for the next slot. Breaking news skips the line, and everything else is spaced about half an hour apart. Anything still waiting after two hours is dropped, because by then it is old.",
      math: ["candidates = every item from the last 5 hours", "drop if waiting > 2 hours", "posts ≤ 30 in any 24 hours, or 50 when breaking news needs it"],
    },
    {
      title: "Check every number",
      body: "Each figure in a post has to be in the report it came from, whether it is written as 2nd or second. It also has to count the same thing. If a report says 30 points in 12 minutes, a post that says 12 points is thrown out even though both numbers are real, and so is a score with its two sides swapped. Quotes have to match word for word.",
      math: ["every number in the post ∈ numbers in the source", "every (number, unit) keeps its unit: 30 points, 12 minutes", "every quote is a substring of the source"],
    },
    {
      title: "Keep the same certainty",
      body: "\"Expected to sign\" is not \"signed\". Each sentence is matched to the lines of the report that back it best. If those lines only call it likely, planned or possible, a post that states it as done is dropped. It knows that \"could miss the season\" and \"out for the season\" are about the same thing and do not say the same thing. When a claim rests on unnamed sources, the headline has to open with \"Report:\".",
      math: ["backing = source sentences sharing the most words with the claim (at least 2)", "reject if every backing sentence is hedged and the claim is not"],
    },
    {
      title: "Decide what deserves a full story",
      body: "Most news is one line, and padding it out would waste a reader's time. A story gets its own page only with enough reporting behind it, and never when it will be stale by morning, like a player's status for tonight. Reports only count as the same news when they share two names, or one name and its topic. A story may not repeat a long run of anyone's words, and a second read checks each claim against the sources. After three failed tries it is dropped.",
      math: ["words of reporting ≥ 170", "same story = 2 shared names, or 1 name + the topic", "no run of 14 words in common with a source"],
    },
  ],
  stack: ["TypeScript", "Next.js 16", "React 19", "Cloudflare Workers", "Durable Objects", "SQLite", "Vitest", "Vercel"],
};
