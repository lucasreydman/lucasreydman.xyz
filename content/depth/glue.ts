import type { ProjectDepth } from "../types";

/*
  GLUE Index, written from its committed code at version 1.1 and the live site
  on 2026-12-25: app/ (the night, season, stars, value, careers, team, player,
  compare and method pages, the feed and the preview pictures), components/,
  lib/formula.ts, lib/compare.ts, lib/verdict.ts, proxy.ts, scripts/ (fetch,
  build-data, the check scripts and lib/) and .github/workflows/. Every number
  below is a constant in that code or a figure printed on the live site.
*/
export const depth: ProjectDepth = {
  features: [
    {
      title: "Glue guys of the night",
      summary: "The home page is the most recent night of NBA games, ranked.",
      items: [
        {
          name: "The latest night as the front page",
          detail:
            "The home page shows the most recent scored night, and every other scored night has its own page at /night/<date>. Each one counts the games, the players who qualified and the pool they were scored against.",
        },
        {
          name: "The leader's card",
          detail:
            "The top player of the night stands over his own card: his photo, his name under a highlighter stroke, his GLUE in large figures, his minutes and box score line, and his full ledger.",
        },
        {
          name: "A sentence for every night",
          detail:
            "The site writes who led, by how much and what did it, then how unusual the score was. Derrick White's +10.01 on December 23, 2026 reads: rare, only 21 of 27,421 player-games since October 2025 got that high.",
        },
        {
          name: "Next nine and bottom three",
          detail:
            "Ranks two to ten are listed beside the card with their faces, and the last three of the night under them when the night has more than thirteen qualified players. Each row carries a small bar of what hurt and what helped, all on one scale.",
        },
        {
          name: "Final scores",
          detail: "A strip of the night's results sits under the date, with the winner of each game in ink and the loser greyed. Pressing a game filters the slate to its players.",
        },
        {
          name: "Full slate table",
          detail:
            "Every player who reached 15 minutes, with minutes, GLUE and all fourteen raw counts. Any column sorts, the search box matches a name or a team abbreviation, and zero counts are dimmed so the events stand out. Rows are added 40 at a time as the reader nears the end of them. On a phone the board becomes one list: the leaders, a button for everyone, and the last three.",
        },
        {
          name: "Today's games",
          detail: "The home page lists the games coming up with tip times, and beside each team the player who leads it in GLUE this season.",
        },
        {
          name: "Last 10 games",
          detail:
            "On a morning after no games, the home page also ranks the ten best averages over each player's last ten scored games, with a bar per game. It is presented as what happened: a replay of 2025-26 found the full season predicts the next ten games better.",
        },
        {
          name: "A night still coming in",
          detail: "A night is published while games are still to come. The page counts how many are in, names the ones that are not, and says the leader can change.",
        },
        {
          name: "Date picker",
          detail: "Arrows step one night back or forward, and a menu grouped by month jumps to any scored night.",
        },
      ],
    },
    {
      title: "The ledger",
      summary: "The product's signature component: a score itemised like a column of figures.",
      items: [
        {
          name: "Fourteen rows",
          detail:
            "Seven credits and seven debits. Each row shows the raw count and the weighted z-score that count produced, signed, in green when it helped and red when it hurt.",
        },
        {
          name: "Hurt and helped bars",
          detail:
            "Every row has a bar drawn right or left of a centre axis. The bars in one ledger share a scale set by its largest contribution, so the row that decided the score is visible at a glance.",
        },
        {
          name: "Subtotals and a total",
          detail:
            "The credits and debits headings carry the sum of their rows, and a double rule closes the column with the GLUE total. The fourteen contributions add up to the score.",
        },
        {
          name: "Opens in place",
          detail:
            "Any score on a board opens that player's ledger under his row. The open ledger is in the address, so it can be shared, and Back closes it.",
        },
        {
          name: "Debits can help",
          detail:
            "A debit row is a z-score like any other, so a player with fewer turnovers or lower usage than the pool's average gets a positive figure there. The ledger shows that as a green bar in the debits group.",
        },
      ],
    },
    {
      title: "Season leaderboards",
      summary: "One board per season from 2005-06 to the season in progress.",
      items: [
        {
          name: "Every qualified player",
          detail:
            "A season board ranks every player with at least 1,000 minutes, with games, minutes, GLUE and the fourteen counts. It opens with the leader's ledger, the next nine and the bottom three, laid out like a night.",
        },
        {
          name: "A season in progress",
          detail:
            "The current season is labelled in progress with the number of games played of 82 and the date it runs through. Its minutes bar scales with games played, so a board exists from the first weeks.",
        },
        {
          name: "Shortened seasons",
          detail: "A finished season with fewer than 82 games is labelled with its length and uses the same scaled minutes bar.",
        },
        {
          name: "Season picker",
          detail: "Arrows step a season back or forward and a menu lists every scored season, staying on the view that is open. The Seasons link goes straight to the newest one.",
        },
        {
          name: "Sort and search",
          detail:
            "The table sorts by GLUE, name, games, minutes or any of the fourteen components, and searches by player name or team abbreviation.",
        },
      ],
    },
    {
      title: "Stars and value",
      summary: "Two more views of a season board. Neither changes a score, only who is on the list.",
      items: [
        {
          name: "A switch on every season",
          detail:
            "Each season page has an Everyone and Stars switch under its title. A season with contract data also offers Value, which today is the current season.",
        },
        {
          name: "Gluiest stars",
          detail:
            "The qualified players at 27% usage or more, ranked among themselves by GLUE. They are still scored against the whole league, and the line under the title counts how many of them score above zero.",
        },
        {
          name: "The same board for stars",
          detail: "The stars view reuses the season layout: the top star's ledger, the next nine, the bottom three and a sortable table of every star.",
        },
        {
          name: "Most GLUE per dollar",
          detail:
            "The value view lists players with a positive score and a listed contract, ranked by GLUE per $1M of this season's salary. Players below zero are left out, because a negative score over a salary does not rank anything sensibly.",
        },
        {
          name: "Value table",
          detail:
            "Each row shows minutes, GLUE with its hurt and helped strip, the player's rank on the full board, this season's salary, the deal's average annual value and the ratio. It sorts by any of those and searches by name or team.",
        },
        {
          name: "What the value view leaves out",
          detail:
            "The page says how many qualified players have no listed contract, mostly two-way deals, and gives the date the contracts were pulled. The source lists current deals only, so past seasons have no value view.",
        },
      ],
    },
    {
      title: "Careers",
      summary: "A running balance across every completed season a player qualified in.",
      items: [
        {
          name: "Career GLUE",
          detail:
            "The sum of a player's completed, qualified season scores. Zero is an average season, so years above average add to the balance and years below draw it down.",
        },
        {
          name: "Career table",
          detail:
            "Each row has the career total drawn to scale, the number of seasons, the span, the per-season average, the best season with a link to that board, and the teams played for.",
        },
        {
          name: "Highest or lowest",
          detail: "A toggle flips the table to read from the lowest career total up.",
        },
        {
          name: "Search and paging",
          detail: "Search filters by name, with or without accents. The table shows 40 rows at first and a Show more button adds the next.",
        },
      ],
    },
    {
      title: "Player pages",
      summary: "One page for every player who appears in any scored season or night.",
      items: [
        {
          name: "The answer first",
          detail:
            "The page opens on his photo, his score, and a sentence with his rank, what helps him most and what hurts him most. A bar under it shows where he sits between last and first, with the league's average marked.",
        },
        {
          name: "Not enough minutes yet",
          detail: "A player short of the bar this season leads with his latest night, and the page says how many of the minutes he has played.",
        },
        {
          name: "A season's ledger",
          detail: "The current season's ledger sits beside the chart, or the most recent season's when the player is not active.",
        },
        {
          name: "GLUE by season",
          detail:
            "A bar per qualified season, up for above average and down for below, each linked to that season's board. The best season is highlighted, the season in progress is hatched, and career GLUE and its rank stand above.",
        },
        {
          name: "Closest profiles",
          detail:
            "Up to three players from the same season whose fourteen contributions are nearest to his, each a link into a comparison. Past a set distance the page says there is no close match.",
        },
        {
          name: "Season by season",
          detail:
            "A table of every qualified season with team, games, minutes, GLUE, rank and all fourteen counts, with this season's salary and the deal's average annual value when a contract is listed. On a phone each season opens its own line.",
        },
        {
          name: "Last ten, game log and best nights",
          detail: "Ten bars for his last ten games, then every scored game with opponent, minutes and rank, and a list of his best nights.",
        },
      ],
    },
    {
      title: "Teams",
      summary: "A page for each of the thirty teams, and one that lists the best glue guy on every team.",
      items: [
        {
          name: "The roster by GLUE",
          detail: "Every qualified player on the team with his league rank, his hurt and helped strip, and how many games he was the team's best in.",
        },
        {
          name: "Last game and recent bests",
          detail: "The team's last final score with its players ranked on that night, then the team's best score in each recent game.",
        },
        {
          name: "Linked from everywhere",
          detail: "Team names on the player pages lead to the team page.",
        },
      ],
    },
    {
      title: "Compare",
      summary: "Two players side by side, with the gap between them accounted for.",
      items: [
        {
          name: "A bridge that adds up",
          detail:
            "The comparison starts at one player's score, moves by what each column is worth and lands on the other's. It is computed in hundredths, so the rows on screen add up to the gap on screen.",
        },
        {
          name: "The result in words",
          detail: "A sentence names who is ahead and by how much, which columns make most of the gap, and what the other player wins back.",
        },
        {
          name: "Any two seasons",
          detail: "Each side has its own season, so a player can be compared with himself in another year. The page notes that each score is relative to its own season.",
        },
        {
          name: "An address for every pair",
          detail: "Each finished comparison has its own address, title and preview picture.",
        },
      ],
    },
    {
      title: "Search and sharing",
      items: [
        {
          name: "Find anyone from any page",
          detail:
            "The header button, the phone's Search tab or the / key opens a search over every scored player and team. It ignores accents, moves with the arrow keys and remembers recent picks.",
        },
        {
          name: "Share the picture",
          detail:
            "Share sends a tall card of the score through the phone's share sheet. On a desk the same control copies the link or the image.",
        },
        {
          name: "Previews that say the score",
          detail: "Nights, players, teams, seasons, comparisons and single scorecards each draw their own link preview, with the player's photo.",
        },
        {
          name: "On a phone",
          detail: "The site has a tab bar on phones, home screen icons and an app manifest, and its tables fold to the columns that fit.",
        },
      ],
    },
    {
      title: "Method page",
      summary: "The whole formula, published on the site.",
      items: [
        {
          name: "The name is the formula",
          detail:
            "The page opens by spelling out Gritty, Low-Usage, Errorless as the three parts of the calculation: seven kinds of play that win a possession or points, a penalty on the share of possessions a player finishes, and six kinds of mistake. A one-minute version follows, worked through on last season's leader.",
        },
        {
          name: "Does it hold up?",
          detail:
            "The page tests the index in public: how well a season repeats, how little one night proves, how often the side with more GLUE wins, and how much the ranking moves when the weights do. It also says a margin of error was tried and failed its test, so none is shown.",
        },
        {
          name: "Against the Hustle Award",
          detail:
            "Every winner of the NBA Hustle Award since 2016-17 is listed with his GLUE rank that season. Six of the ten were in the top 25 and the other four were 77th or lower, and all ten are printed.",
        },
        {
          name: "What changed",
          detail: "Version 1.1 is written up on the page: charges count again, drawn and committed, and every season from 2010-11 and every night was scored again.",
        },
        {
          name: "The equations",
          detail: "The z-score, the sample standard deviation and the weighted sum are set as MathML.",
        },
        {
          name: "Components and weights",
          detail:
            "A table of all fourteen components with the weight, the reason it counts, the pbpstats field it is read from, and what one event was worth in the latest finished season: the weight divided by that season's standard deviation.",
        },
        {
          name: "A worked example",
          detail: "The leader of the latest finished season is shown as a full ledger, so a reader can follow one score from counts to total.",
        },
        {
          name: "Who is compared with whom",
          detail: "Separate sections state the pool for seasons, single games and careers, including the minutes bars and why careers start in 2005-06.",
        },
        {
          name: "Stars and value explained",
          detail: "A section states what the two extra season views show, that neither changes a score, and where the contract figures come from.",
        },
        {
          name: "Calibration notes",
          detail:
            "The page reports the free throw percentage at which a trip to the line is worth nothing, computed from the season's deviations, and explains why loose ball fouls drawn was trimmed.",
        },
        {
          name: "Left out on purpose",
          detail:
            "A list of seven things the index does not count, each with its reason, including raw blocks, dead-ball turnovers, second chance points and minutes as a penalty.",
        },
      ],
    },
    {
      title: "Open data",
      items: [
        {
          name: "The latest night as JSON",
          detail: "/data/latest.json is the most recent night: its games, the baseline it was scored against, and every qualified player's counts and contributions.",
        },
        {
          name: "Any night or season",
          detail: "/data/glue-YYYY-MM-DD.json returns any scored night and /data/season-YYYY-YY.json any season board, in the same shape the pages are built from.",
        },
        {
          name: "A feed",
          detail: "/feed.xml is an Atom feed of the last thirty complete nights, each with its sentence and top five.",
        },
        {
          name: "Source and scope stated",
          detail: "The footer of every page credits pbpstats.com, says the index covers the regular season only, and states that the site is not affiliated with the NBA.",
        },
      ],
    },
  ],

  engineering: [
    {
      name: "A job that waits for the last game",
      detail:
        "GitHub starts scheduled runs hours late, so the workflow is scheduled every hour and a run with nothing to do ends in seconds. Between midnight and 9:30am Eastern it stays on and looks again every 15 minutes until last night is complete. Each step publishes before the next one can fail, and pushing the raw data triggers a Vercel build.",
    },
    {
      name: "Two sources for one slate",
      detail:
        "pbpstats sometimes lists a game late, so ESPN's scoreboard is asked first which games were played. A game counts once both teams have rows and their players' points add up to the final score. Until then it is named as missing.",
    },
    {
      name: "Never publish a bad pull",
      detail:
        "A pull that would lose a stored game or player is refused, season totals that fall behind the stored nights are refused, and new data that does not score is dropped before it is pushed. A game that is only late does not fail the run.",
    },
    {
      name: "pbpstats for every count",
      detail:
        "Every count and score comes from the pbpstats.com API, which derives it from NBA play-by-play: one endpoint for player totals, by season or by a single date, and one for completed games. Only the regular season is requested.",
    },
    {
      name: "Raw data committed, scores recomputed",
      detail:
        "The repo stores only what pbpstats returned, one file per night and one per season. Scores are computed from those files on every build, so a change to the formula needs no re-fetch.",
    },
    {
      name: "Raw fields kept beyond the formula",
      detail:
        "The stored files keep pbpstats' own columns, including some the formula does not use, so a formula change needs no new pull. A file in the old format, without charges, is refused by the build and pulled again.",
    },
    {
      name: "Stat corrections",
      detail:
        "After a new night, the two before it are pulled again. The run also compares the whole season with the published schedule and repairs any night that is missing, partial or different.",
    },
    {
      name: "Resumable backfill with retries",
      detail:
        "One command repairs or backfills any night of a season and can be stopped and restarted. Each request gets up to six attempts with a wait that starts at two seconds and doubles.",
    },
    {
      name: "Sentences checked against the data",
      detail:
        "The sentences are written from the numbers by plain functions, with no language model. A separate script reads each finished one back and derives every figure in it again from the scored nights, without using the code that wrote it.",
    },
    {
      name: "Evidence computed at build",
      detail:
        "The statistics on the method page are recomputed with every build from the same data as the boards, with a seeded generator so two builds of the same data print the same numbers. Rank ranges are published only if their backtest covers between 75% and 85% of ranks. It did not, so the page leaves them out.",
    },
    {
      name: "Tests against made-up sources",
      detail:
        "The nightly job is tested against fake versions of its sources: late games, half-finished box scores, an empty answer, a renamed field, a clock change. Every pull request runs those tests with the data build, the types and the linter.",
    },
    {
      name: "One formula file",
      detail:
        "The fourteen components, their weights and the thresholds live in lib/formula.ts, which has no dependencies and is imported by both the pipeline and the site. The method page's table is rendered from the same list the scores are computed with.",
    },
    {
      name: "What each component is and why",
      detail:
        "Credits are steals and recovered blocks at 1.0, offensive fouls drawn at 0.9, offensive rebounds at 0.8, threes made at 0.7, and free throws made and loose ball fouls drawn at 0.4. Debits are live-ball turnovers and usage rate at 1.1, bad fouls at 0.8, offensive fouls committed at 0.5, and missed free throws, shots blocked and loose ball fouls committed at 0.3. Weights descend by how directly the event flips a possession or gives away points.",
    },
    {
      name: "Choices inside the components",
      detail:
        "Offensive fouls, drawn and committed, include charges. Only blocks the defense recovers count, only live-ball turnovers are penalized, and bad fouls are shooting fouls plus non-shooting penalty fouls that are not take fouls. Loose ball fouls drawn is held to 0.4 because it tracks offensive rebounding at r = 0.78. Every count is a raw total, and usage rate is the one rate, weighted 1.1 against so high-minute stars cannot win on volume.",
    },
    {
      name: "Z-scores with a sample deviation",
      detail:
        "Each component is standardized against its pool with the sample standard deviation, multiplied by its weight and summed. A component with no spread in the pool contributes zero, contributions are stored to three decimals and the score to two.",
    },
    {
      name: "Scoring a single game against the season to date",
      detail:
        "A player needs 15 minutes in a game to be scored. His pool is every qualified player-game of the season up to and including that night, so the size of the slate does not change what a line is worth. Early in a season the pool is extended to 3,000 player-games, first with the most recent games before the season and then with games after the night, and its size and dates are stored with the night.",
    },
    {
      name: "Prefix sums over every player-game",
      detail:
        "All qualified player-games are laid out in date order with running sums of each component and its square. The mean and deviation of any window come from two lookups, so every night's baseline is computed without rescanning the pool.",
    },
    {
      name: "Season qualification and untracked seasons",
      detail:
        "The minutes bar is 1,000 times team games over 82, rounded, so it scales during a season and in shortened ones. A season is skipped when fewer than half its qualified players have an offensive foul drawn or fewer than 30% have a loose ball foul drawn, which is how seasons before the play-by-play tracked those fouls are excluded.",
    },
    {
      name: "Contracts from Basketball Reference",
      detail:
        "Salaries come from one page, Basketball Reference's contracts table, parsed for each player's salary this season and the average over the listed years of his deal. The pull is best-effort: a failed request, a missing season column or fewer than 300 parsed contracts leaves the last good file in place and never fails the run. Contracts are joined to pbpstats players by a normalised name: accents, punctuation, hyphens and suffixes such as Jr. are removed and case is ignored. The build logs how many qualified players matched, and a player with no match is left without a salary.",
    },
    {
      name: "Stars and value without rescoring",
      detail:
        "Both views are filters over the scored season board. Stars keeps the players at or above a usage constant of 27 and renumbers them, and value divides GLUE by salary in millions for positive scores and sorts by it. Value pages are generated only for seasons that have a contract file.",
    },
    {
      name: "Navigation that answers the click",
      detail:
        "A line along the bottom of the header starts when a navigation is requested and completes when the new path commits. Pages crossfade with React view transitions and slide in the direction of the arrow when stepping a night or a season, sections arrive in a short stagger, and long tables render 40 rows at a time behind an intersection observer. All of it is switched off under reduced motion.",
    },
    {
      name: "Static pages, with pairs drawn on request",
      detail:
        "The build writes scored JSON for every night, season, team, player and the career table, and those pages are generated from it with no database. Comparisons and single scorecards are drawn the first time someone opens one and then kept. An address with no score behind it is answered with a real 404. The night and season boards are also the public JSON the site serves.",
    },
  ],
};
