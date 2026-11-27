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
    tag: 'LESSON 1', word: 'GO WHERE THE PLAYERS ARE',
    headline: 'The biggest game in China got there by moving into the app everyone already uses.',
    venue: { name: 'Street Jiliehuo', zh: '街机烈火', city: 'Shanghai' },
    pair: 'Honor of Kings',
  },
  {
    id: 'time', x0: 1640, x1: 2520, accent: 'violet', color: 0xa47bff,
    tag: 'LESSON 3', word: 'LET THEM KEEP IT',
    headline: 'When a game keeps your story and your things, people come back for years.',
    venue: { name: 'Castle in the Sky', zh: '天空之城', city: 'Nanjing' },
    pair: 'phone RPGs',
  },
  {
    id: 'speed', x0: 2520, x1: 3400, accent: 'pink', color: 0xff4fd8,
    tag: 'LESSON 2', word: 'NAME YOUR PRICE, THEN KEEP IT',
    headline: 'The odds are a setting, the price is a decision, and paying takes one tap.',
    venue: { name: 'Fengyun Zaiqi', zh: '风云再起', city: 'Shanghai' },
    pair: 'strategy games',
  },
  {
    id: 'backstage', x0: 3400, x1: 3960, accent: 'teal', color: 0x2de2b0,
    tag: 'BACKSTAGE', word: 'RULES',
    headline: 'The owner sets the odds, the license takes 18 months, and Steam is the door out.',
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
  'dev-zhang':   { wing: 'backstage', x: 3905, y: 405 },
  'yuki':        { wing: 'time', x: 2420, y: 405 },
  'zhang-ming':  { wing: 'time', x: 1985, y: 392 },
  'chen-wei':    { wing: 'time', x: 1700, y: 400 },
  'xiao-mei':    { wing: 'speed', x: 2870, y: 410 },
  'mr-zhou':     { wing: 'speed', x: 3300, y: 398 },
  'manager-liu': { wing: 'speed', x: 2605, y: 402 },
};

export const ENTRANCE = {
  title: 'THREE LESSONS\nFROM CHINA',
  kicker: "WHAT I BROUGHT BACK FROM CHINA'S ARCADES",
  thesis: 'I went to China to watch people pay for games. I came back with three lessons, and I built this arcade so you can walk through them. Everything on these walls is something I saw or heard myself.',
  teaser: [
    { word: 'LESSON 1', color: 0xffb347, line: 'go where the players are' },
    { word: 'LESSON 3', color: 0xa47bff, line: 'let them keep it' },
    { word: 'LESSON 2', color: 0xff4fd8, line: 'name your price, then keep it' },
  ],
  how: 'Walk to the right. Press E at anything that glows. Play the cabinets, talk to the people I met, and pick up your receipt on the way out.',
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
  skill: venueCard('LESSON 1 · FIGHTING GAME ARCADE · SHANGHAI', 'Street Jiliehuo (街机烈火)',
    'One of the last fighting game arcades in Shanghai. The regulars come because everyone good comes here. You put your coin on the glass to call the next game, and the winner stays on. Nobody advertises this place. The players are the advert.', [
      ['AVERAGE SPEND', '≈ ¥54', true], ['MACHINES', 'Old cabinets, Sanwa buttons'],
      ['HOW YOU PAY', 'Tokens only'], ['ONE TOKEN LASTS', '20 minutes if you keep winning'],
    ]),
  time: venueCard('LESSON 3 · FAMILY ARCADE IN A MALL · NANJING', 'Castle in the Sky (天空之城)',
    'A family arcade in the Aqua City mall in Nanjing. It runs on two kinds of money. Tokens buy the quick rides. Marbles feed the pusher machines, and a tub of them keeps a child busy for most of an hour. The kids keep every marble and ticket they win.', [
      ['AVERAGE SPEND', '≈ ¥67', true], ['MACHINES', 'Marble pushers, ride games'],
      ['HOW YOU PAY', 'Tokens and marbles'], ['¥20 OF MARBLES LASTS', '45 minutes'],
    ]),
  speed: venueCard('LESSON 2 · CLAW MACHINES IN A METRO STATION · SHANGHAI', 'Fengyun Zaiqi (风云再起)',
    "A loud arcade under People's Square metro station, full of claw machines and dance games. Every machine has a QR code on the glass, so paying takes one scan and no thinking. The crowd comes straight off the trains.", [
      ['AVERAGE SPEND', '≈ ¥105', true], ['MACHINES', 'Claw machines, dance games'],
      ['HOW YOU PAY', 'Scan a WeChat QR code'], ['¥6 GETS YOU', 'Two tries'],
    ]),
};

/** Lesson 1 data station: why does everyone play the same game? */
export const BUY_A_WIN = `
  <table class="compare">
    <thead><tr><th></th><th>Fighting games<br><small>at Street Jiliehuo</small></th><th>Honor of Kings<br><small>on the phone</small></th></tr></thead>
    <tbody>
      <tr><td>Who brings the players in</td><td>The regulars. You go where the good players are, and a coin on the glass calls your turn.</td><td>WeChat. Add a friend and the first question is your rank in Kings.</td></tr>
      <tr><td>What money gets you</td><td>A turn. Nothing else.</td><td>Skins. The best ones make your moves come out a little faster.</td></tr>
      <tr><td>What keeps you playing</td><td>The line of coins behind yours.</td><td>You win about half the time, so a lost star always feels one game away.</td></tr>
    </tbody>
  </table>
  <p class="exhibit-point">The arcade's pull is the players. The phone game's pull is the app everyone already has. Either way, the game goes to the players, not the other way around.</p>`;

