/*
  The figures on the GLUE Index screens, copied from the site's public JSON as
  it stood on 2026-12-25 (version 1.1 of the formula):
    - the night of 2026-12-23, from /data/latest.json, with the sentence the site wrote for it
    - the 2025-26 season, from /data/season-2025-26.json
    - the 2026-27 value view and the comparison, from /data/season-2026-27.json (contracts of 2026-12-24)
    - Toumani Camara's page, from /player/1641739
  `v` is the raw count per component and `c` the weighted z-score it produced,
  both in the order of COMPONENTS in glue.tsx, exactly as the site publishes
  them. `espn` is the player's id on ESPN's headshot CDN.
*/

export type Line = {
  rank: number;
  espn: number;
  name: string;
  team: string;
  opp?: string;
  home?: boolean;
  pts?: number;
  reb?: number;
  ast?: number;
  min: number;
  gp: number;
  glue: number;
  v: number[];
  c: number[];
};

export const NIGHT = {
  title: "Wednesday, December 23",
  year: "2026",
  short: "Wed, Dec 23",
  players: 239,
  /* What the page prints under the board. */
  baseline: "Scored against 7,321 player-games, Oct 20 to Dec 23, 2026",
  verdict:
    "Derrick White was the glue guy of the night by a clear 3.51, with 4 steals and 6 offensive rebounds. +10.01 is rare: only 21 of 27,421 player-games since October 2025 got that high. That makes 3 nightly wins this season, level with the most.",
  /* Away side first, as the scores strip prints them. */
  games: [
    { away: "DET", awayPts: 102, home: "ATL", homePts: 129 },
    { away: "CHA", awayPts: 129, home: "ORL", homePts: 114 },
    { away: "CLE", awayPts: 125, home: "WAS", homePts: 112 },
    { away: "POR", awayPts: 104, home: "BOS", homePts: 107 },
    { away: "SAS", awayPts: 94, home: "BKN", homePts: 90 },
    { away: "CHI", awayPts: 143, home: "MIA", homePts: 110 },
    { away: "UTA", awayPts: 127, home: "NYK", homePts: 114 },
    { away: "HOU", awayPts: 124, home: "PHI", homePts: 97 },
    { away: "TOR", awayPts: 104, home: "MEM", homePts: 141 },
    { away: "MIN", awayPts: 104, home: "MIL", homePts: 96 },
    { away: "OKC", awayPts: 108, home: "NOP", homePts: 98 },
    { away: "IND", awayPts: 111, home: "PHX", homePts: 82 },
    { away: "DEN", awayPts: 132, home: "LAL", homePts: 110 },
    { away: "DAL", awayPts: 117, home: "SAC", homePts: 111 },
    { away: "GSW", awayPts: 109, home: "LAC", homePts: 114 },
  ],
};

