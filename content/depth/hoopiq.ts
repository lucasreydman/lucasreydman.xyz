import type { ProjectDepth } from "../types";

/*
  HoopIQ, written from lucasreydman/hoopiq: public/js/*, api/c.js, scripts/*,
  tests/*, supabase/migrations/* and .github/workflows/*. Every number is a
  constant in that code.
*/
export const depth: ProjectDepth = {
  features: [
    {
      title: "Seven games",
      summary: "Each one asks a different kind of question about the same players.",
      items: [
        { name: "Who He Play For?", detail: "A current player's photo, and you name his team. The portrait is cropped and faded above the jersey so the uniform never gives it away." },
        { name: "Who's That?", detail: "A face, a team and a stat line from one season. Archive photos are tied to the season they were taken, so the picture, the team and the numbers always belong together." },
        { name: "Higher or Lower", detail: "Two players, one finished season, and one of points, rebounds or assists. Only completed seasons are used, so an answer never changes under you." },
        { name: "Career Path", detail: "Every team a player suited up for, in order. When two players share an identical path, either name is accepted." },
        { name: "Common Thread", detail: "Two players who were on the same team in the same season. Any franchise both have played for counts as right." },
        { name: "Build the Path", detail: "Put a player's teams in order by dragging or with arrow buttons. Stops in the right place earn part credit." },
        { name: "Trade Package", detail: "A real trade with one name removed. The deals are the one hand-kept list in the game." },
      ],
    },
    {
      title: "The daily",
      summary: "Ten questions, one attempt, the same for everyone.",
      items: [
        { name: "A set that climbs", detail: "Four easy, three medium, three hard, with all seven games in it and an order that changes each day." },
        { name: "Pick up where you left off", detail: "Progress is saved after every answer, so closing the page halfway through loses nothing." },
        { name: "Day streak", detail: "Consecutive finished dailies build a streak. It still stands while today's daily is unplayed, and the home screen shows the last seven days." },
        { name: "Result to share", detail: "A grid of green, yellow and red squares with the score and streak, ready to copy, post or text." },
      ],
    },
    {
      title: "Free play",
      items: [
        { name: "Auto difficulty", detail: "Each game tracks its own skill rating and draws questions around it. You can also lock a game to Easy, Medium or Hard." },
        { name: "Second chances", detail: "A missed question comes due six questions later and says so when it returns. Miss it again and it comes due after twelve." },
        { name: "No quick repeats", detail: "Each game remembers up to 150 recent players, capped at 60% of its bank, and steers new questions away from them." },
        { name: "Five ranks", detail: "The rating reads as Rookie, Rotation, Starter, All-Star or MVP, separately for every game." },
      ],
    },
    {
      title: "Friend challenges",
      summary: "The same questions for everyone who opens a link.",
      items: [
        { name: "Set one up", detail: "Pick one game or all of them, 5, 10 or 15 questions, and a difficulty. The mixed setting climbs from easy to hard." },
        { name: "No account needed", detail: "A friend plays with only a username. Each device gets one result per challenge." },
        { name: "A shared board", detail: "Results are ranked by score, then XP, with each player's answers shown as squares. It checks for new results every twenty seconds while it is on screen." },
        { name: "Links with their own preview", detail: "A shared link names who sent it, the game and, once the sender has played, the score to beat." },
      ],
    },
    {
      title: "Progress",
      items: [
        { name: "Twenty levels", detail: "XP climbs a ladder from Driveway to Ball Knower. The second level takes 400 XP and each step after costs about a third more than the last." },
        { name: "Bonuses kept off the boards", detail: "Finishing a daily, a perfect score, a streak or a challenge adds XP to your level only. Leaderboards count answers alone." },
        { name: "Profile", detail: "Accuracy, best streaks and recent misses with the right answers, game by game." },
        { name: "Played by keyboard", detail: "1 and 2 pick a side, Enter moves on, and typing part of a name or a team's abbreviation finds the match." },
      ],
    },
  ],
  engineering: [
    { name: "No framework and no build step", detail: "The game is plain JavaScript modules, HTML and CSS served as they are. The only server code is one small function that writes link previews." },
    { name: "Questions remembered by key", detail: "Saved progress, dailies and challenges store a question's key, such as a stat, a season and two player ids, never its position in a list. The question is rebuilt from the key, so a data refresh cannot break a saved game." },
    { name: "Saves that repair themselves", detail: "Anything read from the browser or the cloud passes through one function that rebuilds a valid profile field by field. Corrupt, outdated and first-version saves all load." },
    { name: "Merging two devices", detail: "Two copies of a profile combine without counting anything twice: counters take the larger value, daily results are joined, and a deliberate reset beats older progress." },
    { name: "A refresh that never loses a player", detail: "Every request retries with a growing delay. If a player's stats still fail, his previous rows are kept." },
    { name: "Franchises by id", detail: "Seasons are matched to teams by ESPN's team id, so Seattle seasons count as Oklahoma City and New Jersey's as Brooklyn." },
    { name: "Photos without re-downloading", detail: "Current headshots are requested with the tag from the last download, so an unchanged photo costs nothing. When a season ends, the old photos are filed under that season first." },
    { name: "Checked against itself", detail: "The validator compares the new file with the last committed one, tests that every game can produce every difficulty, and confirms each stored daily has ten questions that climb and never repeat." },
    { name: "Tests that play the game", detail: "Playwright plays every game through its real controls, finishes a daily and feeds the app broken saves. The backend is replaced by a stand-in, so no test touches real data." },
    { name: "Rules in the database", detail: "Scores are computed in the browser, so the boards run on honour, and Postgres enforces the shape: one daily score per player per day, one result per device, and never more right answers than there were questions. Row-level security covers all four tables." },
    { name: "Plays without the backend", detail: "Sign-in, sync and leaderboards are optional calls made after the first screen is up. If the backend is unreachable, solo play carries on from the browser." },
  ],
};
