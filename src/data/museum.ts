/**
 * Museum layout and wall text. Every number here comes from what I saw and
 * heard in China. Nothing is made up.
 */
import type { Accent } from '../ui/modals';

export type WingId = 'entrance' | 'skill' | 'time' | 'speed' | 'backstage' | 'exit';

export interface Wing {
  id: WingId;
  x0: number;
  x1: number;
  accent: Accent;
  color: number;
  /** Small label above the lesson, e.g. 'LESSON 1'. */
  tag: string;
  /** The lesson title, painted huge on the wall. */
  word: string;
  /** One sentence, readable while walking past. */
  headline: string;
  /** Real place this wing recreates. */
  venue?: { name: string; zh: string; city: string };
  /** Phone game it pairs with. */
  pair?: string;
}

export const HALL_W = 4400;

export const WINGS: Wing[] = [
  {
    id: 'entrance', x0: 0, x1: 760, accent: 'gold', color: 0xffd078,
    tag: 'WELCOME', word: '', headline: '',
  },
  {
    id: 'skill', x0: 760, x1: 1640, accent: 'gold', color: 0xffb347,
    tag: 'LESSON 1', word: 'MAKE PROGRESS SOCIAL',
    headline: 'Players spread a game when progress is easy to compare and discuss.',
    venue: { name: 'Street Jiliehuo', zh: '街机烈火', city: 'Shanghai' },
    pair: 'Honor of Kings',
  },
  {
    id: 'time', x0: 1640, x1: 2520, accent: 'violet', color: 0xa47bff,
    tag: 'LESSON 2', word: 'MAKE PLAYERS CARE FIRST',
    headline: 'Story creates demand before the character reaches the shop.',
    venue: { name: 'Castle in the Sky', zh: '天空之城', city: 'Nanjing' },
    pair: 'RPGs',
  },
  {
    id: 'speed', x0: 2520, x1: 3400, accent: 'pink', color: 0xff4fd8,
    tag: 'LESSON 3', word: 'GIVE EVERY PLAYER A ROLE',
    headline: 'One ¥648 purchase gives a gift to 200 people.',
    venue: { name: 'Fengyun Zaiqi', zh: '风云再起', city: 'Shanghai' },
    pair: 'strategy games',
  },
  {
    id: 'backstage', x0: 3400, x1: 3960, accent: 'teal', color: 0x2de2b0,
    tag: 'BACKSTAGE', word: 'TEST, LEARN, REPEAT',
    headline: 'WeChat Mini Games let small teams test ideas without an app download.',
  },
  {
    id: 'exit', x0: 3960, x1: HALL_W, accent: 'gold', color: 0xffd078,
    tag: 'EXIT', word: '', headline: '',
  },
];

export function wingAt(x: number): Wing {
  return WINGS.find(w => x >= w.x0 && x < w.x1) ?? WINGS[WINGS.length - 1];
}

/** Which wing each person stands in, and where. */
export const NPC_PLACES: Record<string, { wing: WingId; x: number; y: number }> = {
  'alex':        { wing: 'skill', x: 1385, y: 418 },
  'dev-zhang':   { wing: 'time', x: 1700, y: 405 },
  'yuki':        { wing: 'time', x: 2420, y: 405 },
  'zhang-ming':  { wing: 'time', x: 1985, y: 392 },
  'chen-wei':    { wing: 'skill', x: 1100, y: 400 },
  'xiao-mei':    { wing: 'speed', x: 2870, y: 410 },
  'mr-zhou':     { wing: 'speed', x: 3300, y: 398 },
  'manager-liu': { wing: 'speed', x: 2605, y: 402 },
};

export const ENTRANCE = {
  title: 'THREE LESSONS\nFROM CHINA',
  kicker: 'LESSONS FOR GAME DEVELOPERS',
  thesis: 'The Chinese strategy I saw is simple. Give people a game they want to play together and keep returning to. The money follows the players.',
  teaser: [
    { word: 'LESSON 1', color: 0xffb347, line: 'make progress social' },
    { word: 'LESSON 2', color: 0xa47bff, line: 'make players care first' },
    { word: 'LESSON 3', color: 0xff4fd8, line: 'give every player a role' },
  ],
  how: 'Walk to the right. Press E on anything that glows. Play the games, talk to the people, and pick up your receipt at the end.',
};

/* ------------------------------------------------------------------ */
/* Exhibit pop-up content (HTML)                                       */
/* ------------------------------------------------------------------ */