/* Ranks 1 to 10 of 239, then the last three. */
export const NIGHT_LINES: Line[] = [
  { rank: 1, espn: 3078576, name: "Derrick White", team: "BOS", opp: "POR", home: true, pts: 15, reb: 9, ast: 6, min: 37.6, gp: 1, glue: 10.01,
    v: [4, 1, 1, 6, 1, 6, 1, 1, 20, 1, 0, 0, 0, 0],
    c: [2.956, 1.115, 1.466, 2.563, -0.246, 0.603, 0.746, -0.075, -0.057, 0.214, 0.221, 0.183, 0.198, 0.121] },
  { rank: 2, espn: 4065663, name: "Josh Okogie", team: "UTA", opp: "NYK", home: false, pts: 3, reb: 3, ast: 1, min: 16.9, gp: 1, glue: 6.5,
    v: [3, 0, 1, 0, 1, 0, 1, 0, 4.76, 1, 0, 0, 0, 0],
    c: [1.997, -0.495, 1.466, -0.69, -0.246, -0.34, 0.746, 0.933, 2.193, 0.214, 0.221, 0.183, 0.198, 0.121] },
  { rank: 3, espn: 4431785, name: "Scotty Pippen Jr.", team: "MEM", opp: "TOR", home: true, pts: 20, reb: 3, ast: 4, min: 22.3, gp: 1, glue: 6.27,
    v: [4, 0, 1, 1, 2, 2, 1, 0, 24.49, 0, 0, 1, 0, 0],
    c: [2.956, -0.495, 1.466, -0.148, 0.204, -0.026, 0.746, 0.933, -0.72, 0.934, 0.221, -0.125, 0.198, 0.121] },
  { rank: 4, espn: 4395712, name: "Andrew Nembhard", team: "IND", opp: "PHX", home: false, pts: 4, reb: 5, ast: 9, min: 27, gp: 1, glue: 5.66,
    v: [2, 0, 1, 2, 0, 0, 1, 0, 13.11, 0, 0, 0, 0, 0],
    c: [1.038, -0.495, 1.466, 0.395, -0.697, -0.34, 0.746, 0.933, 0.96, 0.934, 0.221, 0.183, 0.198, 0.121] },
  { rank: 5, espn: 4869780, name: "Derik Queen", team: "NOP", opp: "OKC", home: true, pts: 7, reb: 6, ast: 3, min: 24.6, gp: 1, glue: 5.27,
    v: [3, 2, 0, 0, 1, 0, 0, 0, 16.33, 0, 0, 0, 0, 1],
    c: [1.997, 2.725, -0.389, -0.69, -0.246, -0.34, -0.156, 0.933, 0.485, 0.934, 0.221, 0.183, 0.198, -0.586] },
  { rank: 6, espn: 5104155, name: "Bilal Coulibaly", team: "WAS", opp: "CLE", home: true, pts: 15, reb: 6, ast: 2, min: 25.2, gp: 1, glue: 4.88,
    v: [1, 1, 0, 2, 3, 0, 1, 0, 14.55, 1, 0, 0, 0, 0],
    c: [0.078, 1.115, -0.389, 0.395, 0.655, -0.34, 0.746, 0.933, 0.747, 0.214, 0.221, 0.183, 0.198, 0.121] },
  { rank: 7, espn: 4997536, name: "Gui Santos", team: "GSW", opp: "LAC", home: false, pts: 2, reb: 1, ast: 2, min: 22.5, gp: 1, glue: 4.28,
    v: [1, 2, 0, 1, 0, 0, 0, 0, 5.77, 1, 0, 0, 0, 1],
    c: [0.078, 2.725, -0.389, -0.148, -0.697, -0.34, -0.156, 0.933, 2.044, 0.214, 0.221, 0.183, 0.198, -0.586] },
  { rank: 8, espn: 2991139, name: "Kris Dunn", team: "DEN", opp: "LAL", home: false, pts: 11, reb: 2, ast: 5, min: 19.9, gp: 1, glue: 4.11,
    v: [5, 0, 0, 0, 3, 0, 0, 1, 14.58, 1, 0, 0, 0, 0],
    c: [3.915, -0.495, -0.389, -0.69, 0.655, -0.34, -0.156, -0.075, 0.743, 0.214, 0.221, 0.183, 0.198, 0.121] },
  { rank: 9, espn: 4576087, name: "Peyton Watson", team: "CLE", opp: "WAS", home: false, pts: 13, reb: 5, ast: 2, min: 25, gp: 1, glue: 4.1,
    v: [2, 1, 0, 3, 1, 2, 0, 0, 17.24, 1, 0, 0, 1, 0],
    c: [1.038, 1.115, -0.389, 0.937, -0.246, -0.026, -0.156, 0.933, 0.35, 0.214, 0.221, 0.183, -0.198, 0.121] },
  { rank: 10, espn: 5060631, name: "Adou Thiero", team: "LAL", opp: "DEN", home: true, pts: 3, reb: 6, ast: 1, min: 15.6, gp: 1, glue: 4.1,
    v: [1, 0, 1, 3, 0, 1, 1, 0, 15, 1, 0, 1, 0, 0],
    c: [0.078, -0.495, 1.466, 0.937, -0.697, -0.183, 0.746, 0.933, 0.681, 0.214, 0.221, -0.125, 0.198, 0.121] },
  { rank: 237, espn: 3907497, name: "Dejounte Murray", team: "PHX", opp: "IND", home: true, pts: 3, reb: 2, ast: 3, min: 17.3, gp: 1, glue: -6.74,
    v: [0, 0, 0, 0, 1, 0, 0, 4, 28.95, 1, 0, 0, 0, 0],
    c: [-0.881, -0.495, -0.389, -0.69, -0.246, -0.34, -0.156, -3.099, -1.379, 0.214, 0.221, 0.183, 0.198, 0.121] },
  { rank: 238, espn: 4277961, name: "Jaren Jackson Jr.", team: "UTA", opp: "NYK", home: false, pts: 8, reb: 5, ast: 1, min: 19.3, gp: 1, glue: -6.97,
    v: [0, 0, 0, 1, 0, 4, 0, 2, 26.67, 2, 2, 0, 1, 0],
    c: [-0.881, -0.495, -0.389, -0.148, -0.697, 0.289, -0.156, -1.083, -1.042, -0.506, -1.97, 0.183, -0.198, 0.121] },
  { rank: 239, espn: 4395625, name: "RJ Barrett", team: "TOR", opp: "MEM", home: false, pts: 19, reb: 3, ast: 3, min: 28.8, gp: 1, glue: -7.13,
    v: [0, 0, 0, 0, 2, 1, 0, 3, 30.3, 1, 0, 0, 1, 2],
    c: [-0.881, -0.495, -0.389, -0.69, 0.204, -0.183, -0.156, -2.091, -1.578, 0.214, 0.221, 0.183, -0.198, -1.293] },
];

