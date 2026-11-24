/**
 * Museum layout and wall text. Every number here comes from the fieldwork
 * (see dialogues.ts and the original exhibit notes). Nothing is made up.
 */
import type { Accent } from '../ui/modals';

export type WingId = 'entrance' | 'skill' | 'time' | 'speed' | 'backstage' | 'exit';

export interface Wing {
  id: WingId;
  x0: number;
  x1: number;
  accent: Accent;
  color: number;
  /** Small label above the headline, e.g. 'WING A'. */
  tag: string;
  /** One word, painted huge on the wall. */
  word: string;
  /** One sentence finding, readable while walking past. */
  headline: string;
  /** Real place this wing recreates. */
  venue?: { name: string; zh: string; city: string };
  /** Mobile genre it pairs with. */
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
    tag: 'WING A', word: 'SKILL',
    headline: 'At the arcade, money buys you a turn. On the phone, it can also buy you an edge.',
    venue: { name: 'Street Jiliehuo', zh: '街机烈火', city: 'Shanghai' },
    pair: 'Honor of Kings',
  },
  {
    id: 'time', x0: 1640, x1: 2520, accent: 'violet', color: 0xa47bff,
    tag: 'WING B', word: 'TIME',
    headline: 'Parents pay for minutes. RPG players pay for a world that keeps their progress.',
    venue: { name: 'Castle in the Sky', zh: '天空之城', city: 'Nanjing' },
    pair: 'phone RPGs',
  },
  {
    id: 'speed', x0: 2520, x1: 3400, accent: 'pink', color: 0xff4fd8,
    tag: 'WING C', word: 'SPEED',
    headline: 'When paying is fast and easy, people spend more.',
    venue: { name: 'Fengyun Zaiqi', zh: '风云再起', city: 'Shanghai' },
    pair: 'strategy games',
  },
  {
    id: 'backstage', x0: 3400, x1: 3960, accent: 'teal', color: 0x2de2b0,
    tag: 'BACKSTAGE', word: 'RULES',
    headline: 'Arcade owners set the odds. Game makers wait for a license to sell.',
  },
  {
    id: 'exit', x0: 3960, x1: HALL_W, accent: 'gold', color: 0xffd078,
    tag: 'EXIT', word: '', headline: '',
  },
];

export function wingAt(x: number): Wing {
  return WINGS.find(w => x >= w.x0 && x < w.x1) ?? WINGS[WINGS.length - 1];
}

/** Which wing each interviewee stands in, and where. */
export const NPC_PLACES: Record<string, { wing: WingId; x: number; y: number }> = {
  'chen-wei':    { wing: 'skill', x: 1110, y: 388 },
  'alex':        { wing: 'skill', x: 1385, y: 418 },
  'zhang-ming':  { wing: 'time', x: 1985, y: 392 },
  'yuki':        { wing: 'time', x: 2420, y: 405 },
  'xiao-mei':    { wing: 'speed', x: 2870, y: 410 },
  'mr-zhou':     { wing: 'speed', x: 3300, y: 398 },
  'manager-liu': { wing: 'backstage', x: 3490, y: 400 },
  'dev-zhang':   { wing: 'backstage', x: 3905, y: 405 },
};

export const ENTRANCE = {
  title: 'THREE SPACES,\nONE ARCADE',
  kicker: 'MY RESEARCH ON GAMES IN CHINA',
  thesis: 'I visited three arcades in Shanghai and Nanjing. I talked to the people who play there, and to people who play on their phones. Each place sells something different.',
  teaser: [
    { word: 'SKILL', color: 0xffb347, line: 'a fair fight' },
    { word: 'TIME', color: 0xa47bff, line: 'minutes and years' },
    { word: 'SPEED', color: 0xff4fd8, line: 'no waiting' },
  ],
  how: 'Walk to the right. Press E at anything that glows. Play the games, talk to people, and get your receipt at the end.',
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
  skill: venueCard('WING A · FIGHTING GAME ARCADE · SHANGHAI', 'Street Jiliehuo (街机烈火)',
    'One of the last arcades in Shanghai for fighting games. Players wait in line and put a coin on the screen to play next. The winner keeps playing.', [
      ['AVERAGE SPEND', '≈ ¥54', true], ['MACHINES', 'Old screens, Sanwa buttons'],
      ['HOW YOU PAY', 'Tokens only'], ['ONE GAME LASTS', '5 to 25 minutes, if you are good'],
    ]),
  time: venueCard('WING B · FAMILY ARCADE IN A MALL · NANJING', 'Castle in the Sky (天空之城)',
    'A family arcade in a big mall in Aqua City. There are two kinds of money. Tokens are for short ride games. Marbles are for pusher machines, and they can keep a child busy for most of an hour.', [
      ['AVERAGE SPEND', '≈ ¥67', true], ['MACHINES', 'Marble pushers, ride games'],
      ['HOW YOU PAY', 'Tokens and marbles'], ['ONE GAME LASTS', 'A few minutes, or most of an hour'],
    ]),
  speed: venueCard('WING C · ARCADE IN A METRO STATION · SHANGHAI', 'Fengyun Zaiqi (风云再起)',
    'A busy arcade under People\'s Square metro station. It is full of claw machines and dance games. Every machine has a QR code on the glass.', [
      ['AVERAGE SPEND', '≈ ¥105', true], ['MACHINES', 'Claw machines, dance games'],
      ['HOW YOU PAY', 'Scan a WeChat QR code'], ['ONE GAME LASTS', '15 to 30 seconds'],
    ]),
};

