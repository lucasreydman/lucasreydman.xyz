import type { ProjectDepth } from "../types";

/*
  Written from the fantasy-lineup-lab repo: src/components (every panel),
  src/lib (moves, plan, lineup, trade, waivers, blend, power, liveMatchup,
  history, dynasty, availability, demo, themes), api/ and shared/, the README,
  vite.config.ts and the tests. Read again 2026-12-25.
  Every number here is a constant or a count in that code.
*/
export const depth: ProjectDepth = {
  features: [
    {
      title: "Opening a league",
      summary: "There is no account to make. A Sleeper username or a league link is enough, and there is no password.",
      items: [
        {
          name: "Find leagues by username",
          detail:
            "Type a Sleeper username and the app lists that account's leagues. Under each one is the first move your team should make there, the number of moves, the points at stake and the first lock, and leagues with something to do come first.",
        },
        {
          name: "Open by league link",
          detail: "Paste a Sleeper league page's address or the bare league ID to open a league you are not in. The app asks which team is yours and remembers the answer on that device.",
        },
        {
          name: "Demo league",
          detail:
            "Ten invented teams draft real players by ADP, all worked out on the device. It comes with three trades to grade, a starter left on your bench and a healthy player in your IR slot. Out of season it replays Week 10 of the last finished season.",
        },
        {
          name: "Your team picked for you",
          detail:
            "The app matches your Sleeper user ID against each roster's owner and co-owners and opens on your team. Either side can be changed to any other team in the league, and a team cannot be chosen against itself.",
        },
        {
          name: "League header",
          detail:
            "The header shows the league name, team count, the current week and a scoring label read from the league's settings. Tapping it switches leagues and stays on the same tab. Leagues can be pinned and put in your own order.",
        },
        {
          name: "Plain errors",
          detail:
            "A failed load says what to do about it. A mistyped username, an email address typed as one, a league Sleeper does not have and a lost connection each get their own sentence.",
        },
      ],
    },
    {
      title: "This week",
      summary: "The app opens on your team, with one list of what to do and when to do it by.",
      items: [
        {
          name: "Do this, in order",
          detail:
            "Roster moves that have to come first, then who to start over whom with the soonest kickoff on top, then the best pickup. Each line has the points it adds and its deadline, and following them all ends on the best lineup the roster can field.",
        },
        {
          name: "Wait for news",
          detail:
            "A doubtful starter with a backup who plays later gets one line: start him, and the name to use if he is ruled out. It says when to check, and its points are kept out of the total because they depend on you checking.",
        },
        {
          name: "Toss-ups",
          detail:
            "A swap worth under a point is marked a toss-up, and for kickers the bar is three points. In 2026 the higher projection between two kickers that close won only 51% to 54% of the time.",
        },
        {
          name: "Where you stand",
          detail:
            "Tiles show the week's projection, the rest of the season a week with your place in the league, and your chance to win drawn as field position, both as set and with both lineups at their best.",
        },
        {
          name: "Where you're strong",
          detail:
            "A bar for each position compares the points your starters there project for with the league average.",
        },
        {
          name: "Waiver targets",
          detail:
            "Free agents who would add points to your lineup, with the weeks they would start, who they would replace and who makes way. In the playoffs each later week counts at the chance your team is still playing in it.",
        },
      ],
    },
    {
      title: "Live matchup",
      summary: "The week's game while it is being played.",
      items: [
        {
          name: "Scores and pace",
          detail:
            "Both lineups as set in Sleeper, with each starter's points, his game clock and a projected finish. Scores and clocks refresh every 30 seconds while a game is on, and stop while the tab is hidden.",
        },
        {
          name: "Win chance",
          detail:
            "It comes from how far the projections still in play usually miss, so it firms up as games end. In a backtest of 2,503 matchups from 31 leagues, teams given 75% won 71% to 77% of the time.",
        },
        {
          name: "Hurt during the game",
          detail:
            "News on the starters is read every two minutes. A player ruled out loses the rest of his projection, and one listed as questionable to return keeps half of it.",
        },
        {
          name: "Playoffs",
          detail:
            "Once they start the app reads Sleeper's own bracket: byes, consolation games, two-week rounds and who is out.",
        },
        {
          name: "Leagues without matchups",
          detail:
            "In a chopped league, where the lowest score each week is out, the tab lists the teams still in with each one's chance of being lowest.",
        },
      ],
    },
    {
      title: "Building a trade",
      summary: "Four ways to put a player in the trade, so it works with a mouse and with a thumb.",
      items: [
        {
          name: "Trade bar",
          detail:
            "You send and You receive each have an Add player picker that searches that team's roster by name, NFL team or position and lists it in position order. Players in the trade show as chips, with a dot when their worst flag is a warning or worse.",
        },
        {
          name: "Drag between rosters",
          detail:
            "Drag a row from one team's panel to the other. While anything is being dragged, both panels outline themselves as drop zones and say what a drop there will do.",
        },
        {
          name: "Press and hold on a phone",
          detail:
            "Most touch browsers do not fire drag events, so a 260 millisecond press lifts the row into a chip that follows the finger. A swipe that moves more than 10 pixels before the hold finishes is left alone as a scroll.",
        },
        {
          name: "Drop dock",
          detail:
            "When the two rosters are stacked, the other team can be a long way down. While a drag is in progress both teams are pinned to the bottom of the screen as large drop targets, and the page scrolls when the finger nears the top edge or the dock.",
        },
        {
          name: "Row actions",
          detail:
            "Every row has its own actions: trade to the other team, drop, move to IR, activate, add, or undo. On a desktop they are buttons on the row, and on a phone they sit behind one button that opens the player card, except a single main action such as Add.",
        },
        {
          name: "Reset with undo",
          detail:
            "Reset sends every player back and clears every drop, IR move and pickup on both teams. For 6 seconds a bar offers to undo it, and the offer is withdrawn if you start a new change, so an undo can never overwrite newer work.",
        },
        {
          name: "The trade lives in the link",
          detail:
            "League, tab, both teams, the players each way and the week range are written to the URL as you work, so copying the address shares the trade, though not any drops or pickups you chose by hand. Someone you send it to who is in the trade sees it from their own side.",
        },
      ],
    },
    {
      title: "Projected impact",
      summary: "The answer to the trade: what it does to both starting lineups, over the weeks you care about.",
      items: [
        {
          name: "Week ranges",
          detail:
            "Presets for this week, the next 3 weeks, the rest of the regular season, the rest of the season and the playoffs, plus two selectors for any start and end week. The playoff weeks come from the league's own settings (start week, bracket size, one or two week rounds), and presets that would cover the same weeks are shown once.",
        },
        {
          name: "Before and after for both teams",
          detail:
            "Each team gets a card with its projected starting lineup total before the trade, after it, the difference and the difference per week.",
        },
        {
          name: "Verdict",
          detail:
            "One line reads the two differences: win-win, helps you and hurts them, helps them with no change for you, hurts both lineups, or roughly neutral.",
        },
        {
          name: "Change by week",
          detail:
            "When more than one week is selected, a bar chart shows one pair of bars per week, your change beside your partner's, on an axis that picks its own round gridlines. The two series colours identify the teams and the side of the zero line says whether the week got better or worse.",
        },
        {
          name: "Pick a week from the chart",
          detail:
            "Click or tap a week, or use the two arrows, and the lineups below switch to it. Hovering shows the figures in a tooltip, and the selected week's figures are always written out under the chart because touch screens have no hover.",
        },
      ],
    },
    {
      title: "Lineups after the trade",
      summary: "Both rosters, re-optimized for the week on screen, with every change marked.",
      items: [
        {
          name: "Best legal lineup",
          detail:
            "Each team's starters are the highest scoring legal lineup for that week, including leagues with overlapping flex slots (W/R, W/T, Superflex) and IDP slots. A player whose game has kicked off stays where his manager had him.",
        },
        {
          name: "What changed",
          detail:
            "A player who arrived in the trade is tagged NEW, a bench player who now starts is tagged START and a starter who lost his spot is tagged BENCH. Each new starter names who he replaces and that player's projection.",
        },
        {
          name: "Projections coloured by tier",
          detail:
            "Each projection is coloured by a per-position scale (strong, solid, thin), so it is clear which starters are carrying the week. With Sleeper projections and more than one week selected, the total over the range sits under the weekly number.",
        },
        {
          name: "Byes and empty slots",
          detail:
            "A player on bye scores zero for that week and his row says BYE. When nobody on the roster can fill a slot, the slot is shown as empty instead of being hidden.",
        },
        {
          name: "Slot pills in position colours",
          detail:
            "Each slot has a pill in its position's colour, and a flex pill is split into the colours of the positions it accepts.",
        },
        {
          name: "Bench, traded away, IR and taxi",
          detail:
            "The bench is ordered the way Sleeper orders it, QB to DEF, best projection first. Players traded away are listed struck through with an Undo, and IR and taxi squad sections appear only for leagues that use them.",
        },
      ],
    },
    {
      title: "Roster moves",
      summary: "A trade that is not one for one leaves a roster too big or too small. The app makes both rosters legal and shows its work.",
      items: [
        {
          name: "Too many players",
          detail:
            "The app first moves IR-eligible players to open IR slots, which costs nothing, then cuts whoever costs the team's best lineups the fewest points. It never cuts a player you just traded for, picked up or chose to keep.",
        },
        {
          name: "Too few players",
          detail:
            "Each open spot is filled with the best available pickup, and the list is ranked again after each one so the second pickup accounts for the first.",
        },
        {
          name: "Judged on the rest of the season",
          detail:
            "Cuts, IR moves and pickups are decided over every week through the league's last playoff week, whatever range is on screen. A player who only matters in week 15 is not cut because you happen to be looking at this week.",
        },
        {
          name: "Waiver wire, best fits",
          detail:
            "When a roster has room, a section lists the top free agents with the reason for each: the weeks he would start and the points he adds, or the position he gives depth at. A third quarterback in a one-quarterback league is never suggested, however well he projects.",
        },
        {
          name: "Players coming back from IR",
          detail:
            "An injured player comes back once he may play and is worth it. With a full roster that takes a cut, so he returns only when what he adds at his odds of playing beats what the cheapest cut costs. A healthy player sitting on IR comes off it now, because Sleeper blocks adds until he does.",
        },
        {
          name: "Every automatic move can be reversed",
          detail:
            "Automatic moves are tagged (AUTO-DROP, AUTO-ADD, AUTO-IR, AUTO OFF IR, BACK FROM IR) and each has a button to refuse it: Keep, Remove pickup, Keep active, Keep on IR. Refusing one makes the app choose the next best option.",
        },
        {
          name: "Your own moves",
          detail:
            "You can drop a bench player, stash an eligible one on IR, activate one or add a free agent yourself. IR eligibility follows the league's commissioner settings for Out, Doubtful, suspended and the other designations.",
        },
        {
          name: "Roster count and one shared wire",
          detail:
            "A strip on each panel shows the roster count against the limit, any open spots and a summary of the moves made. Your team picks from the waiver wire first and your partner picks from what is left, so both teams never add the same player.",
        },
      ],
    },
    {
      title: "Rankings and title odds",
      summary: "Every team and every player, sized to the league you are in.",
      items: [
        {
          name: "Power rankings",
          detail:
            "Ten thousand simulated seasons give each team its points a week, playoff and title odds, a projected record and a tier from Favorite to Longshot. A row opens on the team's best players and its expected score by week.",
        },
        {
          name: "Standings and bracket",
          detail:
            "The projected final standings with the chance of every finishing place, and the bracket they would produce.",
        },
        {
          name: "Player rankings",
          detail:
            "Players are ranked on points over replacement for the rest of the season, per game or this week, with grades like WR1 and RB2 set by league size and tiers cut at the natural breaks in value.",
        },
        {
          name: "Edges that hold up",
          detail:
            "A projected edge is cut by the share of such edges that has shown up in results. For later weeks a running back keeps 70% of his, a kicker 23% and a defense 14%.",
        },
        {
          name: "Long-term view",
          detail:
            "Dynasty leagues get a second ranking of teams and players on market value, next to the one for this season.",
        },
      ],
    },
    {
      title: "Trade history and dynasty",
      summary: "Every completed trade in the league, graded on the day and as it stands.",
      items: [
        {
          name: "Two grades",
          detail:
            "The first is what each player projected for when the deal was made. The second is what he has scored since plus what he projects for now. Both count points over replacement, so a two-for-one is not won by getting more bodies.",
        },
        {
          name: "What kind of deal it was",
          detail:
            "Each trade gets one label, such as Fleece, Turned around or Evened out, and a sentence that says who did what to whom. A chart follows the value week by week.",
        },
        {
          name: "Luck and judgment",
          detail:
            "Games a player misses after the deal are counted as luck, apart from how well he has played. A table of managers splits their results the same way and grades each one's trading.",
        },
        {
          name: "Dynasty grades with picks",
          detail:
            "Dynasty trades are graded on DynastyProcess's open market values. A pick is priced by its exact spot once the order is known, as early, middle or late for next year, and by round further out. A pick that has been used counts as the player it became.",
        },
        {
          name: "Every season",
          detail:
            "The history follows a league back to its first season.",
        },
      ],
    },
    {
      title: "Lineup Lab projections",
      summary: "The app's own numbers, which start from the betting market. Sleeper's are one switch away in Settings.",
      items: [
        {
          name: "Sleeper or Lineup Lab",
          detail:
            "Lineup Lab projections are the default. One switch in Settings changes the source for every number in the app, and the choice is remembered.",
        },
        {
          name: "Sportsbooks lead",
          detail:
            "Where Pinnacle or Underdog has a player prop (passing, rushing and receiving yards, receptions, attempts, touchdowns, kicking points), the market's expected value carries 85% of the weight on that stat when two books quote it and 70% when one does.",
        },
        {
          name: "Sleeper and ESPN fill the gaps",
          detail:
            "Books price only some stats for some players. Every other stat ESPN also projects is the average of Sleeper's and ESPN's projections. Defenses stay on Sleeper's numbers, because the ESPN feed carries no defensive stats.",
        },
        {
          name: "Game script and health",
          detail:
            "Team implied totals and the spread adjust the stats the books did not price. A Questionable player counts at his chance of playing from the latest practice report: 98% after a full practice, 80% limited, 11% if he missed the week's last one, with separate rates for quarterbacks and concussions. Doubtful is 2%, and Out and IR players go to zero.",
        },
        {
          name: "See how a number was built",
          detail:
            "Tap a player's points for the breakdown: Sleeper's number, what each step added or removed, and the result. Sleeper's number stays under each projection with an arrow showing which way the app moved it.",
        },
        {
          name: "Later weeks",
          detail:
            "Books only price the current week, so later weeks use Sleeper's projection. A player who is hurt now counts in each of them at his measured odds of being back. Every projection, from either source, is scored with the league's own settings.",
        },
        {
          name: "Explained in the app",
          detail:
            "Settings opens a five-step explanation of the projections. A longer guide covers every page and term, and a tour of the main parts runs the first time a league is opened.",
        },
        {
          name: "When the market feed is down",
          detail:
            "The app retries once on its own, then says it could not reach market data, shows Sleeper's numbers and offers a Retry button.",
        },
      ],
    },
    {
      title: "News and trade alerts",
      summary: "What you should know about a player before he joins your roster.",
      items: [
        {
          name: "Player card",
          detail:
            "Tap a player for his status flags, the projection breakdown for the week on screen, his latest news from Sleeper's feed and the actions available for him.",
        },
        {
          name: "Flags",
          detail:
            "Injury designation with body part, notes and start date, practice report, roster status, not being on an NFL team, a bye this week or in the next 3 weeks, a rest-of-season projection of zero, and news in the last 3 days. They are sorted worst first, and an IR tag is not repeated as a second flag about the zero.",
        },
        {
          name: "Heads up before you trade",
          detail:
            "Once a trade has a player coming to you, every player joining your roster by trade, pickup or IR activation who has a warning-level flag or news in the last 3 days is listed under the trade bar with all his flags and his latest headline. When nobody is flagged, a one-line note says so.",
        },
        {
          name: "News against the injury tag",
          detail:
            "Sleeper's injury tag can lag the news. When the newest headline says a tagged player is good to go, or an untagged one is ruled out, the card and the alert point out that the tag has not caught up.",
        },
        {
          name: "Reading the news",
          detail:
            "The five newest items show their source and age. Long blurbs fold to four lines, the analysis opens on request and each item links to the full story.",
        },
      ],
    },
    {
      title: "Phone and install",
      summary: "It is built to be used on a couch as much as at a desk.",
      items: [
        {
          name: "Installable app",
          detail:
            "Lineup Lab installs from the browser on iPhone, Android and desktop with its own icon and a full-screen window. Get the app shows the steps for the device it detects, with tabs for the other two, and uses the browser's install prompt where one exists.",
        },
        {
          name: "Color schemes",
          detail:
            "Ten of them. Night Game is the brand, and most of the others are palettes from code editors, such as Dracula, Nord and Tokyo Night. Each is tuned so every text color reads on every panel.",
        },
        {
          name: "Offline fallback",
          detail:
            "The app shell is cached, and league data, projections and the market feed fall back to the last copy fetched when the network is slow or gone.",
        },
        {
          name: "Phone layout",
          detail:
            "On a narrow screen the rosters stack, rows tighten, the whole row opens the player card and panels open as bottom sheets. Content stays clear of the notch and the home indicator in the installed app.",
        },
        {
          name: "Touch details",
          detail:
            "A long press on a row does not open the browser's context menu or select text. The phone gives a short vibration when a drag starts where it supports one, and the row being dragged dims so it is clear what is in hand.",
        },
      ],
    },
  ],

  engineering: [
    {
      name: "Lineups by exact assignment",
      detail:
        "Setting a lineup is a matching problem between slots and players with projected points as the weight, and I solve it exactly with the Hungarian algorithm because a greedy fill gets overlapping flex slots wrong. Each slot also has a dummy column so it can stay empty, and a large bonus per filled slot makes the solver fill every slot it can before it maximizes points.",
    },
    {
      name: "Scoring from the league's own settings",
      detail:
        "Sleeper's projected stat keys share names with a league's scoring settings, so a player's points are the dot product of the two. That one function covers PPR, tight end premium and custom bonuses without a case for each.",
    },
    {
      name: "A fair before and after",
      detail:
        "The roster is settled twice with the same rules, once without the trade and once with it, and the lineups are solved for every week in both. Because IR returns are played out in the baseline too, a player you would get back anyway is not credited to the trade, and trading away a player on IR costs every week he would have started.",
    },
    {
      name: "Choosing who to cut",
      detail:
        "For each cut the app removes every candidate in turn, re-solves the lineups over the rest of the season and drops the one whose absence costs the fewest points, with ties going to the lowest raw projection. Stashing on IR uses the same search, except the player still counts from the week he is back.",
    },
    {
      name: "Scheduling IR returns",
      detail:
        "IR players are sorted by the first week they are projected to score and activated in that order. Each activation that overfills the roster triggers a cut judged only on the weeks from that point on, and the roster used for any week is the one after all returns due by then.",
    },
    {
      name: "Ranking pickups by lineup gain",
      detail:
        "A free agent's value is how much he adds to the solved lineups over the horizon, which makes the ranking positional by construction. Hard caps stop dead-weight adds (quarterbacks and tight ends at starting slots plus one, kickers and defenses at the number of slots), and pure depth adds go to the position furthest below its share of the starting lineup.",
    },
    {
      name: "Keeping the waiver scan cheap",
      detail:
        "The wire is only scanned once a roster has room. One bulk projections call shortlists the best 8 unrostered, healthy players at each position the league can start, and only those get per-player projections for the full season.",
    },
    {
      name: "A list where every step is legal",
      detail:
        "The moves depend on each other: a pickup may need a cut, a cut may need a player off IR, and either can lock before the other. The list is built so each step can be made once the ones above it are done, and a pickup's points are measured against the best lineup without him so nothing is counted twice.",
    },
    {
      name: "Simulating seasons off the main thread",
      detail:
        "A web worker plays the season out 10,000 times and stops after 8 seconds on a slow device, with at least 1,000 done, and the page says how many it ran. Scores are drawn from a gamma distribution, which cannot go negative and has the long right tail that fantasy scores have.",
    },
    {
      name: "Injury odds from the record",
      detail:
        "The chance that a hurt player is back in a later week was measured on nflverse injury reports and snap counts from 2019 to 2026. It depends on how many games he has missed, his position and the injury: a concussion comes back sooner than average and an ankle later.",
    },
    {
      name: "Replaying past weeks",
      detail:
        "Projections are checked by rebuilding past weeks and scoring them. Over 8,703 player-weeks from 2024 and 2025 the blend missed by 0.032 points less than Sleeper's, with a 95% interval of 0.009 to 0.054. When the two disagreed about whom to start, the blend was right 53% of the time.",
    },
    {
      name: "Turning a prop line into an expected stat",
      detail:
        "A prop is a line with a price on each side, so I remove the vig to get the probability of the over and turn it into a median with the inverse normal CDF and a per-market standard deviation, capped at 15% of the line. Yardage is skewed, so the median is then raised to a mean: 6% for rushing, 9% for receiving. Touchdown prices become expected touchdowns through a Poisson model.",
    },
    {
      name: "Switching off what did not help",
      detail:
        "An earlier version moved projections for the opposing defense, by up to 10%. Replaying the 2024 to 2026 seasons showed it never made them better, so its cap is now zero. The code stays in place in case more seasons change the answer.",
    },
    {
      name: "Game script from the lines",
      detail:
        "Each team's implied total, taken from the book's own team total or derived from the spread and total, is compared with the slate average and clamped to 0.8 to 1.25. On stats no book priced, touchdowns move 60% of that ratio and volume 30%, favourites of 6.5 or more get 4% more rushing and 4% less passing with the reverse for underdogs, and a defense is scaled by its opponent's implied total.",
    },
    {
      name: "One market endpoint, four sources",
      detail:
        "A Vercel function fetches Pinnacle's lines and props, Underdog's props, ESPN's scoreboard lines and ESPN's fantasy projections in parallel and reports each source's state, so one failing never blanks the others. Quotes for the same player and market are merged, and ESPN fills any game Pinnacle lacks.",
    },
    {
      name: "Which week is being priced",
      detail:
        "Sleeper's week number lags early in the week and books post next week's games days ahead. The server reads the schedule, takes the first week whose games are not all complete, and keeps only lines for that week's pairings.",
    },
    {
      name: "Matching players across sources",
      detail:
        "Books publish props by name, so names are normalized (punctuation and suffixes removed), narrowed by the two teams in the game and by the positions the market implies, with a last name and first initial fallback and Sleeper's search rank to break ties. ESPN projections join on ESPN's player ID when Sleeper has it, and team names and old abbreviations from every source map to Sleeper's.",
    },
    {
      name: "Caching and rate limits",
      detail:
        "The functions share requests in flight and serve the last good value when a source fails. In the browser Sleeper's full player database is trimmed and kept for a day. Per-player projections retry with backoff and are never cached on failure, because that would score a healthy player at zero for the session.",
    },
    {
      name: "No backend to run",
      detail:
        "There is no database and no password: league data comes straight from Sleeper's public API in the browser, the trade is stored in the URL, preferences are in local storage, and the server code is six functions for the market, injuries, live scores, players, dynasty values and defense tables. The app is a static Vite build with a service worker.",
    },
    {
      name: "Tests on the logic that decides things",
      detail:
        "More than 400 Vitest cases cover the lineup solver, trades and roster moves, the order of the moves list, live scoring and locks, injury odds, the season simulation, trade grades, the server feeds and the contrast of all ten color schemes. A small Vite plugin serves the functions in development so one command runs everything.",
    },
  ],
};
