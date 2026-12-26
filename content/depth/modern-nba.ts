import type { ProjectDepth } from "../types";

/*
  The Modern NBA, written from lucasreydman/themodernnba: src/*, web/*, brand/*
  and test/*. It covers what a reader gets and how a post is checked. Accounts,
  costs and how the account is run are left out.
*/
export const depth: ProjectDepth = {
  features: [
    {
      title: "The feed",
      summary: "The last few days of the league, newest first.",
      items: [
        { name: "One big story on top", detail: "The newest story with a photo opens the feed as a poster: the player on orange, two or three huge words, then the headline." },
        { name: "Credit on every line", detail: "Each item ends with the reporter or outlet that broke it, and an X handle links to their account. Sites that only repeat other people's reporting are never named as a source." },
        { name: "You're caught up", detail: "The feed remembers where your last visit ended and draws a line there. Half an hour away counts as a new visit." },
        { name: "Your teams, if you want them", detail: "Pick teams and a switch appears between all of the league and only yours. The choice stays on your phone, with no account." },
        { name: "News that knows when it is over", detail: "A line about tonight's game disappears once that game is done, so nobody reads that a player might play in a game that has finished." },
      ],
    },
    {
      title: "Stories",
      items: [
        { name: "A cover for every story", detail: "Each one leads with a black and white player on an orange panel. Without a photo it leads with one big number and a label that explains it." },
        { name: "Key numbers", detail: "The figures that matter sit beside the text. When none fit the story, the block is left out." },
        { name: "Sources listed", detail: "The page names who reported it at the top and lists every source at the bottom, with links." },
        { name: "Its own share picture", detail: "A link to any story shows an image drawn from its own cover when it is posted or texted." },
      ],
    },
    {
      title: "On a phone",
      items: [
        { name: "Installs from the browser", detail: "The site can be added to a home screen and opens like an app, with its own tab bar. The install page shows the steps for the browser you are using." },
        { name: "A code for your phone", detail: "On a computer, the site shows a code to scan that opens the install page on your phone." },
        { name: "Your teams drawn as the logo", detail: "The team picker redraws the brand's basketball out of the names you choose, up to six." },
      ],
    },
    {
      title: "The brand",
      items: [
        { name: "A ball made of its own name", detail: "The letters of the name are the panels of a basketball, and the gaps between them are its seams, all one width." },
        { name: "Three colours", detail: "Orange, black and white, flat shapes and one typeface at two widths. The curves on the site are the seams of a ball." },
        { name: "Cards for player news", detail: "News about one player goes out with a card drawn on the spot: his name, a tag such as REPORT or OFFICIAL, and one line. Without a photo of him in his current jersey it goes out as text." },
      ],
    },
  ],
  engineering: [
    { name: "A fast lane for breaking news", detail: "Breaking news does not wait for a slot or for a run that is busy with a longer story. It is compared with its source once more, and if something does not match it is held for me to look at." },
    { name: "Numbers read as words", detail: "The checker turns spelled numbers and ordinals into digits before comparing, and knows the units a number can count, from points to millions." },
    { name: "Names checked against rosters", detail: "Current rosters are read in rotation, one team at a time. A post that names a player or team the source does not mention is dropped, except that the roster may fill in a full name or a team." },
    { name: "Updates that quote the first report", detail: "When a story moves on, the new post quotes the earlier one from the last two days, so a reader sees the thread of it." },
    { name: "Failures that do not spread", detail: "Each source is read on its own, so one that is down never stops the others. If the feed fails, the site builds a shorter one from its stories." },
    { name: "It says when something breaks", detail: "A source failing in a row, a run that never finished or a silent job sends me one message with the fix, and one more when it recovers." },
    { name: "New stories without a deploy", detail: "The site reads stories from the news desk and checks for new ones every minute, so publishing one never rebuilds the site." },
    { name: "Built to be found", detail: "Every story is in the sitemap, the last two days are in a news sitemap, and there is an RSS feed." },
    { name: "Tests", detail: "Vitest suites cover the checks, the posting queue, the rosters, the health alerts and the feed's order." },
  ],
};