/** Wing A data station: can you buy a win? */
export const BUY_A_WIN = `
  <table class="compare">
    <thead><tr><th></th><th>Fighting game<br><small>at Street Jiliehuo</small></th><th>Honor of Kings<br><small>on the phone</small></th></tr></thead>
    <tbody>
      <tr><td>What money gets you</td><td>A turn. “Nobody can pay to beat you.”</td><td>Skins. Some of the best ones make your moves come out faster.</td></tr>
      <tr><td>What skill gets you</td><td>More time. The winner keeps playing, so one token can last 20 minutes.</td><td>A higher rank. Friends ask about it as soon as you add them on WeChat.</td></tr>
      <tr><td>What keeps you there</td><td>The next player’s coin on the screen.</td><td>You win about half the time, so you keep playing to get your rank back, even at 2 AM.</td></tr>
    </tbody>
  </table>
  <p class="exhibit-point">Both games are about skill. On the phone, you can also pay for a small edge.</p>`;

/** Wing B data station: the price of a minute. */
export const PRICE_OF_A_MINUTE = `
  <p>The same money lasts a very different amount of time, depending on the machine.</p>
  <div class="bars">
    <div class="bar-row"><span class="bar-label">Marble pusher</span><span class="bar" style="--w:100%;--c:var(--violet)"></span><span class="bar-val">¥20 → 45 min</span></div>
    <div class="bar-row"><span class="bar-label">Claw machine</span><span class="bar" style="--w:7%;--c:var(--pink)"></span><span class="bar-val">¥100 → 15 min</span></div>
  </div>
  <p class="bar-note">One yuan lasts about 2 minutes 15 seconds on the marble pusher. At the claw machine it lasts about 9 seconds. That is about 15 times less.</p>
  <h4>Phone games work the same way</h4>
  <p><strong>Slow:</strong> RPGs sell a ¥30 monthly pass and give you small daily tasks. Players come back every day for years.</p>
  <p><strong>Fast:</strong> strategy games sell packs for ¥648. Top players spend ¥15,000 to 100,000 a month to make things go faster.</p>
  <p class="exhibit-point">Some games sell you more time. Other games sell you less waiting.</p>`;

/** Backstage: the license wall. */
export const LICENSE_WALL = `
  <p>To sell a game in China, a game maker needs a license from the government. The license is called an ISBN.</p>
  <div class="timeline">
    <div class="tl-row"><span class="tl-label">Money left for a team of 5</span><span class="tl-bar" style="--w:40%;--c:var(--teal)">12 months</span></div>
    <div class="tl-row"><span class="tl-label">Waiting for the license</span><span class="tl-bar" style="--w:60%;--c:var(--red)">up to 18 months</span></div>
  </div>
  <p>So many small Chinese teams sell on <strong>Steam</strong> instead. Steam does not need a Chinese license. Developer Zhang says more than 75 percent of his players are in China, but the money comes in from outside.</p>
  <p class="exhibit-point">For a small team, the wait for a license can be harder than the competition.</p>`;

/** Backstage: the token tray. */
export const TOKEN_TRAY = `
  <p>“When fifty brass tokens fall into a metal tray, everyone on the floor turns to look. That was the best advert we had.”</p>
  <p class="debrief-who">MANAGER LIU · LOOKS AFTER THE MACHINES</p>
  <p class="exhibit-point">Paying by QR code saved the arcade money. It also took away the sound that brought people over.</p>`;

/** How each game was made from the research. */
export const DESIGN_NOTES: Record<'battle' | 'realm' | 'frontier', string> = {
  battle: 'Made from what Chen Wei and Alex told me. You can buy a skin in this game, and it really does make you a little faster.',
  realm: 'Made from what Yuki told me. The game saves your story pages for next time.',
  frontier: 'Made from what Mr. Zhou and Xiao Mei told me. You can pay to skip every wait.',
};

/* ------------------------------------------------------------------ */
/* Exit                                                                */
/* ------------------------------------------------------------------ */

export const CONCLUSION = {
  title: 'What the three places sell',
  points: [
    { word: 'SKILL', color: 'var(--gold)', text: 'At a fighting game arcade, money buys you a turn. Your skill decides how long you stay. Honor of Kings feels like a skill game too. But some of its skins make you a little faster, and its rank system keeps you playing late.' },
    { word: 'TIME', color: 'var(--violet)', text: 'At a family arcade, ¥20 of marbles keeps a child busy for 45 minutes. RPGs sell time over years. They keep your story and your items, and some items can be sold again later.' },
    { word: 'SPEED', color: 'var(--pink)', text: 'Claw machines and strategy games sell you less waiting. You pay with one scan or one ¥648 pack, and it hardly feels like spending.' },
    { word: 'RULES', color: 'var(--teal)', text: 'Behind all of this, arcade owners set how often you can win. Small game makers can wait up to 18 months for a license, so many of them sell on Steam.' },
  ],
};

/** Real spending from the interviews, used on the receipt. */
export const REAL_SPEND = [
  { who: 'Chen Wei, one night of fighting games', rmb: '¥50 to 60' },
  { who: 'Zhang Ming, one family visit', rmb: '¥67' },
  { who: 'Xiao Mei, trying to win one ¥15 toy', rmb: '¥100' },
  { who: 'Yuki, one item in a game (she calls it saving)', rmb: '¥8,000' },
  { who: 'Mr. Zhou, one month of a strategy game', rmb: '¥15,000 to 30,000' },
];