export const SEASON = { season: "2025-26", players: 279, minMinutes: 1000 };

/* Ranks 1 to 14 of 279. */
export const SEASON_LINES: Line[] = [
  { rank: 1, espn: 4431736, name: "Toumani Camara", team: "POR", min: 2731.2, gp: 82, glue: 8.6,
    v: [93, 22, 105, 129, 219, 97, 19, 100, 16.27, 134, 8, 40, 44, 15],
    c: [1.344, 0.126, 7.123, 0.737, 1.404, -0.158, 0.413, -1.187, 0.718, -1.59, 0.14, -0.035, -0.198, -0.24] },
  { rank: 2, espn: 3078576, name: "Derrick White", team: "BOS", min: 2625, gp: 77, glue: 6.59,
    v: [88, 58, 36, 86, 209, 184, 9, 90, 21.97, 79, 3, 20, 28, 5],
    c: [1.142, 2.232, 1.933, 0.116, 1.289, 0.177, -0.023, -0.883, -0.419, 0.103, 0.461, 0.19, 0.074, 0.201] },
  { rank: 3, espn: 3147657, name: "Mikal Bridges", team: "NYK", min: 2691.9, gp: 82, glue: 5.49,
    v: [107, 38, 21, 79, 156, 81, 6, 51, 17.44, 92, 2, 17, 17, 12],
    c: [1.909, 1.062, 0.805, 0.015, 0.679, -0.22, -0.154, 0.303, 0.485, -0.297, 0.525, 0.224, 0.261, -0.108] },
  { rank: 4, espn: 5105565, name: "Donovan Clingan", team: "POR", min: 2093.6, gp: 77, glue: 5.23,
    v: [44, 78, 5, 347, 84, 138, 37, 47, 16.64, 137, 13, 65, 41, 28],
    c: [-0.635, 3.402, -0.398, 3.886, -0.15, 0, 1.198, 0.424, 0.644, -1.683, -0.181, -0.317, -0.147, -0.813] },
  { rank: 5, espn: 4278039, name: "Nickeil Alexander-Walker", team: "ATL", min: 2603.2, gp: 78, glue: 5.15,
    v: [102, 25, 64, 52, 251, 277, 14, 103, 23.42, 116, 5, 30, 53, 11],
    c: [1.707, 0.301, 4.039, -0.375, 1.772, 0.535, 0.195, -1.278, -0.709, -1.036, 0.332, 0.078, -0.351, -0.064] },
  { rank: 6, espn: 4278585, name: "Collin Gillespie", team: "PHX", min: 2281.8, gp: 80, glue: 5.05,
    v: [99, 9, 35, 89, 232, 76, 8, 81, 18.61, 76, 5, 11, 25, 4],
    c: [1.586, -0.635, 1.858, 0.159, 1.554, -0.239, -0.067, -0.609, 0.251, 0.196, 0.332, 0.292, 0.125, 0.245] },
  { rank: 7, espn: 4351852, name: "Mitchell Robinson", team: "NYK", min: 1174.5, gp: 60, glue: 4.94,
    v: [56, 43, 2, 252, 0, 42, 16, 19, 10.46, 91, 11, 61, 10, 7],
    c: [-0.151, 1.354, -0.624, 2.513, -1.117, -0.37, 0.282, 1.276, 1.877, -0.266, -0.052, -0.272, 0.381, 0.113] },
  { rank: 8, espn: 4433249, name: "Moussa Diabaté", team: "CHA", min: 1899, gp: 73, glue: 4.92,
    v: [56, 40, 4, 273, 1, 116, 61, 29, 11.46, 89, 12, 60, 38, 43],
    c: [-0.151, 1.179, -0.473, 2.817, -1.105, -0.085, 2.244, 0.972, 1.678, -0.205, -0.117, -0.26, -0.096, -1.474] },
  { rank: 9, espn: 4702177, name: "Keon Ellis", team: "CLE", min: 1478.6, gp: 72, glue: 4.91,
    v: [83, 26, 26, 38, 91, 51, 8, 26, 13.16, 91, 2, 19, 3, 7],
    c: [0.94, 0.36, 1.181, -0.578, -0.069, -0.336, -0.067, 1.063, 1.339, -0.266, 0.525, 0.201, 0.5, 0.113] },
  { rank: 10, espn: 4684742, name: "Ausar Thompson", team: "DET", min: 1895.6, gp: 73, glue: 4.73,
    v: [145, 42, 15, 150, 6, 109, 16, 64, 17.14, 94, 7, 82, 42, 13],
    c: [3.443, 1.296, 0.354, 1.04, -1.048, -0.112, 0.282, -0.092, 0.544, -0.359, 0.204, -0.508, -0.164, -0.152] },
  { rank: 11, espn: 3134932, name: "John Konchar", team: "UTA", min: 1114.7, gp: 56, glue: 4.64,
    v: [84, 24, 3, 74, 28, 32, 6, 27, 9.15, 58, 1, 12, 7, 6],
    c: [0.98, 0.243, -0.549, -0.058, -0.795, -0.409, -0.154, 1.032, 2.139, 0.75, 0.589, 0.28, 0.432, 0.157] },
  { rank: 12, espn: 4278402, name: "Jordan Goodwin", team: "PHX", min: 1571.8, gp: 70, glue: 4.59,
    v: [106, 7, 18, 138, 112, 39, 11, 39, 17.08, 74, 6, 17, 30, 6],
    c: [1.868, -0.752, 0.58, 0.867, 0.172, -0.382, 0.064, 0.668, 0.556, 0.257, 0.268, 0.224, 0.04, 0.157] },
  { rank: 13, espn: 5104157, name: "Victor Wembanyama", team: "SAS", min: 1865.6, gp: 64, glue: 4.44,
    v: [66, 123, 12, 130, 122, 372, 40, 88, 32.37, 86, 28, 78, 33, 14],
    c: [0.253, 6.034, 0.128, 0.751, 0.287, 0.901, 1.328, -0.822, -2.494, -0.112, -1.142, -0.463, -0.011, -0.196] },
  { rank: 14, espn: 3064560, name: "Luke Kornet", team: "SAS", min: 1430.1, gp: 68, glue: 4.4,
    v: [32, 38, 9, 182, 0, 94, 30, 16, 10.32, 99, 7, 20, 19, 8],
    c: [-1.12, 1.062, -0.097, 1.502, -1.117, -0.17, 0.893, 1.367, 1.905, -0.513, 0.204, 0.19, 0.227, 0.069] },
];

