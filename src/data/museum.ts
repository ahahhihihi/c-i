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
    tag: 'LESSON 1', word: 'WHAT PEOPLE PLAY',
    headline: 'People choose the game their friends already play.',
    venue: { name: 'Street Jiliehuo', zh: '街机烈火', city: 'Shanghai' },
    pair: 'Honor of Kings',
  },
  {
    id: 'time', x0: 1640, x1: 2520, accent: 'violet', color: 0xa47bff,
    tag: 'LESSON 3', word: 'WHERE INVESTMENT GOES',
    headline: 'Investors want games that can sell something every week.',
    venue: { name: 'Castle in the Sky', zh: '天空之城', city: 'Nanjing' },
    pair: 'RPGs',
  },
  {
    id: 'speed', x0: 2520, x1: 3400, accent: 'pink', color: 0xff4fd8,
    tag: 'LESSON 2', word: 'WHAT EARNS THE MOST',
    headline: 'The largest spend I found came from strategy games.',
    venue: { name: 'Fengyun Zaiqi', zh: '风云再起', city: 'Shanghai' },
    pair: 'strategy games',
  },
  {
    id: 'backstage', x0: 3400, x1: 3960, accent: 'teal', color: 0x2de2b0,
    tag: 'BACKSTAGE', word: 'THE ROUTE IN',
    headline: 'Steam reaches Chinese players without the 18-month license wait.',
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
  thesis: 'Three questions. Where is investment going? What are people playing, and why? Which games make the most money, and how?',
  teaser: [
    { word: 'LESSON 1', color: 0xffb347, line: 'what people play' },
    { word: 'LESSON 3', color: 0xa47bff, line: 'where investment goes' },
    { word: 'LESSON 2', color: 0xff4fd8, line: 'what earns the most' },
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
  skill: venueCard('LESSON 1 · WHAT PEOPLE PLAY', 'Street Jiliehuo (街机烈火)',
    'A fighting game arcade. It is full because the good players are here, and other players follow them. You put a coin on the glass for the next game. The winner stays. There are no ads. Average spend is about ¥54, the lowest of the three places, because a good player can make one token last 20 minutes.', [
      ['AVERAGE SPEND', '≈ ¥54', true], ['MACHINES', 'Old cabinets, Sanwa buttons'],
      ['HOW YOU PAY', 'Tokens only'], ['ONE TOKEN LASTS', '20 minutes if you keep winning'],
    ]),
  time: venueCard('LESSON 3 · WHERE INVESTMENT GOES', 'Castle in the Sky (天空之城)',
    'A family arcade in a mall. ¥20 of marbles lasts about 45 minutes. The child keeps the marbles and the tickets, so the next visit starts with something he already values. Average spend is about ¥67. Phone RPGs build a larger business from the same idea: the account keeps years of characters and gear.', [
      ['AVERAGE SPEND', '≈ ¥67', true], ['MACHINES', 'Marble pushers, ride games'],
      ['HOW YOU PAY', 'Tokens and marbles'], ['¥20 OF MARBLES LASTS', '45 minutes'],
    ]),
  speed: venueCard('LESSON 2 · WHAT EARNS THE MOST', 'Fengyun Zaiqi (风云再起)',
    "Claw machines and dance games under a metro station. This place has the highest average spend of the three, about ¥105. The claw is easy to understand. You scan a code. ¥6 is two tries. People walk in from the trains and pay before they count it.", [
      ['AVERAGE SPEND', '≈ ¥105', true], ['MACHINES', 'Claw machines, dance games'],
      ['HOW YOU PAY', 'Scan a WeChat QR code'], ['¥6 GETS YOU', 'Two tries'],
    ]),
};

/** Lesson 1: what people play, and why. */
export const BUY_A_WIN = `
  <table class="compare">
    <thead><tr><th></th><th>Fighting games<br><small>at Street Jiliehuo</small></th><th>Honor of Kings<br><small>on the phone</small></th></tr></thead>
    <tbody>
      <tr><td>Who is playing</td><td>The regulars. They come because the good players are already here.</td><td>Friends. The game is on WeChat, the app people already use to talk.</td></tr>
      <tr><td>Why they start</td><td>A coin on the glass gets you the next game. There are no ads.</td><td>A new friend asks your rank. You do not go looking for the game.</td></tr>
      <tr><td>Why they stay</td><td>The winner keeps the machine. Money cannot buy the win.</td><td>You win about half your games, so a lost star feels close. A skin can also make you a little faster.</td></tr>
    </tbody>
  </table>
  <p class="exhibit-point">Start with the group. Put the game where players already talk, then give them a rank or status worth asking about. Honor of Kings puts the friends, the rank, and the shop in one app. At the arcade, skilled players make each token last longer, so average spend stays near ¥54.</p>`;

/** Lesson 3: where investment is going. */
export const PRICE_OF_A_MINUTE = `
  <p>Developer Zhang says investors now ask one question: how will the game keep selling every week?</p>
  <div class="bars">
    <div class="bar-row"><span class="bar-label">One character</span><span class="bar" style="--w:100%;--c:var(--violet)"></span><span class="bar-val">6 weeks of story and music</span></div>
    <div class="bar-row"><span class="bar-label">Monthly pass</span><span class="bar" style="--w:50%;--c:var(--gold)"></span><span class="bar-val">¥30</span></div>
  </div>
  <h4>Games that can sell again</h4>
  <p><strong>Character games keep making reasons to buy.</strong> Yuki knows a character before the character reaches the shop. The company spends 6 weeks on the music and story. She buys the character because she already likes them.</p>
  <p><strong>Player accounts hold value.</strong> Yuki paid ¥8,000 for gear she can sell later. She calls it saving. Her characters, story, and gear stay with her for years. That gives the game years to make another sale.</p>
  <p><strong>AI cuts production time.</strong> Developer Zhang says it saves about 40 percent of the time on drafts and translation. It does not decide if a fight is fair or make a character people want.</p>
  <p class="exhibit-point">Investors put money into games that can keep selling. A developer needs a plan for the next character, pass, or item. Saved accounts give the game years to make those sales.</p>`;

/** Backstage: a route into the Chinese market for a small team. */
export const LICENSE_WALL = `
  <p>To sell a game inside China's own stores, the maker needs a government license. It is called an ISBN. The wait is long, and a small team can run out of money first.</p>
  <div class="timeline">
    <div class="tl-row"><span class="tl-label">Money left for a team of 5</span><span class="tl-bar" style="--w:40%;--c:var(--teal)">12 months</span></div>
    <div class="tl-row"><span class="tl-label">Waiting for the license</span><span class="tl-bar" style="--w:60%;--c:var(--red)">up to 18 months</span></div>
  </div>
  <p>Developer Zhang sells on <strong>Steam</strong>. Steam does not ask for a Chinese license. More than 75 percent of his players are in China. The money comes in from outside China. His players were already on Steam. He put the game where they already buy games.</p>
  <p class="exhibit-point">For a small team outside China, Steam is the practical route in. A team with 12 months of money can run out before an 18 month license arrives.</p>`;

/** Backstage: the token tray. The quote is exactly what Manager Liu said. */
export const TOKEN_TRAY = `
  <p>“Fifty brass tokens used to hit a metal tray, and people turned to look. That sound brought people over to the machines.”</p>
  <p class="debrief-who">MANAGER LIU · LOOKS AFTER THE MACHINES</p>
  <p class="exhibit-point">The sound was free advertising. Paying by phone saved the arcade money and removed it. A payment method changes the room, not only the accounts.</p>`;

/** How each cabinet was built from what people told me. */
export const DESIGN_NOTES: Record<'battle' | 'realm' | 'frontier', string> = {
  battle: 'I made this from what Alex told me. The skin makes you faster, and a lost star is a reason to play again. His friends were already in the game.',
  realm: 'I made this from what Yuki and Developer Zhang told me. The saved pages keep the player here. A game that lasts can sell the next character, pass, or item.',
  frontier: 'I made this from what Mr. Zhou and Xiao Mei told me. The wait has a price. Paying is one tap. One paid pack can carry a crowd of free players.',
};

/* ------------------------------------------------------------------ */
/* Exit                                                                */
/* ------------------------------------------------------------------ */

export const CONCLUSION = {
  title: 'Three answers',
  points: [
    { word: 'PLAY', color: 'var(--gold)', text: 'People play the game their friends already play. Honor of Kings is on WeChat, and a new friend asks your rank. At Street Jiliehuo, good players bring other players. Skilled players make one token last 20 minutes, so average spend is about ¥54. For a developer, the job is to enter the group and give it something to talk about.' },
    { word: 'INVEST', color: 'var(--violet)', text: 'Investors ask how the game will sell every week. A Genshin character gets 6 weeks of music and story before release. Yuki buys because she already knows the character. Her account keeps the character and her ¥8,000 gear for years. A developer needs a plan for the next character, pass, or item.' },
    { word: 'EARN', color: 'var(--pink)', text: 'The largest spend I found came from strategy games. Mr. Zhou pays ¥15,000 to ¥30,000 a month for speed and power. One ¥648 pack gives a gift to 200 alliance members. A few high spenders support the free players. A developer can sell high-value purchases to those players and make the purchase useful to the group.' },
    { word: 'SHIP', color: 'var(--teal)', text: 'Steam is the practical route into this market for a small team outside China. A license can take 18 months. A team of 5 may have money for 12. Steam Global does not ask for a Chinese license. More than 75 percent of Developer Zhang\'s players are in China.' },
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
