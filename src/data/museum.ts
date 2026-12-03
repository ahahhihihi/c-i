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
    tag: 'INSIGHT 1', word: 'BEFORE THE DOWNLOAD',
    headline: 'In China, WeChat already handles chat, paying, and daily tasks, so a small game can open inside it.',
    venue: { name: 'Street Jiliehuo', zh: '街机烈火', city: 'Shanghai' },
    pair: 'WeChat Mini Games',
  },
  {
    id: 'time', x0: 1640, x1: 2520, accent: 'violet', color: 0xa47bff,
    tag: 'INSIGHT 3', word: 'IT STAYS WITH YOU',
    headline: 'Characters, gear, and progress can stay on your account after you leave.',
    venue: { name: 'Castle in the Sky', zh: '天空之城', city: 'Nanjing' },
    pair: 'saved progress',
  },
  {
    id: 'speed', x0: 2520, x1: 3400, accent: 'pink', color: 0xff4fd8,
    tag: 'INSIGHT 3', word: 'SPENDING AND THE TEAM',
    headline: 'A few heavy spenders can buy lasting power and rewards for their team.',
    venue: { name: 'Fengyun Zaiqi', zh: '风云再起', city: 'Shanghai' },
    pair: 'team spending',
  },
  {
    id: 'backstage', x0: 3400, x1: 3960, accent: 'teal', color: 0x2de2b0,
    tag: 'INSIGHT 1', word: 'A SMALL VERSION FIRST',
    headline: 'Try a small version first, and build more only if players come back.',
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
  title: 'THREE IDEAS\nFROM CHINESE GAMES',
  kicker: 'LESSONS FROM CHINA',
  thesis: 'How players in China try a game, meet around it, and pay for things that stay.',
  teaser: [
    { word: 'INSIGHT 1', color: 0xffb347, line: 'try before a download' },
    { word: 'INSIGHT 2', color: 0xa47bff, line: 'meet around the game' },
    { word: 'INSIGHT 3', color: 0xff4fd8, line: 'spending with limits' },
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
    <div class="venue-desc">${desc}</div>
  </div>
  ${stats.length ? `<div class="stat-row">
    ${stats.map(([l, v, gold]) => `<div class="stat-item"><div class="stat-label">${l}</div><div class="stat-value ${gold ? 'gold' : ''}">${v}</div></div>`).join('')}
  </div>` : ''}`;

export const VENUES = {
  skill: venueCard('INSIGHT 1 · TRYING A GAME BEFORE A DOWNLOAD', 'Street Jiliehuo (街机烈火)',
    'This is a fighting-game arcade in Shanghai. People pay with tokens, and a good player can stay on the machine. On a phone, trying a game can be just as casual, because of WeChat. People message friends in it, post photos to Moments, and pay for a meal or a taxi by scanning a code with WeChat Pay. Mini Programs for ordinary jobs, such as ordering food or buying a train ticket, also open inside the app. You do not install those from an app store. A Mini Game opens the same way. Jump Jump, a tiny hopping game, spread because a friend could send it in a chat and you could play a round without downloading a separate app. A lot of teams in other places still ask for a download and install first. The easier trial does not make the game easier to build. It only makes it easier to see what players actually do.', [
      ['AVERAGE SPEND', '≈ ¥54', true], ['MACHINES', 'Old cabinets, Sanwa buttons'],
      ['HOW YOU PAY', 'Tokens only'], ['ONE TOKEN LASTS', '20 minutes if you keep winning'],
    ]),
  time: venueCard('INSIGHT 3 · SPENDING THAT LASTS, WITH LIMITS', 'Castle in the Sky (天空之城)',
    'This is a family arcade in Nanjing. A child can keep the marbles and save paper tickets for later. Yuki does the phone version of that. In Genshin Impact she pays for a character that stays in her party for years, even when the character is weak in a fight. In Fantasy Westward Journey she bought gear for ¥8,000, uses it, and can sell it later. In some Chinese strategy games, characters, gear, progress, status, power, and collections stay on the account. A small number of players who are willing to spend a lot will pay for that. In games you may already know, such as Fortnite or League of Legends, money mostly buys a new look. Many games in other places sell clothes, decorations, or small conveniences, and leave winning mostly to how well the player plays.', [
      ['AVERAGE SPEND', '≈ ¥67', true], ['MACHINES', 'Marble pushers, ride games'],
      ['HOW YOU PAY', 'Tokens and marbles'], ['¥20 OF MARBLES LASTS', '45 minutes'],
    ]),
  speed: venueCard('INSIGHT 3 · SPENDING THAT LASTS, WITH LIMITS', 'Fengyun Zaiqi (风云再起)',
    `<p>A lot of the money in Chinese games comes from a very small number of competitive players who are really all about winning. They spend because in many of the Chinese games what you buy actually makes you stronger and it stays on your account.</p>
    <p>The most popular games over in the rest of the world actually keep the money out of the winning. In Fortnite and League of Legends you can buy a new skin, it won't make you any better at the game so the end result is still all down to skill.</p>
    <p>There's a whole history there with the Chinese approach. Game consoles were effectively banned from being sold in China for around 15 years so a whole generation grew up on free games, first in internet cafes and then on their phones. Having no upfront cost, the studios learned to make their money in the game and strategy games were the ones that went the furthest. One of the players I spoke to is spending ¥15k-30k a month on a faster army and more land. When he buys a ¥648 pack, everyone in his 200 person alliance gets a gift chest and the people who don't pay do the scouting and the guarding. Other people are spending on a Genshin Impact character they're going to keep for years, or on Fantasy Westward Journey gear which can cost over ¥8k and which can be resold later on.</p>
    <p>I don't think other studios should just go in and replicate this wholesale, but there's a useful principle in there. People will spend more when what they're buying is going to last and when it's going to benefit their friends as well as themselves. The tricky bit is making sure that money doesn't have the final say. The non-payers need a genuine way to keep themselves in the game over time through skill and through team play and the spenders need to be able to see what they're paying and be able to set limits. Looking after the big spenders is of course its own issue and a big one, but that's not really what this game is about.</p>`, []),
};

/** Lesson 1: how a game becomes the one friends choose. */
export const BUY_A_WIN = `
  <p>In China you can try a game out without having to download it. That may not seem like a huge deal but it has a massive effect on how studios operate. They can take a very rough concept and put it in front of real players in a matter of weeks, see if anyone is interested and then only if there is interest do they go on to build it.</p>
  <p>In most cases trying a game is a bit of a chore. You see an ad, get directed to the App Store or Google Play, you download it, you create an account and you're then left to go through a tutorial before you even know if you like it. A huge number of people will give up before that point and by that stage the studio have already invested months in the game.</p>
  <p>The reason China is different is WeChat. If you've never used it, think of it as WhatsApp with your wallet, your social feed and pretty much all of your other apps bundled in and none of that requires you to download anything. The same goes for games. A mate will drop Jump Jump (a little jumping game) into a group chat, you tap it and you're playing a round while you're waiting for your food.</p>
  <p>Part of the reason this happened in China is that the normal route is so difficult. Google Play won't work and every Android OEM has its own app store so getting a new game noticed is a real problem. WeChat solved that. The game itself still takes the same amount of time to build but the studio can see who opened it, who shared it, who came back and who paid a lot earlier than it would through a store.</p>
  <p>I think studios outside of China should emulate that structure even if they don't have WeChat. Imagine a platform purely for games where you just open it up in one click and your account, your friends, your progress and your payment all follow you. A small team could go out and put 4 or 5 rough concepts out there instead of putting all their eggs in one finished game basket and let the players decide which one they'd like to see completed.</p>
  <table class="compare">
    <thead><tr><th>What players do</th><th>What the team can do</th></tr></thead>
    <tbody>
      <tr><td>People open it, share it, come back, or pay.</td><td>Build that idea out.</td></tr>
      <tr><td>People try it and then leave it.</td><td>Leave it small.</td></tr>
    </tbody>
  </table>`;

/** Lesson 2: why players return and where investment goes. */
export const PRICE_OF_A_MINUTE = `
  <p>Most game studios think of events as advertising. Some Chinese studios treat them as part of the game, and I think that's the better idea, because players who show up in person tend to stay, spend, and bring their friends.</p>
  <p>The usual approach outside China is to rent a booth at someone else's show, like PAX or Gamescom. You bring a trailer and a demo, hand out a few codes, and pack up on Sunday. BlizzCon proves a studio can run its own event and fill it, but very few studios try.</p>
  <p>HoYoverse, the Shanghai studio that makes Genshin Impact, does it differently. The company was started by three university students who loved anime, and it still treats its players like a fan club. Its Genshin festival takes over a convention center in Shanghai, and people plan the trip months ahead. They come dressed as their favorite characters, play challenges, meet other players they've only known online, buy merch, and film all of it. When they get home, they open the same game and share what they did. For a lot of them, the trip becomes part of their history with the game, which is a big reason they keep playing and paying.</p>
  <p>You don't need a convention center to try this. A small team could run a local tournament every month, or a night where players bring costumes and fan art, and tie it to something in the game, like a reward or a bit of story. Then watch what happens afterwards: who played, who came back the next week, and who brought a friend.</p>`;

/** Backstage: how small teams test combinations before scaling them. */
export const ITERATE_LOOP = `
  <p><strong>Trying a game before a download.</strong></p>
  <p>WeChat is the app most people in China already have open. They message friends in it, pay by scanning a code with WeChat Pay, and open Mini Programs for ordinary jobs such as ordering food or buying a train ticket. Those tools are not separate downloads. A Mini Game opens the same way, so a player can try it without downloading a separate app. Jump Jump spread like that: a friend sent the little hopping game in a chat, and you could play a round before any download.</p>
  <p>A lot of teams in other places still ask for a download and install before anyone can play. That extra step means fewer people ever reach the game, so the team learns more slowly.</p>
  <p>An easier trial does not make the game easier to build. It only lets more real players reach a small version. A team somewhere else could make one place that is only for games, keep the account, the progress, the friends, and the payments there, and watch opens, shares, returns, and purchases.</p>
  <p>Try more than one small idea. If people open it, share it, come back, or pay, build that idea out. If they try it and then leave it, leave it small.</p>
  <p class="exhibit-point">Start with the small version. Add more only after players show you which idea they actually want.</p>`;

/** Backstage: a route into the Chinese market for a small team. */
export const LICENSE_WALL = `
  <p>To sell a game inside China's own stores, the maker needs a government license. It is called an ISBN. The wait is long, and a small team can run out of money first.</p>
  <div class="timeline">
    <div class="tl-row"><span class="tl-label">Money left for a team of 5</span><span class="tl-bar" style="--w:40%;--c:var(--teal)">12 months</span></div>
    <div class="tl-row"><span class="tl-label">Waiting for the license</span><span class="tl-bar" style="--w:60%;--c:var(--red)">up to 18 months</span></div>
  </div>
  <p>Developer Zhang sells on <strong>Steam</strong>. Steam does not ask for a Chinese license. More than 75 percent of his players are in China. The money comes in from outside China. Steam gives his PC game another way to see whether people want it before a local release.</p>
  <p class="exhibit-point">Use the simpler route to learn what players do. Build the game out only when opens, shares, returns, and purchases say the next step is worth it.</p>`;

/** Backstage: the token tray. The quote is exactly what Manager Liu said. */
export const TOKEN_TRAY = `
  <p>“Fifty brass tokens used to hit a metal tray, and people turned to look. That sound brought people over to the machines.”</p>
  <p class="debrief-who">MANAGER LIU · LOOKS AFTER THE MACHINES</p>
  <p class="exhibit-point">The old token sound made people look up and walk over. Paying by phone removed that sound. It also made the next payment easier to miss, which is why a game should show the cost and let people limit their spending.</p>`;

/** How each cabinet was built from what people told me. */
export const DESIGN_NOTES: Record<'battle' | 'realm' | 'frontier', string> = {
  battle: 'This is one small idea: a rank that other people can see and talk about. In China, a team could try it as a Mini Game inside WeChat. People already use that app to message friends, pay by scanning a code, and open small tools for daily tasks, so they can open a game without downloading a separate app. A lot of teams in other places would ask for a download and install first. Watch opens, shares, returns, and purchases. Build that idea out only if players keep choosing it. If they do not, leave it small. An easier trial does not make the game easier to build.',
  realm: 'The pages and best time stay saved. Yuki pays for a Genshin Impact character that stays in her party for years, and for Fantasy Westward Journey gear she bought for ¥8,000 and can sell later. In some Chinese strategy games, characters, gear, progress, status, power, and collections stay on the account. A small number of players who are willing to spend a lot will pay for that. In Fortnite or League of Legends, money mostly buys a new look. Many games in other places sell clothes, decorations, or small conveniences, and leave winning mostly to how well the player plays. Players who do not pay still need a useful way forward.',
  frontier: 'Mr. Zhou spends ¥15,000 to ¥30,000 each month on a faster army and more land. One ¥648 purchase can reward 200 alliance members with a gift chest. An alliance is the player\'s team. The players who do not pay still scout and guard. That money buys lasting power and a bigger role for a small number of players who are willing to spend a lot. Chen Wei\'s cabinet shows the other choice: the next person has to beat him, and money cannot take the machine. Time, planning, leadership, working together, and skill should still matter. Show the cost, and let people limit their spending. Money should not decide every fight.',
};

/* ------------------------------------------------------------------ */
/* Exit                                                                */
/* ------------------------------------------------------------------ */

export const CONCLUSION = {
  title: 'What these three ideas mean',
  points: [
    {
      word: 'TRY',
      color: 'var(--gold)',
      text: 'Trying a game before a download. In China, WeChat is where people message friends, post photos, pay by scanning a code, and open small tools for daily tasks such as food or a train ticket. A friend can send Jump Jump, a tiny hopping game, in a chat, and you can play a round with no download. Honor of Kings sits in that same life: Alex did not search for it, and a new friend asked his rank the same day. A Mini Game opens inside that same app, without downloading a separate app. A lot of teams in other places still ask for a download and install first. The familiar path is an App Store or Google Play download before the first real try. The easier trial does not make the game easier to build. A team can make one place that is only for games, keep the account, the progress, the friends, and the payments there, and watch opens, shares, returns, and purchases. Build that idea out if players keep choosing it. Otherwise leave it small.',
    },
    {
      word: 'MEET',
      color: 'var(--teal)',
      text: 'A gathering that belongs to the game. Genshin Impact players dress as the characters at a HoYoverse gathering or at Bilibili World, play a challenge, take photos, and then go home and open the same game. ChinaJoy in Shanghai is the large version of that trip. Some companies in China make a real-world event part of the game: a challenge, other players, costumes, art, and something people share before they go back to the game. A lot of teams in other places rent a booth at a convention somebody else runs, such as PAX or Gamescom, show a trailer or a demo, and leave. A smaller team can repeat a local tournament, a group challenge, or a night for costumes and art, then see who played, who came back, and who invited a friend.',
    },
    {
      word: 'KEEP',
      color: 'var(--violet)',
      text: 'Spending that lasts, with limits. Yuki pays for a Genshin Impact character that stays in her party for years, and for Fantasy Westward Journey gear she can use and later sell for the ¥8,000 she spent. Mr. Zhou pays for a faster army and more land. In some Chinese strategy games, characters, gear, progress, status, power, and collections stay on the account. A small number of players who are willing to spend a lot will pay for that lasting power and for a bigger role in the team. In Fortnite or League of Legends, money mostly buys a new look. Many games in other places sell clothes, decorations, or small conveniences, and leave winning mostly to how well the player plays.',
    },
    {
      word: 'LIMIT',
      color: 'var(--pink)',
      text: 'One ¥648 purchase can reward 200 alliance members with a gift chest. An alliance is the player\'s in-game team. The people who do not pay still scout and guard. Mr. Zhou spends ¥15,000 to ¥30,000 each month. Chen Wei\'s fighting cabinet is the contrast in the same visit: the next person has to beat him, and money cannot take the machine. Players who do not pay still need a useful way forward through time, planning, leadership, working together, and skill. Show the cost, and let people limit their spending. Money should not decide every fight.',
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