const venueCard = (kicker: string, title: string, desc: string, stats: [string, string, boolean?][]) => `
  <div class="venue-card">
    <div class="venue-kicker">${kicker}</div>
    <div class="venue-title">${title}</div>
    <p class="venue-desc">${desc}</p>
  </div>
  <div class="stat-row">
    ${stats.map(([l, v, gold]) => `<div class="stat-item"><div class="stat-label">${l}</div><div class="stat-value ${gold ? 'gold' : ''}">${v}</div></div>`).join('')}
  </div>`;

export const VENUES = {
  skill: venueCard('LESSON 1 · MAKE PROGRESS SOCIAL', 'Street Jiliehuo (街机烈火)',
    'A fighting game arcade. The winner stays on the machine, so everyone can see who is good and who they need to beat. A coin on the glass puts you next in line. Skill is public. That brings players in without ads. Average spend is about ¥54 because a good player can make one token last 20 minutes.', [
      ['AVERAGE SPEND', '≈ ¥54', true], ['MACHINES', 'Old cabinets, Sanwa buttons'],
      ['HOW YOU PAY', 'Tokens only'], ['ONE TOKEN LASTS', '20 minutes if you keep winning'],
    ]),
  time: venueCard('LESSON 2 · MAKE PLAYERS CARE FIRST', 'Castle in the Sky (天空之城)',
    'A family arcade in a mall. ¥20 of marbles lasts about 45 minutes. The child keeps the marbles and tickets, so the next visit starts with something he already values. Phone RPGs go further. The same account keeps years of characters, story, and gear.', [
      ['AVERAGE SPEND', '≈ ¥67', true], ['MACHINES', 'Marble pushers, ride games'],
      ['HOW YOU PAY', 'Tokens and marbles'], ['¥20 OF MARBLES LASTS', '45 minutes'],
    ]),
  speed: venueCard('LESSON 3 · GIVE EVERY PLAYER A ROLE', 'Fengyun Zaiqi (风云再起)',
    "Claw machines and dance games under a metro station. Average spend is about ¥105, the highest of the three arcades. Anyone can understand the claw, and each payment takes one scan. An easy start builds the crowd. Strategy games then give that crowd jobs, teams, and reasons to depend on each other.", [
      ['AVERAGE SPEND', '≈ ¥105', true], ['MACHINES', 'Claw machines, dance games'],
      ['HOW YOU PAY', 'Scan a WeChat QR code'], ['¥6 GETS YOU', 'Two tries'],
    ]),
};

/** Lesson 1: how a game becomes the one friends choose. */
export const BUY_A_WIN = `
  <p>Honor of Kings and Street Jiliehuo use the same idea: make progress public.</p>
  <table class="compare">
    <thead><tr><th></th><th>Fighting arcade</th><th>Honor of Kings</th></tr></thead>
    <tbody>
      <tr><td>What people can see</td><td>The best player stays on the machine.</td><td>Every player has a rank.</td></tr>
      <tr><td>What people compare</td><td>Who can beat the current winner.</td><td>One number shows how good you are.</td></tr>
      <tr><td>How it spreads</td><td>Good players attract challengers.</td><td>A new friend asks your rank on WeChat.</td></tr>
    </tbody>
  </table>
  <p>People want a game their group recognises and a clear way to show progress.</p>
  <p class="exhibit-point">Make progress easy to see, compare, and talk about. Players then give other players a reason to join.</p>`;

/** Lesson 2: why players return and where investment goes. */
export const PRICE_OF_A_MINUTE = `
  <p>Players buy after they care. Investors therefore ask how the game will give them another reason to return next week.</p>
  <div class="bars">
    <div class="bar-row"><span class="bar-label">One character</span><span class="bar" style="--w:100%;--c:var(--violet)"></span><span class="bar-val">6 weeks of story and music</span></div>
    <div class="bar-row"><span class="bar-label">Monthly pass</span><span class="bar" style="--w:50%;--c:var(--gold)"></span><span class="bar-val">¥30</span></div>
  </div>
  <p>Genshin spends 6 weeks on the music and story for one character. By the time that character goes on sale, Yuki already wants it. The character stays in her collection. She also paid ¥8,000 for gear she can sell again.</p>
  <p>Investment goes into new characters, story, saved collections, and a steady flow of reasons to return.</p>
  <p class="exhibit-point">Before release, decide what will bring players back next month and what will be worth buying when they return.</p>`;

