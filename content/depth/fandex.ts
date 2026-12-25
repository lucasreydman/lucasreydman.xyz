import type { ProjectDepth } from "../types";

/*
  Fandex, written from lucasreydman/fandex at 5fa3929: src/components/*,
  src/lib/* and its tests, src/app/*, scripts/* and
  .github/workflows/*. Every number below is a constant in that code or a
  count of its data file.
*/
export const depth: ProjectDepth = {
  features: [
    {
      title: "Years and teams",
      summary: "The two things a visitor sets. Everything else on the page follows from them.",
      items: [
        {
          name: "First-visit setup",
          detail:
            "A first visit with no shared link asks two questions: the birth year, then the teams. Just browse, Use all time and Escape all lead past it, and closing it counts as a visit, so it does not come back.",
        },
        {
          name: "Three eras",
          detail:
            "Since I was born, All time, or Custom years. All time runs from 1903, the first MLB season on record, and each league joins in its own first year. Custom years puts two handles on one ruler, labelled From and To, with the span between them shaded.",
        },
        {
          name: "The year is the control",
          detail:
            "The year sits inside a horseshoe that takes a seat for every season since, as soon as a whole year is typed. It can also be nudged with minus and plus or the arrow keys, or dragged along a ruler. On a phone the setup has its own number keys, so the phone's keyboard never covers the sheet.",
        },
        {
          name: "One team per league",
          detail:
            "Four large slots for the NFL, NBA, MLB and NHL, and five smaller ones for MLS, the WNBA, NWSL, PWHL and CFL. Any can stay empty. An empty slot carries its league's mark, so it says what goes there.",
        },
        {
          name: "The picker",
          detail:
            "A tab per league and a search box that looks past the open league. It knows cities, abbreviations, nicknames and the names clubs used to carry. Choosing a team moves on to the next league that still needs one, and the sheet closes itself after the last.",
        },
        {
          name: "Pick a whole city",
          detail:
            "A By city tab lists every metro area with a current club. One click fills every league that city plays in. Where a city has rivals, it asks which one is yours, and changes nothing until you say Done.",
        },
        {
          name: "Random fan, Clear and Undo",
          detail:
            "Random fan draws one active club in every league. Clear empties every slot. Undo brings back the teams that were there before either, or before a city.",
        },
        {
          name: "Folded once there is a team",
          detail:
            "The headline and the controls fold into one line above the result, such as the birth year and the teams, with a Change button that opens them again in place.",
        },
      ],
    },
    {
      title: "The scorecard",
      summary: "One fan's history, as a number and as the seasons behind it.",
      items: [
        {
          name: "The share of fans who had it worse",
          detail:
            "Luckier than N% of fans. The fan's teams are compared with every other way to follow one current team in each of the same leagues, over the same years. An average fan gets about 50%, and the number runs from 1 to 99. A button under it says how many possible sets of teams that is.",
        },
        {
          name: "A horseshoe of seasons",
          detail:
            "The fan's seasons are the seats of a horseshoe that is also a stadium seen from above: one tier per team, one seat per season, from red for bad years to green for good ones. A nail hole marks a title and a dot marks a lost final. Pointing, tapping or the arrow keys read a seat out.",
        },
        {
          name: "A verdict in words",
          detail:
            "Seven verdicts, from Spoiled rotten at 95 and up to Condolences below 6. The cut points are 95, 80, 61, 40, 21 and 6. The line under it follows the seasons too: a high number with no title gets a different sentence from one with several.",
        },
        {
          name: "The story behind it",
          detail:
            "Up to three sentences worked out from the seasons: which team carried the fan and which held them back, with the number they would have without it, when the last title came and how old they were, and the best or worst year their teams had together.",
        },
        {
          name: "Where you sit among the cities",
          detail:
            "A scale from 0% to 100% with a mark for each city, placed at the number a fan of that city's teams would have in the same leagues. Under it: how many cities had it worse or better, and whose fans have lived the closest life. The pointer or a finger anywhere along the line reads out the nearest city. With one team picked, the marks are the teams of its league.",
        },
        {
          name: "Four counts",
          detail:
            "Titles, set against how many an average fan would have seen over the same seasons. Finals lost. Great and awful seasons, a full standard deviation above or below that year's league, which the card puts as the best and worst 1 in 6.",
        },
        {
          name: "Season tape",
          detail:
            "The same seasons again as one strip per team, with columns that line up across teams. Beside each strip: when the team last won and how old the fan was, its place among the teams of its league, and its record. A year a team did not play is a dashed cell, and a tap keeps a season's record on show.",
        },
        {
          name: "Before a team is picked",
          detail:
            "The card's place is taken by a prompt that names the best and worst teams to follow in the era chosen. If a team is picked but has no finished season yet, it says so and offers the nearest year that does.",
        },
      ],
    },
    {
      title: "This season so far",
      summary: "The seasons under way stay out of the number until they end. This is what they could do to it.",
      items: [
        {
          name: "A row per team",
          detail:
            "Each picked team whose league is playing, with its record and where that ranks among the seasons of the fan's lifetime, such as 5th best of your 22 seasons. Before a quarter of the season is played it only says how many games are in.",
        },
        {
          name: "If they win it all",
          detail:
            "The number the fan would go to if that team won the title. A team its league has ruled out says it is out of the playoff race instead.",
        },
        {
          name: "Dated",
          detail: "The card says which day its results run through. The team whose season stands out most is also named under the verdict.",
        },
      ],
    },
    {
      title: "Sharing and comparing",
      summary: "Every result is a page of its own.",
      items: [
        {
          name: "A page per result",
          detail:
            "Share sends a link that holds the years, the teams and any changed scoring in its path. On a phone it opens the share sheet, and elsewhere it copies the message with the link. Links from before results had pages still lead to the right one.",
        },
        {
          name: "Pictures",
          detail: "Each link shows a preview of that fan's own horseshoe and number in a chat or a feed. Save picture makes a tall version, 1080 by 1920.",
        },
        {
          name: "Two fans side by side",
          detail:
            "Someone who opens a friend's link can put their own number next to it: titles, finals lost and the share of seasons that were awful, with the better side of each checked. Both are scored by the same rules. A third fan can put theirs next to either.",
        },
        {
          name: "Yours stay yours",
          detail: "A friend's teams never replace the ones saved in this browser unless the visitor chooses to keep them, and the words on a friend's card are about them, never you.",
        },
      ],
    },
    {
      title: "Another birthday",
      items: [
        {
          name: "Luck by birth year",
          detail:
            "The same teams for three birthdays: the fan's own, someone born another year, which starts a generation earlier, and the luckiest year. Each has its number and how many titles that person would have seen, over a chart of birth years going back 90 years.",
        },
        {
          name: "Try a parent or a child",
          detail:
            "Typing a year or tapping the chart moves the second birthday. It never changes the fan's own.",
        },
        {
          name: "Too soon to say",
          detail:
            "Birth years with too few finished seasons behind them are faded on the chart and are never called the luckiest or unluckiest. When every year reads about the same, it says so and names none.",
        },
      ],
    },
    {
      title: "Rankings",
      summary: "Every franchise of the nine leagues in one list, by team score. The data holds 210.",
      items: [
        {
          name: "Sortable columns",
          detail:
            "Team score, seasons, win rate, titles and lost finals. Each header explains itself in plain words on hover and sorts either way. Rows slide to their new places on a sort instead of jumping.",
        },
        {
          name: "What the score means",
          detail:
            "A line above the list says that the score runs from 0 for the worst team in these years to 100 for the best, where an average team lands, and that it is not the percentage on the card.",
        },
        {
          name: "Filter and search",
          detail:
            "Any mix of leagues can be shown at once, a search box matches team names and cities, and a switch hides inactive franchises. When the list is narrowed, a count says how many of the total are showing.",
        },
        {
          name: "Open a row",
          detail:
            "A row opens to that club's season tape, its record, its great and awful seasons and lost finals, any names it used to carry, and a line on where it stands against the other clubs of its own league.",
        },
        {
          name: "Your teams marked",
          detail: "The fan's own clubs are marked in the accent colour, here and on the other two views.",
        },
        {
          name: "Columns by screen width",
          detail:
            "A phone shows rank, team, win rate, titles and score. The other columns come in as the screen widens.",
        },
      ],
    },
    {
      title: "Every season",
      items: [
        {
          name: "One league on one sheet",
          detail:
            "Every club of a league against every season in the span, sorted best to worst, with titles and lost finals marked in their cells. It opens on the league of the fan's first team, scrolled to the newest season.",
        },
        {
          name: "Readout",
          detail: "Pointing at or tapping a cell prints the club as it was called that season, the record and the win rate, and says so when it was a great or an awful season.",
        },
        {
          name: "Fits any span",
          detail:
            "Cells narrow as the span grows, down to 10 pixels, and year labels thin out to match. The team column stays pinned while the seasons scroll sideways.",
        },
      ],
    },
    {
      title: "Cities",
      summary: "A city is scored on the seasons actually played there.",
      items: [
        {
          name: "The map",
          detail:
            "The United States and Canada with a circle on each metro area. A circle grows with the number of teams and is coloured by the city's score. The fan's own cities are ringed. A tap takes the nearest city, and where two sit almost on top of each other the card offers the neighbour.",
        },
        {
          name: "Former homes",
          detail:
            "A franchise's seasons count toward the city it was playing in at the time. Seattle keeps the Sonics' years and Montreal the Expos', and cities with no club today, such as Hartford and Quebec City, appear on the map when the span reaches back to them. The data holds 63 metro areas in all.",
        },
        {
          name: "Ranked list",
          detail:
            "Every city in order with the clubs playing there today, or No team now, and its score. The list and the map highlight together.",
        },
        {
          name: "City card",
          detail:
            "The chosen city's rank, score, combined win rate, titles and lost finals, then each club that played there. A current club shows its place on the full board, and since when if it arrived mid-span. A club that left is dimmed and shows its years there and what it is called now.",
        },
      ],
    },
    {
      title: "Nine leagues",
      summary: "The NFL, NBA, MLB and NHL lead. Five more sit alongside them on the same scale.",
      items: [
        {
          name: "The other five",
          detail: "MLS from 1996, the WNBA from 1997, NWSL from 2013, the PWHL from 2023-24 and the CFL from 1958.",
        },
        {
          name: "One scale for all nine",
          detail: "Each league is scored against its own spread, so a WNBA dynasty and a baseball dynasty land on the same line.",
        },
        {
          name: "Draws",
          detail: "In MLS and NWSL, where draws are part of the game, a draw counts as half a win. Elsewhere the rare tie is left out.",
        },
        {
          name: "Switch a league off",
          detail: "Any league can be left out of the rankings, the cities and the fan's number from the Scoring panel. The last one counted cannot be switched off.",
        },
        {
          name: "Artwork for every league",
          detail: "ESPN carries no CFL club logos and no CFL or PWHL league mark, so those come from TheSportsDB. A club with no artwork at all falls back to a monogram in its own colour.",
        },
        {
          name: "Names in full",
          detail: "Team and city names wrap instead of being cut off with an ellipsis, in the slots, the picker and the city card. A phone row in the rankings drops the city to keep the name whole.",
        },
      ],
    },
    {
      title: "Franchise history",
      summary: "Lineage follows each league's official record.",
      items: [
        {
          name: "Names and homes by season",
          detail:
            "A relocated or renamed franchise keeps its seasons, and each season remembers what the club was called and where it played. The Thunder's 1979 title shows as the Seattle SuperSonics and the Dodgers' 1955 as Brooklyn.",
        },
        {
          name: "Hornets, Pelicans and Browns",
          detail:
            "The 1988 to 2002 Charlotte Hornets belong to today's Hornets, as the NBA reassigned them, and the Pelicans begin in 2002. The Browns keep their history before 1996 and sit out 1996 to 1998, and the Ravens begin in 1996.",
        },
        {
          name: "Coyotes, Utah and the two Jets",
          detail:
            "The Arizona Coyotes are kept as an inactive franchise ending in 2024, and Utah starts as a new club that year. The first Winnipeg Jets are part of the Coyotes' history and today's Jets begin as the 1999 Atlanta Thrashers. The city of Winnipeg is credited with both.",
        },
        {
          name: "Wartime mergers",
          detail: "The merged teams of 1943 and 1944, Phil-Pitt and Card-Pitt, count for both clubs.",
        },
        {
          name: "The AFL",
          detail:
            "The AFL's seasons from 1960 to 1969 count for its clubs, and its title games of 1960 to 1965 count as championships. From 1966 the Super Bowl is the title.",
        },
        {
          name: "Folded clubs",
          detail:
            "The Arizona Coyotes, the Houston Comets, the Sacramento Monarchs and FC Kansas City keep their history as inactive franchises. They can be picked and ranked, they are listed after the active clubs in the picker, and their cities are credited for those seasons. A switch leaves them out. Other clubs that folded are not listed, but their seasons still count in how large and how spread out their league was each year.",
        },
        {
          name: "What is left out",
          detail: "The ABA, the WHA, the AAFC and the Federal League of 1914 and 1915 are not counted, nor is anything before a league's first season in the data.",
        },
      ],
    },
    {
      title: "Scoring panel",
      summary: "What counts as a good life as a fan is the visitor's call.",
      items: [
        {
          name: "Three weights",
          detail:
            "Sliders for overall record, typical season and championships, 50, 30 and 20 by default. They are shown as shares of their total, so they never have to be made to add up.",
        },
        {
          name: "Leagues counted",
          detail: "A chip per league, filled when it counts and struck through when it does not.",
        },
        {
          name: "Recency",
          detail: "All equal, Lean recent or Only lately. The last two halve a season's weight every 15 or every 6 seasons back.",
        },
        {
          name: "Seasons in progress",
          detail: "Unfinished seasons are left out unless switched on. The note under the switch names the seasons under way that day.",
        },
        {
          name: "Team colour",
          detail:
            "Highlights can take the colour of the fan's first team. Of the club's two colours it uses whichever has a contrast of at least 3.2 against the page, and sets text on it in white or dark ink by a 4.5 contrast test.",
        },
        {
          name: "How the number is made",
          detail:
            "The method is written out in the panel in plain words with no notation: the team score, the fan's percentage, how records are measured, how franchise history is followed and where the standings come from.",
        },
        {
          name: "Reset",
          detail:
            "One button puts the weights, the leagues, the inactive franchises, recency and the in-progress switch back. A card with changed scoring says so under the verdict.",
        },
      ],
    },
    {
      title: "Look",
      items: [
        {
          name: "Light and dark",
          detail: "The theme follows the system until it is switched, and the choice is saved. A script in the head sets it before first paint, so the wrong theme never flashes.",
        },
        {
          name: "One shape",
          detail:
            "The logo, the score, the year picker, the link previews and the saved picture all draw the same horseshoe from the same few numbers.",
        },
        {
          name: "Copy that follows the data",
          detail: "The intro's count of leagues and the all-time note listing when each league begins are built from the data file, so they stay true as leagues are added or switched off.",
        },
        {
          name: "Reduced motion",
          detail: "With the system's reduced motion setting on, layout animation and the dialog transitions are off.",
        },
      ],
    },
  ],
  engineering: [
    {
      name: "The scoring runs in the browser",
      detail:
        "The page is prerendered and every season of nine leagues since 1903 ships with it as one JSON file. All its scoring runs in the browser, so there is no database, no API key and nothing to wait for when a control moves. Only shared results and their pictures are made on the server, by the same engine.",
    },
    {
      name: "Every possible fan, counted",
      detail:
        "The fan's number compares one set of teams with every other set in the same leagues: 27,648,000 of them for five leagues, and far more for nine. Nothing is sampled. Scores are rounded to steps of 0.005, the engine counts the ways to reach each total for one half of the leagues and for the other, and walks the two against each other. A test compares it with a plain count of every fan.",
    },
    {
      name: "Staying responsive while dragging",
      detail:
        "The result is painted first, and the chart and the tabs follow behind it. The birth-year curve is built in one pass from the newest season back, adding a season at a time, and is worked out in slices of 10 milliseconds so a slider never waits for it. A test checks it against the full calculation at every year for 200 random fans.",
    },
    {
      name: "State in the address",
      detail:
        "Settings are written to the address only when they differ from the defaults. Reading them back clamps every year to the seasons on record, drops team keys and league names that do not exist and rejects malformed weights. A visitor's own fan is kept in local storage apart from any fan that came by link, so opening a friend's result changes nothing.",
    },
    {
      name: "The right fan on the first paint",
      detail:
        "The page is sent showing a default fan. A script in the head checks whether this visitor has a link or saved teams and, if so, shows a blank stand-in of the same size until the app has the right result, so nobody sees somebody else's number first.",
    },
    {
      name: "Pages and pictures from one path",
      detail:
        "A shared path is one regular expression, so an address that cannot be a result gets a ready-made 404 before any work is done. The preview, the tall picture and the page are drawn from the same result, and picture addresses carry the day of the data, so new results get a new picture.",
    },
    {
      name: "Feeds for the big four",
      detail:
        "NFL, NBA and MLB standings come from ESPN's public standings feed. Hockey comes from the NHL's own stats API, because ESPN's hockey history has seasons with playoff games mixed in. NBA and NHL seasons are stored by the year they started.",
    },
    {
      name: "Reference standings over the feed",
      detail:
        "ESPN's history leaves clubs out of older seasons, among them most Baltimore Colts seasons and the 1974 Steelers, and has a few wrong records. So the older NFL and NBA seasons have reference standings compiled from Wikipedia. Where the reference covers a season it is the record, and the build prints every place the feed disagrees with it.",
    },
    {
      name: "Five leagues from reference files",
      detail:
        "MLS, the WNBA, NWSL, the PWHL and the CFL each have one file holding teams, standings, champions and lineage. A live feed only adds seasons newer than the file, and those count as in progress until the file records how they ended. The CFL has no public feed, so it moves only when its file does.",
    },
    {
      name: "Lineage as data",
      detail:
        "One file lists what each franchise was called and where it played, by first season. The build refuses an era that names an unknown city, or a history that does not end in the club's current name. The engine reads it to name each season and to credit it to the right city.",
    },
    {
      name: "City spells",
      detail:
        "For the Cities view the engine splits each franchise's seasons by where they were played and scores each stay with the same formula as a whole franchise. A city's number is the average of its stays weighted by their length, so a two-year stopover does not count like a sixty-year one. A short stay can score outside the range set by whole franchises, so it is clamped to the scale.",
    },
    {
      name: "A refresh that cannot break the site",
      detail:
        "Each league is judged alone. One that loses a season, a club or games, changes a past champion or has the wrong number of clubs keeps its last good copy while the others ship, and the run is marked as failed so somebody looks. Requests time out after 25 seconds, retry with a growing wait, and give up on a feed that stays silent.",
    },
    {
      name: "Finished means finished",
      detail:
        "If a feed later rewrites a season that was already over, the records it had when it ended are kept, and the change is reported.",
    },
    {
      name: "Checks before anything is written",
      detail:
        "A season's wins must equal its losses, within one game for recent years and a small allowance for early records. No club may have more games than the schedule plus eight, and none may appear twice in a season.",
    },
    {
      name: "Noticing a quiet league",
      detail:
        "After each refresh a script looks for leagues whose games have stopped adding up, and asks the scoreboard whether any were played, so an All-Star break raises nothing. Each problem gets one GitHub issue per league, which is edited while it changes and closes by itself when it is gone.",
    },
    {
      name: "Champions",
      detail:
        "Champions and losing finalists come from a reference file compiled from Wikipedia. A season newer than that file is read off the scoreboard, once the deciding game is complete, and is remembered. The AFL's title games ride along as a second championship in their seasons, and the years with no champion, such as 1904 and 1994 in baseball, count for nobody.",
    },
    {
      name: "Runs every morning",
      detail:
        "A GitHub Action is scheduled for 10:17 UTC. It fetches the standings, runs the tests and a production build, and commits the data file only when it changed and both pass. The commit redeploys the site.",
    },
    {
      name: "History pinned by tests",
      detail:
        "A test lists the first season of all 125 franchises of the big four, the Coyotes included, and fails if any club starts in the wrong year, misses a season it should have played, or has a gap that is not one of the known ones. It also checks title counts against the record books, 27 for the Yankees and 18 for the Celtics among them.",
    },
    {
      name: "Tested against the spreadsheet",
      detail:
        "Another test freezes the data where the original spreadsheet stopped, counts only the four leagues it covered, and compares every club with it. Titles must match everywhere, allowing for one World Series played after the sheet was pulled. Outside hockey, wins, losses, season counts and the great and awful counts must match exactly, and both scores within 0.01. Hockey win rates are held to within .012, since its source changed. CI also runs lint, a type check and a production build on every pull request.",
    },
    {
      name: "A map with no map library",
      detail:
        "A build script projects Natural Earth's 1:50m shapes with a conic equal-area projection fitted to every city in the data, and saves the land, lakes, borders and city positions as plain SVG paths. The browser only draws them.",
    },
    {
      name: "One colour scale",
      detail:
        "A season's fill is mixed in OKLab from white toward green or red by its distance from the league, reaching full colour at 2.2 standard deviations. Team and city scores use the same function, centred on where an average team lands, and it reads its colours from the theme.",
    },
    {
      name: "Native controls",
      detail:
        "The setup, the team picker and the scoring panel are native dialog elements, and the ruler and the sliders are native range inputs restyled, so focus, Escape and the keyboard work the way the browser already does them. The two-handle ruler is two range inputs stacked, with only the handles taking the pointer so both stay reachable.",
    },
  ],
};