/** Lesson 3 data station: what do you get to keep? */
export const PRICE_OF_A_MINUTE = `
  <p>Spend money in three places, then ask what is still yours afterwards.</p>
  <div class="bars">
    <div class="bar-row"><span class="bar-label">Marble pusher</span><span class="bar" style="--w:100%;--c:var(--violet)"></span><span class="bar-val">¥20 → 45 min</span></div>
    <div class="bar-row"><span class="bar-label">Claw machine</span><span class="bar" style="--w:7%;--c:var(--pink)"></span><span class="bar-val">¥100 → 15 min</span></div>
  </div>
  <p class="bar-note">One yuan lasts about 2 minutes 15 seconds on the marble pusher. At the claw machine it lasts about 9 seconds. And when the time is up, the arcade keeps nothing of yours and you keep nothing of its.</p>
  <h4>Phone games answer the same question</h4>
  <p><strong>RPGs keep things for you.</strong> A ¥30 monthly pass, small daily tasks, and your story, your characters and your gear are still there years later. Yuki calls her ¥8,000 of gear saving, because she can sell it again.</p>
  <p><strong>Strategy games sell the wait back to you.</strong> Packs cost ¥648, and top players spend ¥15,000 to 100,000 a month on speed. When the money is gone, nothing is yours but the bill.</p>
  <p class="exhibit-point">An arcade forgets you when your credits run out. A game that keeps your things gives people a reason to stay for years.</p>`;

/** Backstage: the license wall. */
export const LICENSE_WALL = `
  <p>To sell a game in China, the maker needs a license from the government. The license is called an ISBN, and the wait is real.</p>
  <div class="timeline">
    <div class="tl-row"><span class="tl-label">Money left for a team of 5</span><span class="tl-bar" style="--w:40%;--c:var(--teal)">12 months</span></div>
    <div class="tl-row"><span class="tl-label">Waiting for the license</span><span class="tl-bar" style="--w:60%;--c:var(--red)">up to 18 months</span></div>
  </div>
  <p>So small teams sell on <strong>Steam</strong> instead. Steam asks for no Chinese license. Developer Zhang told me more than 75 percent of his players are in China, and the money comes in from outside. His players were already there. He just went to them.</p>
  <p class="exhibit-point">The license wait can outlast a small team's money. Steam is the door around it.</p>`;

/** Backstage: the token tray. The quote is exactly what Manager Liu said. */
export const TOKEN_TRAY = `
  <p>“Fifty brass tokens hitting a metal tray, and every head on the floor turned. That sound was the best advert we ever had, and QR codes killed it.”</p>
  <p class="debrief-who">MANAGER LIU · LOOKS AFTER THE MACHINES</p>
  <p class="exhibit-point">Scanning to pay saved the arcade money, and it silenced the sound that pulled people across the floor. The best advert was built into the product.</p>`;

/** How each cabinet was built from what people told me. */
export const DESIGN_NOTES: Record<'battle' | 'realm' | 'frontier', string> = {
  battle: 'I built this one from what Alex told me about Honor of Kings. The skin you can buy really does make you faster, and the ladder keeps your stars between matches.',
  realm: 'I built this one from what Yuki told me. Your story pages and your best time stay saved on this machine between visits.',
  frontier: 'I built this one from what Mr. Zhou and Xiao Mei told me. Every wait has a price, and paying takes one tap.',
};

/* ------------------------------------------------------------------ */
/* Exit                                                                */
/* ------------------------------------------------------------------ */

export const CONCLUSION = {
  title: "What I'd take back",
  points: [
    { word: 'PLAYERS', color: 'var(--gold)', text: "Go where the players are. Honor of Kings moved into WeChat, where everyone's friends already were, and became the game you meet people through. Developer Zhang sells to Chinese players through Steam, because that is where they already buy games. Even the arcade's best advert was a sound built into the product. Pull comes built in, not bought." },
    { word: 'PRICE', color: 'var(--pink)', text: 'Name your price, then keep it. The claw machine\'s odds are a setting the owner picks, one win in 18 tries, and the price on the glass does not flinch. Xiao Mei paid ¥100 for a ¥15 toy because the machine sells the almost-win. Mr. Zhou pays ¥15,000 to 30,000 a month because the game priced power and held the line.' },
    { word: 'OWN IT', color: 'var(--violet)', text: "Let them own something. Yuki keeps characters she loves and gear she can sell again. Zhang Ming's son keeps every marble and ticket he wins. Chen Wei owns something nobody can buy: his skill, and the machine for as long as he keeps winning. Things that last keep people." },
    { word: 'THE DOOR', color: 'var(--teal)', text: "A Chinese license can take 18 months, and a small team's money lasts 12. But Chinese players can be reached without one, through Steam Global. More than 75 percent of Developer Zhang's players are in China. If I were shipping a game there tomorrow, that is the door I would walk through." },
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