/** Backstage: how small teams test combinations before scaling them. */
export const ITERATE_LOOP = `
  <p>WeChat Mini Games open inside WeChat. There is no app store, download, or installation between the player and the game.</p>
  <p>The platform already supports friend lists, leaderboards, sharing, saved progress, payments, content updates, and performance data. A small game can move from approval to launch in about 2 weeks.</p>
  <p>That makes it practical to build many small games. Each one can mix the three lessons differently: public progress, characters people care about, and useful roles inside a group.</p>
  <p>Watch which games people share, return to, and spend in. Keep improving the combinations players choose. Expand the game only after the players show you what they want.</p>
  <p class="exhibit-point">Build small, test with real players, keep what works, and repeat.</p>`;

/** Backstage: a route into the Chinese market for a small team. */
export const LICENSE_WALL = `
  <p>To sell a game inside China's own stores, the maker needs a government license. It is called an ISBN. The wait is long, and a small team can run out of money first.</p>
  <div class="timeline">
    <div class="tl-row"><span class="tl-label">Money left for a team of 5</span><span class="tl-bar" style="--w:40%;--c:var(--teal)">12 months</span></div>
    <div class="tl-row"><span class="tl-label">Waiting for the license</span><span class="tl-bar" style="--w:60%;--c:var(--red)">up to 18 months</span></div>
  </div>
  <p>Developer Zhang sells on <strong>Steam</strong>. Steam does not ask for a Chinese license. More than 75 percent of his players are in China. The money comes in from outside China. His players were already on Steam. He put the game where they already buy games.</p>
  <p class="exhibit-point">Start on Steam and see whether Chinese players want the game. Then decide whether a local release is worth the time and cost.</p>`;

/** Backstage: the token tray. The quote is exactly what Manager Liu said. */
export const TOKEN_TRAY = `
  <p>“Fifty brass tokens used to hit a metal tray, and people turned to look. That sound brought people over to the machines.”</p>
  <p class="debrief-who">MANAGER LIU · LOOKS AFTER THE MACHINES</p>
  <p class="exhibit-point">The sound was free advertising. Paying by phone saved the arcade money and removed it. A payment method changes the room, not only the accounts.</p>`;

/** How each cabinet was built from what people told me. */
export const DESIGN_NOTES: Record<'battle' | 'realm' | 'frontier', string> = {
  battle: 'I made this from what Alex told me. Rank is easy to see and compare, so friends bring the game into conversation. The paid skin also makes attacks faster.',
  realm: 'I made this from what Yuki and Developer Zhang told me. The saved pages give you a reason to return. A returning player can care about the next character, pass, or item.',
  frontier: 'I made this from what Mr. Zhou told me. Free players scout and guard. One paying player can buy power for himself and a gift for 200 other people.',
};

/* ------------------------------------------------------------------ */
/* Exit                                                                */
/* ------------------------------------------------------------------ */

export const CONCLUSION = {
  title: 'The money follows the players',
  points: [
    { word: 'PLAY', color: 'var(--gold)', text: 'Visible progress starts conversation. Honor of Kings has rank, and a new friend asks for it. At Street Jiliehuo, the winner stays on display. People want a game their group knows and progress they can show. Make that progress visible and easy to compare.' },
    { word: 'INVEST', color: 'var(--violet)', text: "Players buy after they care. Genshin spends 6 weeks on one character's story and music, then keeps that character in the player's collection. Investment goes into characters, story, saved collections, and regular new content. Plan the next reason to return before release." },
    { word: 'EARN', color: 'var(--pink)', text: 'The group makes spending matter. Fighting arcade spend is about ¥54, claw arcade spend is about ¥105, and Mr. Zhou spends ¥15,000 to ¥30,000 a month on strategy. A ¥648 purchase rewards 200 people. Give every player a useful role and make large purchases help the group.' },
    { word: 'TEST', color: 'var(--teal)', text: "WeChat Mini Games open without a download and can launch in about 2 weeks. Build many small games that mix these ideas differently. Keep the combinations players share, return to, and pay for. Steam Global can test Chinese PC demand too: more than 75 percent of Developer Zhang's players are in China." },
  ],
};

/** Real spending from the people I met, used on the receipt. */
export const REAL_SPEND = [
  { who: 'Chen Wei, one night of fighting games', rmb: '¥50 to 60' },
  { who: 'Zhang Ming, one family visit', rmb: '¥67' },
  { who: 'Xiao Mei, trying to win one ¥15 toy', rmb: '¥100' },
  { who: 'Yuki, one item in a game (she calls it saving)', rmb: '¥8,000' },
  { who: 'Mr. Zhou, one month of a strategy game', rmb: '¥15,000 to 30,000' },
];