/* The table scales its strips to the widest row on the whole board, over all 279 rows. */
export const SEASON_TABLE_SCALE = 12.005;

export type ValueLine = { rank: number; overall: number; espn: number; name: string; team: string; min: number; glue: number; up: number; down: number; salary: number; aav: number };

/*
  Players with a positive score and a listed contract, by GLUE per $1M of this
  season's salary. `overall` is the rank on the full board, `up` and `down`
  the sums of what helped and what hurt, and `scale` the widest of the 124 rows.
*/
export const VALUE = { season: "2026-27", players: 124, unlisted: 4, asOf: "Dec 24, 2026", scale: 14.870 };

export const VALUE_LINES: ValueLine[] = [
  { rank: 1, overall: 3, espn: 3907498, name: "Matisse Thybulle", team: "LAL", min: 675.4, glue: 7.2, up: 8.629, down: -1.427, salary: 2449421, aav: 2449421 },
  { rank: 2, overall: 4, espn: 4593841, name: "Baylor Scheierman", team: "BOS", min: 578.1, glue: 5.95, up: 7.476, down: -1.526, salary: 2744040, aav: 3848517 },
  { rank: 3, overall: 8, espn: 5112087, name: "Jaylen Wells", team: "MEM", min: 805.4, glue: 4.65, up: 6.000, down: -1.353, salary: 2296271, aav: 2391633 },
  { rank: 4, overall: 9, espn: 4433249, name: "Moussa Diabaté", team: "CHA", min: 740.9, glue: 4.64, up: 8.302, down: -3.664, salary: 2461462, aav: 2461462 },
  { rank: 5, overall: 19, espn: 4576060, name: "Ryan Kalkbrenner", team: "CHA", min: 516.3, glue: 3.75, up: 7.342, down: -3.593, salary: 2411090, aav: 2557563 },
  { rank: 6, overall: 17, espn: 5081727, name: "Sidy Cissoko", team: "POR", min: 760.4, glue: 3.87, up: 5.722, down: -1.851, salary: 2497812, aav: 2497812 },
  { rank: 7, overall: 18, espn: 4888725, name: "Ryan Dunn", team: "PHX", min: 492.2, glue: 3.79, up: 5.783, down: -1.992, salary: 2784240, aav: 3904897 },
  { rank: 8, overall: 31, espn: 3136196, name: "Trey Lyles", team: "MIN", min: 641.6, glue: 2.83, up: 4.294, down: -1.461, salary: 2449421, aav: 2449421 },
  { rank: 9, overall: 45, espn: 4683689, name: "Jordan Walsh", team: "BOS", min: 432.3, glue: 2.43, up: 5.053, down: -2.622, salary: 2406205, aav: 4351551 },
  { rank: 10, overall: 14, espn: 5279133, name: "Joan Beringer", team: "MIN", min: 436.5, glue: 3.99, up: 6.779, down: -2.783, salary: 4411200, aav: 5376854 },
  { rank: 11, overall: 24, espn: 4684272, name: "Ja'Kobe Walter", team: "TOR", min: 929.7, glue: 3.27, up: 4.963, down: -1.698, salary: 3811800, aav: 4840986 },
  { rank: 12, overall: 43, espn: 5175647, name: "Hugo González", team: "BOS", min: 431, glue: 2.48, up: 4.801, down: -2.319, salary: 2923560, aav: 3838088 },
  { rank: 13, overall: 84, espn: 4698719, name: "Trevon Brazile", team: "DEN", min: 450.2, glue: 1.08, up: 4.186, down: -3.109, salary: 1357763, aav: 1357763 },
  { rank: 14, overall: 13, espn: 4709138, name: "Brandin Podziemski", team: "GSW", min: 930.3, glue: 4.13, up: 5.405, down: -1.277, salary: 5679459, aav: 19279910 },
];

