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
    tag: 'INSIGHT 1', word: 'TEST WITH ONE CLICK',
    headline: 'WeChat Mini Games open inside WeChat without a separate download. Test small ideas with real player signals.',
    venue: { name: 'Street Jiliehuo', zh: '街机烈火', city: 'Shanghai' },
    pair: 'WeChat Mini Games',
  },
  {
    id: 'time', x0: 1640, x1: 2520, accent: 'violet', color: 0xa47bff,
    tag: 'INSIGHT 3', word: 'VALUE THAT LASTS',
    headline: 'Persistent ownership means that characters, gear, progress, status, power, and collections stay with a player.',
    venue: { name: 'Castle in the Sky', zh: '天空之城', city: 'Nanjing' },
    pair: 'persistent ownership',
  },
  {
    id: 'speed', x0: 2520, x1: 3400, accent: 'pink', color: 0xff4fd8,
    tag: 'INSIGHT 3', word: 'POWER AND ALLIANCE VALUE',
    headline: 'A small competitive cohort can buy lasting value for itself and its alliance. Free roles must still matter.',
    venue: { name: 'Fengyun Zaiqi', zh: '风云再起', city: 'Shanghai' },
    pair: 'bounded paid value',
  },
  {
    id: 'backstage', x0: 3400, x1: 3960, accent: 'teal', color: 0x2de2b0,
    tag: 'INSIGHT 1', word: 'TEST, LEARN, REPEAT',
    headline: 'Build small, test with players, keep what works, and repeat.',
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
  title: 'THREE INSIGHTS\nFOR GAME DEVELOPERS',
  kicker: 'LESSONS FROM CHINA',
  thesis: 'Insight 1: WeChat Mini Programs as a Testing Ecosystem. Insight 2: Create the Moment, Not Just the Ad. Insight 3: Pay-to-Win Monetization with Persistent Ownership. Test with one click. Make events part of play. Build lasting value with clear limits.',
  teaser: [
    { word: 'INSIGHT 1', color: 0xffb347, line: 'test with one click' },
    { word: 'INSIGHT 2', color: 0xa47bff, line: 'make the event playable' },
    { word: 'INSIGHT 3', color: 0xff4fd8, line: 'give value clear limits' },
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
  skill: venueCard('INSIGHT 1 · WECHAT MINI PROGRAMS AS A TESTING ECOSYSTEM', 'Street Jiliehuo (街机烈火)',
    'China does this: WeChat Mini Games open inside WeChat without a separate download. Many teams elsewhere ask a player to install a game first. The lesson is low-friction player testing, not easier development. Adopt a game-only instant-play platform. Let players open a game one click away before a full download.', [
      ['AVERAGE SPEND', '≈ ¥54', true], ['MACHINES', 'Old cabinets, Sanwa buttons'],
      ['HOW YOU PAY', 'Tokens only'], ['ONE TOKEN LASTS', '20 minutes if you keep winning'],
    ]),
  time: venueCard('INSIGHT 3 · PAY-TO-WIN MONETIZATION WITH PERSISTENT OWNERSHIP', 'Castle in the Sky (天空之城)',
    'China does this: some Chinese free-to-play strategy games sell lasting power, progress, status, and alliance value to a small competitive cohort. Many games elsewhere focus more on cosmetics or convenience, or make skill the main route to winning. The lesson is that lasting personal and group value can fund a game. Adopt bounded paid value and useful free progress.', [
      ['AVERAGE SPEND', '≈ ¥67', true], ['MACHINES', 'Marble pushers, ride games'],
      ['HOW YOU PAY', 'Tokens and marbles'], ['¥20 OF MARBLES LASTS', '45 minutes'],
    ]),
  speed: venueCard('INSIGHT 3 · PAY-TO-WIN MONETIZATION WITH PERSISTENT OWNERSHIP', 'Fengyun Zaiqi (风云再起)',
    'Mr. Zhou spends ¥15,000 to ¥30,000 each month. One ¥648 purchase can reward 200 alliance members. Bound paid power. Give free players useful group roles. Keep skill, time, planning, leadership, and cooperation meaningful. Add clear spending controls. Money must not settle every result.', [
      ['AVERAGE SPEND', '≈ ¥105', true], ['MACHINES', 'Claw machines, dance games'],
      ['HOW YOU PAY', 'Scan a WeChat QR code'], ['¥6 GETS YOU', 'Two tries'],
    ]),
};

/** Lesson 1: how a game becomes the one friends choose. */
export const BUY_A_WIN = `
  <p><strong>Insight 1: WeChat Mini Programs as a Testing Ecosystem.</strong></p>
  <p><strong>China does this.</strong> WeChat Mini Games open inside WeChat. A player does not need a separate download.</p>
  <p><strong>Many teams elsewhere do this.</strong> Many teams ask a player to install a game before play starts.</p>
  <p><strong>China-specific insight.</strong> Removing the download decision can give a team faster testing with real players. It does not make game development easier.</p>
  <p><strong>Adoption.</strong> Build a game-only instant-play platform. Let players open a game one click away before a full download. Keep the player's account, progress, friends, and payments. Record opens, shares, returns, and purchases.</p>
  <p>Build several small game concepts. Mix social progress, attachment, ownership, and group roles in different concepts.</p>
  <table class="compare">
    <thead><tr><th>Player signals</th><th>What to do</th></tr></thead>
    <tbody>
      <tr><td>Players choose a concept through opens, shares, returns, or purchases.</td><td>Expand the selected concept.</td></tr>
      <tr><td>Players do not choose a concept.</td><td>Keep the concept small.</td></tr>
    </tbody>
  </table>
  <p class="exhibit-point">Take the selected concept to Backstage. Build small, test with players, keep what works, and repeat.</p>`;

/** Lesson 2: why players return and where investment goes. */
export const PRICE_OF_A_MINUTE = `
  <p><strong>Insight 2: Create the Moment, Not Just the Ad.</strong></p>
  <p><strong>China does this.</strong> Some Chinese publishers make real-world events part of game life. An event can include challenges, fellow players, costumes or artwork, collections, shared videos, and a return to the game.</p>
  <p><strong>Many teams elsewhere do this.</strong> Many teams elsewhere use an event as a marketing stop. They rent a booth at a convention owned by another organization. They show a trailer or demo, collect attention, and leave.</p>
  <p><strong>China-specific insight.</strong> An owned game event can extend a playable game world. It can give a community a reason to gather. It is more than an ad.</p>
  <p><strong>Adoption.</strong> Own a repeatable event, even a small one. Make it playable. Give players a challenge, quest, tournament, group goal, or creative role. Connect the action to an in-game reward, story element, or social space. Make the activity shareable. Measure play, returns, invitations, and retention after the event.</p>
  <p class="exhibit-point">Create a moment that players can join, share, and bring back into the game.</p>`;

/** Backstage: how small teams test combinations before scaling them. */
export const ITERATE_LOOP = `
  <p><strong>Insight 1: WeChat Mini Programs as a Testing Ecosystem.</strong></p>
  <p><strong>China does this.</strong> WeChat Mini Games open inside WeChat without a separate download.</p>
  <p><strong>Many teams elsewhere do this.</strong> Many teams ask for a separate download before a player can try a game.</p>
  <p><strong>China-specific insight.</strong> Low friction can make real-player testing faster. It does not make development easier.</p>
  <p><strong>Adoption.</strong> Use a game-only instant-play platform. Keep account, progress, friends, payments, opens, shares, returns, and purchases in the platform. Build several small concepts. Mix social progress, attachment, ownership, and group roles in different ways.</p>
  <p>If players choose a concept, expand it. If they do not choose it, keep it small.</p>
  <p class="exhibit-point">Build small, test with players, keep what works, and repeat.</p>`;

/** Backstage: a route into the Chinese market for a small team. */
export const LICENSE_WALL = `
  <p>To sell a game inside China's own stores, the maker needs a government license. It is called an ISBN. The wait is long, and a small team can run out of money first.</p>
  <div class="timeline">
    <div class="tl-row"><span class="tl-label">Money left for a team of 5</span><span class="tl-bar" style="--w:40%;--c:var(--teal)">12 months</span></div>
    <div class="tl-row"><span class="tl-label">Waiting for the license</span><span class="tl-bar" style="--w:60%;--c:var(--red)">up to 18 months</span></div>
  </div>
  <p>Developer Zhang sells on <strong>Steam</strong>. Steam does not ask for a Chinese license. More than 75 percent of his players are in China. The money comes in from outside China. Steam gives his PC game another route to test demand before a local release.</p>
  <p class="exhibit-point">Use a low-friction route for player testing. Expand only when opens, shares, returns, and purchases support the next step.</p>`;

/** Backstage: the token tray. The quote is exactly what Manager Liu said. */
export const TOKEN_TRAY = `
  <p>“Fifty brass tokens used to hit a metal tray, and people turned to look. That sound brought people over to the machines.”</p>
  <p class="debrief-who">MANAGER LIU · LOOKS AFTER THE MACHINES</p>
  <p class="exhibit-point">A payment step can change what players do in a room. In Insight 3, show the cost clearly and give players a spending control.</p>`;

/** How each cabinet was built from what people told me. */
export const DESIGN_NOTES: Record<'battle' | 'realm' | 'frontier', string> = {
  battle: 'China does this: a Mini Game can open inside WeChat without a separate download. Many teams elsewhere ask for an install first. The lesson is faster player testing. Use opens, shares, returns, and purchases to decide which small concept to expand.',
  realm: 'China does this: some strategy games sell value that stays with a player. Many games elsewhere focus more on cosmetics or convenience, or make skill the main route to winning. The lesson is lasting personal value. Bound paid value and keep free progress useful.',
  frontier: 'China does this: a small competitive cohort can buy personal power and alliance value. Many games elsewhere focus more on cosmetics or convenience, or make skill the main route to winning. The lesson is lasting group value. One ¥648 purchase rewards 200 alliance members, so money needs clear limits.',
};

/* ------------------------------------------------------------------ */
/* Exit                                                                */
/* ------------------------------------------------------------------ */

export const CONCLUSION = {
  title: 'Three insights for game developers',
  points: [
    {
      word: 'TEST',
      color: 'var(--gold)',
      text: 'Insight 1: WeChat Mini Programs as a Testing Ecosystem. China does this: Mini Games open inside WeChat without a separate download. Many teams elsewhere ask for a separate download. Use a game-only instant-play platform to test small concepts with opens, shares, returns, and purchases.',
    },
    {
      word: 'GATHER',
      color: 'var(--teal)',
      text: 'Insight 2: Create the Moment, Not Just the Ad. Some Chinese publishers make events part of game life. Many teams elsewhere use an event as a marketing stop. Own a repeatable event. Make it playable, shareable, and connected to a reward, story, or social space.',
    },
    {
      word: 'OWN',
      color: 'var(--violet)',
      text: 'Insight 3: Pay-to-Win Monetization with Persistent Ownership. Some Chinese free-to-play strategy games sell lasting personal power, progress, status, and alliance value. Many games elsewhere focus more on cosmetics or convenience, or make skill the main route to winning.',
    },
    {
      word: 'LIMIT',
      color: 'var(--pink)',
      text: 'Bound paid value. Give free players useful progress and group roles. Keep skill, time, planning, leadership, and cooperation meaningful. Add spending controls. Money must not settle every competitive result. One ¥648 purchase can reward 200 alliance members. Mr. Zhou spends ¥15,000 to ¥30,000 each month.',
    },
  ],
};

/** Real spending from the people I met, used on the receipt. */
export const REAL_SPEND = [
  { who: 'Chen Wei, one night of fighting games', rmb: '¥50 to 60' },
  { who: 'Zhang Ming, one family visit', rmb: '¥67' },
  { who: 'Xiao Mei, trying to win one ¥15 toy', rmb: '¥100' },
  { who: 'Yuki, one item in a game (she calls it saving)', rmb: '¥8,000' },
  { who: 'Mr. Zhou, each month of a strategy game', rmb: '¥15,000 to ¥30,000' },
];
