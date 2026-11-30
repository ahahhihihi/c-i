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
    tag: 'LESSON 1', word: 'WHERE THEY ALREADY ARE',
    headline: 'Honor of Kings is on WeChat, the app people already open every day.',
    venue: { name: 'Street Jiliehuo', zh: '街机烈火', city: 'Shanghai' },
    pair: 'Honor of Kings',
  },
  {
    id: 'time', x0: 1640, x1: 2520, accent: 'violet', color: 0xa47bff,
    tag: 'LESSON 3', word: 'THEY KEEP THEIR STUFF',
    headline: 'People come back when the game still has their things the next day.',
    venue: { name: 'Castle in the Sky', zh: '天空之城', city: 'Nanjing' },
    pair: 'RPGs',
  },
  {
    id: 'speed', x0: 2520, x1: 3400, accent: 'pink', color: 0xff4fd8,
    tag: 'LESSON 2', word: 'YOU SET THE PRICE',
    headline: 'The owner picks the price and the odds, and paying takes one tap.',
    venue: { name: 'Fengyun Zaiqi', zh: '风云再起', city: 'Shanghai' },
    pair: 'strategy games',
  },
  {
    id: 'backstage', x0: 3400, x1: 3960, accent: 'teal', color: 0x2de2b0,
    tag: 'BACKSTAGE', word: 'THE LICENSE',
    headline: 'A license can take 18 months. Steam does not ask for one.',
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
  kicker: 'WHAT I LEARNED ABOUT GAMES IN CHINA',
  thesis: 'I went to China to see how people pay for games. I came back with three lessons. Everything here is something I saw, or something someone told me.',
  teaser: [
    { word: 'LESSON 1', color: 0xffb347, line: 'where they already are' },
    { word: 'LESSON 3', color: 0xa47bff, line: 'they keep their stuff' },
    { word: 'LESSON 2', color: 0xff4fd8, line: 'you set the price' },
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
  skill: venueCard('LESSON 1 · FIGHTING GAME ARCADE', 'Street Jiliehuo (街机烈火)',
    'A fighting game arcade in Shanghai. Good players come here, so other players come too. You put a coin on the glass to take the next game. The winner stays on the machine. The place does not run ads. Players tell other players.', [
      ['AVERAGE SPEND', '≈ ¥54', true], ['MACHINES', 'Old cabinets, Sanwa buttons'],
      ['HOW YOU PAY', 'Tokens only'], ['ONE TOKEN LASTS', '20 minutes if you keep winning'],
    ]),
  time: venueCard('LESSON 3 · FAMILY ARCADE', 'Castle in the Sky (天空之城)',
    'A family arcade in the Aqua City mall in Nanjing. Tokens pay for the short rides. Marbles go in the pusher machines. ¥20 of marbles lasts about 45 minutes. The kids keep the marbles and the tickets they win.', [
      ['AVERAGE SPEND', '≈ ¥67', true], ['MACHINES', 'Marble pushers, ride games'],
      ['HOW YOU PAY', 'Tokens and marbles'], ['¥20 OF MARBLES LASTS', '45 minutes'],
    ]),
  speed: venueCard('LESSON 2 · CLAW MACHINES', 'Fengyun Zaiqi (风云再起)',
    "An arcade full of claw machines and dance games, under People's Square metro station. Every machine has a QR code on the glass. You scan it and pay. People walk in straight from the trains.", [
      ['AVERAGE SPEND', '≈ ¥105', true], ['MACHINES', 'Claw machines, dance games'],
      ['HOW YOU PAY', 'Scan a WeChat QR code'], ['¥6 GETS YOU', 'Two tries'],
    ]),
};

/** Lesson 1: why does everyone play the same game? */
export const BUY_A_WIN = `
  <table class="compare">
    <thead><tr><th></th><th>Fighting games<br><small>at Street Jiliehuo</small></th><th>Honor of Kings<br><small>on the phone</small></th></tr></thead>
    <tbody>
      <tr><td>Who brings people in</td><td>Good players come here. Other players follow them. You put a coin on the glass to take the next turn.</td><td>The game is on WeChat. People already use WeChat to talk to friends. A new friend often asks your rank.</td></tr>
      <tr><td>What money gets you</td><td>One turn. You cannot buy a win.</td><td>A skin. Some skins also make your moves a little faster.</td></tr>
      <tr><td>What keeps you playing</td><td>Other people are waiting. The winner stays on the machine.</td><td>You win about half your games. A lost star feels close enough to win back.</td></tr>
    </tbody>
  </table>
  <p class="exhibit-point">The fighting arcade grows because the good players are already there. Honor of Kings grows because it sits in the app people already open. In both cases, the game goes to the players.</p>`;

/** Lesson 3: what do you still have afterwards? */
export const PRICE_OF_A_MINUTE = `
  <p>Spend the money. Then look at what you still have.</p>
  <div class="bars">
    <div class="bar-row"><span class="bar-label">Marble pusher</span><span class="bar" style="--w:100%;--c:var(--violet)"></span><span class="bar-val">¥20 → 45 min</span></div>
    <div class="bar-row"><span class="bar-label">Claw machine</span><span class="bar" style="--w:7%;--c:var(--pink)"></span><span class="bar-val">¥100 → 15 min</span></div>
  </div>
  <p class="bar-note">On the marble pusher, ¥1 lasts about 2 minutes and 15 seconds. On the claw machine, ¥1 lasts about 9 seconds. When the time is over, the machine has forgotten you.</p>
  <h4>Phone games do this differently</h4>
  <p><strong>RPGs keep your things.</strong> A monthly pass is about ¥30. You do small tasks each day. Years later, your story, your characters, and your gear are still there. Yuki spent ¥8,000 on gear. She calls it saving, because she can sell it again.</p>
  <p><strong>Strategy games sell you the wait.</strong> Packs cost ¥648. Top players spend ¥15,000 to ¥100,000 a month to go faster. When the money is gone, you do not have an item you can keep.</p>
  <p class="exhibit-point">If the game keeps your things, you have a reason to come back. If it forgets you, you only bought some time.</p>`;

/** Backstage: the license wall. */
export const LICENSE_WALL = `
  <p>To sell a game in China, the maker needs a license from the government. The license is called an ISBN. The wait is long.</p>
  <div class="timeline">
    <div class="tl-row"><span class="tl-label">Money left for a team of 5</span><span class="tl-bar" style="--w:40%;--c:var(--teal)">12 months</span></div>
    <div class="tl-row"><span class="tl-label">Waiting for the license</span><span class="tl-bar" style="--w:60%;--c:var(--red)">up to 18 months</span></div>
  </div>
  <p>Small teams sell on <strong>Steam</strong> instead. Steam does not ask for a Chinese license. Developer Zhang told me more than 75 percent of his players are in China. The money comes in from outside China. His players were already on Steam. He put the game there.</p>
  <p class="exhibit-point">The license can take longer than a small team can afford to wait. Steam is a way to reach Chinese players without that license.</p>`;

/** Backstage: the token tray. The quote is exactly what Manager Liu said. */
export const TOKEN_TRAY = `
  <p>“Fifty brass tokens used to hit a metal tray, and people turned to look. That sound brought people over to the machines.”</p>
  <p class="debrief-who">MANAGER LIU · LOOKS AFTER THE MACHINES</p>
  <p class="exhibit-point">Paying by phone saved the arcade money. It also removed the sound that made people look over.</p>`;

/** How each cabinet was built from what people told me. */
export const DESIGN_NOTES: Record<'battle' | 'realm' | 'frontier', string> = {
  battle: 'I made this from what Alex told me about Honor of Kings. The skin you can buy really does make you faster. Your stars stay between matches.',
  realm: 'I made this from what Yuki told me. Your story pages and your best time stay on this machine after you leave.',
  frontier: 'I made this from what Mr. Zhou and Xiao Mei told me. Every wait has a price. Paying takes one tap.',
};

/* ------------------------------------------------------------------ */
/* Exit                                                                */
/* ------------------------------------------------------------------ */

export const CONCLUSION = {
  title: "What I'd take back",
  points: [
    { word: 'WHERE', color: 'var(--gold)', text: 'Put the game where people already are. Honor of Kings is on WeChat. People already open WeChat to talk to friends, and a new friend asks your rank. Developer Zhang sells on Steam, because that is where his Chinese players already buy games.' },
    { word: 'PRICE', color: 'var(--pink)', text: 'You choose the price, and you leave it there. The claw owner sets the odds at 1 win in 18 tries. The price on the glass stays the same. Xiao Mei paid ¥100 for a ¥15 toy. Mr. Zhou pays ¥15,000 to ¥30,000 a month. Paying is one tap, so people do not stop to add it up.' },
    { word: 'KEEP', color: 'var(--violet)', text: 'Let people keep something of theirs. Yuki keeps characters she likes, and gear she can sell later. Zhang Ming\'s son keeps every marble and ticket he wins. Chen Wei keeps the machine while he keeps winning, and nobody can buy his skill. People come back for what is still theirs.' },
    { word: 'STEAM', color: 'var(--teal)', text: 'A Chinese license can take 18 months. A team of 5 may only have money for 12 months. Steam Global does not ask for a Chinese license. More than 75 percent of Developer Zhang\'s players are in China. If I shipped a game there tomorrow, I would put it on Steam.' },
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