/* The pair /compare opens on: the GLUE leader against the highest scorer among everyone else. */
export const COMPARE = { season: "2026-27", of: 262 };
export const COMPARE_LINES: [Line, Line] = [
  { rank: 251, espn: 3945274, name: "Luka Dončić", team: "LAL", min: 897.9, gp: 25, glue: -4.07,
    v: [43, 9, 10, 12, 119, 203, 4, 88, 40.54, 37, 9, 35, 12, 3],
    c: [1.787, 0.127, 0.756, -0.702, 2.258, 1.338, -0.038, -4.635, -3.978, -0.263, -0.429, -0.444, 0.037, 0.116] },
  { rank: 1, espn: 5104157, name: "Victor Wembanyama", team: "SAS", min: 930.4, gp: 29, glue: 8.06,
    v: [40, 66, 12, 78, 61, 192, 19, 38, 37.83, 36, 13, 50, 18, 8],
    c: [1.508, 7.606, 1.086, 1.518, 0.601, 1.237, 1.314, -1.001, -3.459, -0.189, -0.893, -0.785, -0.177, -0.303] },
];

export const PLAYER = {
  espn: 4431736,
  name: ["Toumani", "Camara"],
  team: "Portland Trail Blazers",
  glue: 5.45,
  verdict: "5th of 262 this season. Offensive fouls drawn and threes help most; bad fouls hurt most.",
  rank: 5,
  of: 262,
  /* How many of the 262 are above zero: where the page marks the average. */
  above: 127,
  career: "Career +23.49, 39th of 1,146",
  seasons: [
    { season: "2023-24", glue: 3.74, inProgress: false },
    { season: "2024-25", glue: 11.15, inProgress: false },
    { season: "2025-26", glue: 8.6, inProgress: false },
    { season: "2026-27", glue: 5.45, inProgress: true },
  ],
  /* Night scores, oldest first: Dec 1 to Dec 23, 2026. */
  last10: [1.17, 3.62, -0.41, 8.3, 3.37, -1.11, -1.11, 2.42, 6.24, 3.04],
  last10Avg: 2.55,
};
