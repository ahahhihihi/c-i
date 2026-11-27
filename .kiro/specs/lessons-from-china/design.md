# Design Document

## Overview

"Lessons from China" is a clean-slate content rebuild of the existing interactive museum. The Phaser platform, hall geometry, game mechanics, wallet, claw odds, and answer/audio pipeline stay exactly as they are. Every visitor-visible string is rewritten so the whole visit argues three lessons the author brought back from China, told in first person.

Final lesson titles (these are the wing labels):

- **Lesson 1 — GO WHERE THE PLAYERS ARE.** Evidence: Alex (Honor of Kings lives inside WeChat), Developer Zhang (his players were already on Steam), the token tray (the arcade's best advert was a sound). Cabinet: Battle Arena. Wing: `skill`.
- **Lesson 2 — NAME YOUR PRICE, THEN KEEP IT.** Evidence: Xiao Mei (the claw prices the almost-win, QR pay removes friction), Mr. Zhou (priced power, paid monthly), Manager Liu (the payout is a setting the owner picks). Playable proof: the Claw Machine and Frontier. Wing: `speed`.
- **Lesson 3 — LET THEM OWN SOMETHING.** Evidence: Yuki (characters and resellable gear stay hers), Zhang Ming (his son owns every marble and ticket), Chen Wei (his skill is the one thing money can't take). Cabinet: Lost Realm. Wing: `time`.

The Backstage becomes "the rules and the door": the 18-month ISBN wait, the disclosed claw payout odds, and the Steam Global path that needs no Chinese license. The exit conclusion becomes "What I'd take back": the three lessons plus the Steam door.

This document's bulk is final, paste-ready copy for every surface, organized so tasks.md can be mechanical. Copy blocks are labeled **C-01 … C-33** and design decisions **D1 … D9**.

## Architecture

### What changes and what does not

```mermaid
flowchart LR
    subgraph Data["Content data (rewritten)"]
        D1[src/data/dialogues.ts<br/>22 answers, same ids]
        D2[src/data/museum.ts<br/>wings, exhibits, conclusion]
    end
    subgraph Scenes["Scene strings (edited in place)"]
        S1[BattleScene.ts<br/>INTRO + debrief]
        S2[RealmScene.ts<br/>INTRO + debrief]
        S3[FrontierScene.ts<br/>INTRO + debrief]
        S4[ClawScene.ts<br/>summary + labels]
        S5[ArcadeScene.ts<br/>kickers, wall labels, receipt]
        S6[ui/modals.ts<br/>one shared header]
    end
    subgraph Tools["Pipelines (regenerated/updated)"]
        T1[tools/export-lines.mjs<br/>unchanged code]
        T2[tools/make-voices.py<br/>unchanged code]
        T3[tools/export-notebooklm.mjs<br/>hardcoded strings updated]
        T4[audio/notebooklm/HOW-TO.md<br/>prompts updated]
        T5[tools/check-content.mjs<br/>NEW: correctness checker]
    end
    D1 --> T1 --> T2 --> audio1[audio/&lt;answer-id&gt;.mp3 × 22]
    D1 --> S1 & S2 & S3 & S4
    D2 --> S5
    D1 & D2 --> T3 --> T4
    D1 & D2 & Scenes --> T5
```

| File | Change |
|---|---|
| `src/data/dialogues.ts` | Rewrite all 22 answers/questions/takeaways. Keep `Answer`, `NPCData`, `NPCS`, `answer()`, `speakerOf()`, all 22 ids, per-NPC counts. Drop the optional `codes` field from every answer (research scaffolding, and it renders as UI tags). |
| `src/data/museum.ts` | Rewrite content of every export. Keep every exported name and the `Wing` interface. `NPC_PLACES` gets new coordinates for 3 NPCs. |
| `src/scenes/ArcadeScene.ts` | Edit hardcoded kicker/label/receipt/conclusion strings. Four tiny layout adjustments (D6). No logic changes. |
| `src/scenes/BattleScene.ts` | Edit `INTRO` fields and the debrief `felt`/`finding` blocks only. Mechanics untouched. |
| `src/scenes/RealmScene.ts` | Edit `INTRO` fields and the two debrief `felt` strings + `finding().point`. |
| `src/scenes/FrontierScene.ts` | Edit `INTRO` fields and the debrief `felt`/`finding` blocks. |
| `src/scenes/ClawScene.ts` | Edit the summary modal strings (kicker, felt, point) and the "how it works" footnote. Mechanics untouched. |
| `src/ui/modals.ts` | One string: the shared debrief evidence header. |
| `index.html` | One string: `<title>`. |
| `tools/export-notebooklm.mjs` | Update hardcoded intro/heading strings to the new framing. Structure and wing-id conditionals unchanged. |
| `audio/notebooklm/HOW-TO.md` | Update the seven guide prompts. File names (`guide-skill.mp3` etc.) unchanged. |
| `tools/export-lines.mjs`, `tools/make-voices.py` | No code changes. Re-run after content rewrite. |
| `tools/check-content.mjs` | **New file.** Encodes the Correctness Properties as executable checks. |
| `src/wallet.ts`, `src/speech.ts`, `src/audio.ts`, `src/sims.ts`, `src/scenes/*/art.ts`, `src/scenes/hub/art.ts`, `src/scenes/realm/*`, `src/scenes/frontier/*`, `src/scenes/battle/*` | No changes. |

### Design decisions

**D1 — Wing ids stay `skill` / `time` / `speed`.** Only labels, words, headlines, and NPC placement change. Confirmed ripple, all safe:

- `ArcadeScene.guideId()` maps wing id → `guide-skill` / `guide-time` / `guide-speed` / `guide-backstage` audio clips. Ids unchanged, so guide lookups keep working. Guide *content* changes via the HOW-TO prompts, not file names.
- `ArcadeScene.buildFacades()` keys `VENUES[key]` with `w.id as 'skill' | 'time' | 'speed'` and builds station ids `venue-${key}`. Unchanged.
- `hub/art.ts` paints facades where `w.id === 'skill' || 'time' || 'speed'`. Unchanged.
- `export-notebooklm.mjs` groups NPCs by `NPC_PLACES` wing and has per-id exhibit conditionals. It reads everything dynamically, so the NPC moves flow through with no code change.
- `museum.ts` `CONCLUSION.points` is a free-form array; the modal maps over it. Row count stays 4.

**D2 — Lesson-to-wing mapping is forced by the cabinets, and it is not sequential.** L1 = `skill` (Battle Arena at x1270), L3 = `time` (Lost Realm at x2280), L2 = `speed` (Claw at x2990, Frontier at x3160). The visitor walks L1 → L3 → L2. This is accepted: the lessons are standalone, each wing presents itself fully (tag `LESSON n` + lesson title + headline), the entrance teaser lists them in walking order, and the conclusion wall presents them in numbered order 1, 2, 3 + the door. Moving cabinets to re-sequence would be platform work, which is out of scope.

**D3 — Wing accents unchanged.** `skill` gold, `time` violet, `speed` pink, `backstage` teal. NPC name-tag borders and floor glows key off wing accent automatically, so moved NPCs (Chen Wei → time, Manager Liu → speed) pick up their new wing's color with no extra work. Cabinet colors are independent and unchanged.

**D4 — NPC placement: Manager Liu moves into the L2 wing; Developer Zhang stays backstage.** Final placement (rationale and coordinates in C-33):

- L1 `skill`: Alex (unchanged).
- L2 `speed`: Xiao Mei, Mr. Zhou (unchanged) + Manager Liu (moved from backstage).
- L3 `time`: Yuki, Zhang Ming (unchanged) + Chen Wei (moved from skill).
- Backstage: Developer Zhang (stays). His story *is* the rules-and-the-door story (license, Steam), so he stands by the license wall as the one living voice of the Backstage. The token tray stays backstage as an exhibit quoting `manager-liu-3`, which is also Lesson 1 evidence ("pull comes built in"). Manager Liu's payout-setting answer (`manager-liu-2`) is quoted by the claw summary in the L2 wing, so his presence there backs both playable proofs of Lesson 2.

**D5 — Exhibit constants keep their names.** `BUY_A_WIN` is reframed conceptually from "can you buy a win?" to "why does everyone play the same game?" (L1: pull). `PRICE_OF_A_MINUTE` is reframed from "how long does one yuan last?" to "what do you get to keep?" (L3: ownership). Constant names, HTML structure, and the figures inside stay, so no importer changes.

**D6 — Four small rendering adjustments in ArcadeScene.ts** (text-adjacent, no new components):

1. `buildWingSigns`: wall-word font size becomes length-aware (`w.word.length > 14 ? 30 : 44`), because lesson titles are longer than the old one-word walls. Longest title is 29 chars ≈ 480 px at size 30; wings are 880 px wide.
2. `buildEntrance`: teaser x-positions widen from `cx - 150 + i * 150` to `cx - 230 + i * 230` (x = 70, 300, 530) so the longer teaser lines (≤ 29 chars ≈ 210 px) don't overlap. Rightmost teaser ends ≈ x 635, inside the entrance span (0–760).
3. `buildHud` minimap: segment labels use `w.tag` always (was `w.word || w.tag`), so long lesson titles never enter the minimap. Tags become `LESSON 1/2/3` (see C-02).
4. Facade exhibit kicker template drops the word: `` `${w.tag} · A REAL ARCADE` `` (was `` `${w.tag} · ${w.word} · A REAL ARCADE` ``), and the location bar drops it too: `` `${wing.tag} · ${wing.venue.name.toUpperCase()}` `` for venue wings. Prevents 50+ char kickers/location strings.

**D7 — Numbers policy.** Interview answers spell their numbers as words ("fifty", "eighteen months") the way people speak; exhibits keep digit forms (¥648, 18 months). Every number, spelled or digit, must be a Fieldwork_Figure or derived only from Fieldwork_Figures (full whitelist in Data Models). Scene debrief templates keep referencing live mechanic constants (`SKIN_PRICE` 88, `SKIN_PCT` 17, `ALLY_PRICE` 648, wallet totals): those describe the game the visitor just played, and Req 4.3 forbids changing mechanics. The figure checker (Property 1) covers the two data files; scene templates are covered by the banned-pattern checker and code review.

**D8 — REAL_SPEND is unchanged.** Its five rows are already whitelisted figures in the right voice.

**D9 — Audio guide file names unchanged.** `guide-intro`, `guide-skill`, `guide-time`, `guide-speed`, `guide-backstage`, `guide-outro`, `guide`. Only the NotebookLM prompts and `source.md` content change, so `speech.hasClip()` and the guide button behave exactly as before.

## Components and Interfaces

### Component map

| Surface | Lives in | Copy block |
|---|---|---|
| Entrance wall (title, kicker, thesis, teaser, how) | `museum.ts` `ENTRANCE` | C-01 |
| Wing signs (tag, word, headline, venue, pair) | `museum.ts` `WINGS` | C-02 |
| Venue cards ×3 | `museum.ts` `VENUES` | C-03 |
| "Why everyone plays" exhibit (was buy-a-win) | `museum.ts` `BUY_A_WIN` + ArcadeScene station | C-04, C-21 |
| "What do you get to keep" exhibit (was price-of-a-minute) | `museum.ts` `PRICE_OF_A_MINUTE` + ArcadeScene station | C-05, C-22 |
| License wall | `museum.ts` `LICENSE_WALL` + ArcadeScene station | C-06, C-23 |
| Token tray | `museum.ts` `TOKEN_TRAY` + ArcadeScene station | C-07, C-24 |
| Game-made-from notes | `museum.ts` `DESIGN_NOTES` | C-08 |
| Conclusion wall + modal | `museum.ts` `CONCLUSION` + ArcadeScene rows | C-09, C-25 |
| Receipt | ArcadeScene `showReceipt` (+ unchanged `REAL_SPEND`) | C-26 |
| Entrance map exhibit, goodbye modal, page title | ArcadeScene, `index.html` | C-27, C-28, C-29 |
| 22 interview answers | `dialogues.ts` | C-10 … C-17 |
| Game intro cards ×3 | Battle/Realm/Frontier `INTRO` | C-18 |
| Game debriefs ×3 + claw summary | 4 scene files | C-19, C-20, C-30, C-31 |
| Shared debrief header | `ui/modals.ts` | C-32 |
| NPC coordinates | `museum.ts` `NPC_PLACES` | C-33 |

---

### C-01 — `ENTRANCE` (museum.ts)

```ts
export const ENTRANCE = {
  title: 'THREE LESSONS\nFROM CHINA',
  kicker: 'WHAT I BROUGHT BACK FROM CHINA\'S ARCADES',
  thesis: 'I went to China to watch people pay for games. I came back with three lessons, and I built this arcade so you can walk through them. Everything on these walls is something I saw or heard myself.',
  teaser: [
    { word: 'PLAYERS', color: 0xffb347, line: 'go where the players are' },
    { word: 'OWN IT', color: 0xa47bff, line: 'let them own something' },
    { word: 'PRICE', color: 0xff4fd8, line: 'name your price, then keep it' },
  ],
  how: 'Walk to the right. Press E at anything that glows. Play the cabinets, talk to the people I met, and pick up your receipt on the way out.',
};
```

Teaser order is walking order: L1 (skill/gold), L3 (time/violet), L2 (speed/pink). Teaser x-positions change per D6.2.

### C-02 — `WINGS` (museum.ts)

Only `tag`, `word`, `headline` change (and nothing else). Ids, x-ranges, accents, colors, venues, pairs unchanged.

```ts
{ id: 'skill', tag: 'LESSON 1', word: 'GO WHERE THE PLAYERS ARE',
  headline: 'The biggest game in China got there by moving into the app everyone already uses.' },
{ id: 'time', tag: 'LESSON 3', word: 'LET THEM OWN SOMETHING',
  headline: 'When a game keeps your story and your things, people come back for years.' },
{ id: 'speed', tag: 'LESSON 2', word: 'NAME YOUR PRICE, THEN KEEP IT',
  headline: 'The odds are a setting, the price is a decision, and paying takes one tap.' },
{ id: 'backstage', tag: 'BACKSTAGE', word: 'RULES',
  headline: 'The owner sets the odds, the license takes 18 months, and Steam is the door out.' },
```

`entrance` and `exit` entries are unchanged (`tag` only, no word/headline).

### C-03 — `VENUES` (museum.ts)

Kickers, descriptions, and the fourth stat of each card change. Structure (`venueCard` helper, stat rows) unchanged.

```ts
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
  'A loud arcade under People\'s Square metro station, full of claw machines and dance games. Every machine has a QR code on the glass, so paying takes one scan and no thinking. The crowd comes straight off the trains.', [
    ['AVERAGE SPEND', '≈ ¥105', true], ['MACHINES', 'Claw machines, dance games'],
    ['HOW YOU PAY', 'Scan a WeChat QR code'], ['¥6 GETS YOU', 'Two tries'],
  ]),
```

(The old "5 to 25 minutes" and "15 to 30 seconds" stats were not Fieldwork_Figures; they are replaced by whitelisted ones: one token lasting 20 minutes comes from `chen-wei-2`.)

### C-04 — `BUY_A_WIN` (museum.ts) — reframed as the Lesson 1 exhibit

Constant name and `.compare` table structure kept. New content:

```html
<table class="compare">
  <thead><tr><th></th><th>Fighting games<br><small>at Street Jiliehuo</small></th><th>Honor of Kings<br><small>on the phone</small></th></tr></thead>
  <tbody>
    <tr><td>Who brings the players in</td><td>The regulars. You go where the good players are, and a coin on the glass calls your turn.</td><td>WeChat. Add a friend and the first question is your rank in Kings.</td></tr>
    <tr><td>What money gets you</td><td>A turn. Nothing else.</td><td>Skins. The best ones make your moves come out a little faster.</td></tr>
    <tr><td>What keeps you playing</td><td>The line of coins behind yours.</td><td>You win about half the time, so a lost star always feels one game away.</td></tr>
  </tbody>
</table>
<p class="exhibit-point">The arcade's pull is the players. The phone game's pull is the app everyone already has. Either way, the game goes to the players, not the other way around.</p>
```

### C-05 — `PRICE_OF_A_MINUTE` (museum.ts) — reframed as the Lesson 3 exhibit

Constant name and bar markup kept. New content:

```html
<p>Spend money in three places, then ask what is still yours afterwards.</p>
<div class="bars">
  <div class="bar-row"><span class="bar-label">Marble pusher</span><span class="bar" style="--w:100%;--c:var(--violet)"></span><span class="bar-val">¥20 → 45 min</span></div>
  <div class="bar-row"><span class="bar-label">Claw machine</span><span class="bar" style="--w:7%;--c:var(--pink)"></span><span class="bar-val">¥100 → 15 min</span></div>
</div>
<p class="bar-note">One yuan lasts about 2 minutes 15 seconds on the marble pusher. At the claw machine it lasts about 9 seconds. And when the time is up, the arcade keeps nothing of yours and you keep nothing of its.</p>
<h4>Phone games answer the same question</h4>
<p><strong>RPGs keep things for you.</strong> A ¥30 monthly pass, small daily tasks, and your story, your characters and your gear are still there years later. Yuki calls her ¥8,000 of gear saving, because she can sell it again.</p>
<p><strong>Strategy games sell the wait back to you.</strong> Packs cost ¥648, and top players spend ¥15,000 to 100,000 a month on speed. When the money is gone, nothing is yours but the bill.</p>
<p class="exhibit-point">An arcade forgets you when your credits run out. A game that keeps your things gives people a reason to stay for years.</p>
```

("2 minutes 15 seconds", "9 seconds" are derived only from ¥20→45 min and ¥100→15 min. "¥15,000 to 100,000 a month" was in the pre-rebuild exhibit.)

### C-06 — `LICENSE_WALL` (museum.ts)

```html
<p>To sell a game in China, the maker needs a license from the government. The license is called an ISBN, and the wait is real.</p>
<div class="timeline">
  <div class="tl-row"><span class="tl-label">Money left for a team of 5</span><span class="tl-bar" style="--w:40%;--c:var(--teal)">12 months</span></div>
  <div class="tl-row"><span class="tl-label">Waiting for the license</span><span class="tl-bar" style="--w:60%;--c:var(--red)">up to 18 months</span></div>
</div>
<p>So small teams sell on <strong>Steam</strong> instead. Steam asks for no Chinese license. Developer Zhang told me more than 75 percent of his players are in China, and the money comes in from outside. His players were already there. He just went to them.</p>
<p class="exhibit-point">The license wait can outlast a small team's money. Steam is the door around it.</p>
```

### C-07 — `TOKEN_TRAY` (museum.ts)

The quote must be an exact substring of the rewritten `manager-liu-3` answer (Req 4.2). It is.

```html
<p>“Fifty brass tokens hitting a metal tray, and every head on the floor turned. That sound was the best advert we ever had, and QR codes killed it.”</p>
<p class="debrief-who">MANAGER LIU · LOOKS AFTER THE MACHINES</p>
<p class="exhibit-point">Scanning to pay saved the arcade money, and it silenced the sound that pulled people across the floor. The best advert was built into the product.</p>
```

### C-08 — `DESIGN_NOTES` (museum.ts)

```ts
battle: 'I built this one from what Alex told me about Honor of Kings. The skin you can buy really does make you faster, and the ladder keeps your stars between matches.',
realm: 'I built this one from what Yuki told me. Your story pages and your best time stay saved on this machine between visits.',
frontier: 'I built this one from what Mr. Zhou and Xiao Mei told me. Every wait has a price, and paying takes one tap.',
```

### C-09 — `CONCLUSION` (museum.ts) — "What I'd take back"

```ts
export const CONCLUSION = {
  title: 'What I\'d take back',
  points: [
    { word: 'PLAYERS', color: 'var(--gold)', text: 'Go where the players are. Honor of Kings moved into WeChat, where everyone\'s friends already were, and became the game you meet people through. Developer Zhang sells to Chinese players through Steam, because that is where they already buy games. Even the arcade\'s best advert was a sound built into the product. Pull comes built in, not bought.' },
    { word: 'PRICE', color: 'var(--pink)', text: 'Name your price, then keep it. The claw machine\'s odds are a setting the owner picks, one win in 18 tries, and the price on the glass does not flinch. Xiao Mei paid ¥100 for a ¥15 toy because the machine sells the almost-win. Mr. Zhou pays ¥15,000 to 30,000 a month because the game priced power and held the line.' },
    { word: 'OWN IT', color: 'var(--violet)', text: 'Let them own something. Yuki keeps characters she loves and gear she can sell again. Zhang Ming\'s son keeps every marble and ticket he wins. Chen Wei owns something nobody can buy: his skill, and the machine for as long as he keeps winning. Things that last keep people.' },
    { word: 'THE DOOR', color: 'var(--teal)', text: 'A Chinese license can take 18 months, and a small team\'s money lasts 12. But Chinese players can be reached without one, through Steam Global. More than 75 percent of Developer Zhang\'s players are in China. If I were shipping a game there tomorrow, that is the door I would walk through.' },
  ],
};
```

`REAL_SPEND` stays exactly as it is (D8).

### C-10 … C-17 — `dialogues.ts`: all 22 answers

Rules applied to every answer: first-person speech by the named person; questions rewritten to match (Req 3.5); numbers spelled as words and only from Fieldwork_Figures; no lesson name or label stated (Req 1.8); `codes` field removed. Roles and NPC order unchanged. Ids unchanged: chen-wei 3, xiao-mei 3, zhang-ming 2, mr-zhou 2, alex 3, yuki 3, manager-liu 3, dev-zhang 3.

**C-10 — Chen Wei** (role unchanged: `Plays fighting games at Street Jiliehuo`)

```ts
{ id: 'chen-wei-1',
  q: 'Why do you still play here instead of on your phone?',
  a: "These cabinets are old, but the buttons are Sanwa, and they answer the instant you touch them. When I land a combo here, it came out of my hands. A phone screen can't give me that, and no amount of money can buy it.",
  takeaway: 'What Chen Wei owns here is his skill. Nobody can buy their way past it.' },
{ id: 'chen-wei-2',
  q: 'What does a night here cost you?',
  a: "Fifty, maybe sixty yuan. If I'm winning, one token stretches to twenty minutes, because the winner stays on. You don't book a turn and you don't pay for one. You put your coin on the glass, and the machine is yours until someone takes it from you.",
  takeaway: 'The winner keeps the machine. A coin on the glass is the whole queue.' },
{ id: 'chen-wei-3',
  q: 'What do you make of games like Honor of Kings?',
  a: "Fast food. You log in, you buy a skin, you climb a ladder that resets. Here, when I win, the next guy has to beat me to move me. Nobody can pay to beat me. That's why this place is still full.",
  takeaway: "A fair fight is something money can't take away, and it keeps people coming back." },
```

**C-11 — Xiao Mei** (role unchanged: `Visitor at Fengyun Zaiqi`)

```ts
{ id: 'xiao-mei-1',
  q: 'You spent a hundred yuan on a fifteen yuan toy. Was it worth it?',
  a: "We knew the toy was fifteen yuan online. We spent a hundred anyway. It was those few seconds when the claw lifts it and it wobbles and you can't breathe. We weren't buying the toy. We were buying that wobble.",
  takeaway: 'The almost-win is the product. The toy is the excuse.' },
{ id: 'xiao-mei-2',
  q: 'How do you pay for the machines?',
  a: "You scan the code on the glass with WeChat. Six yuan, two tries. No coins, no bills, nothing to count. You tap and the claw drops. It doesn't feel like money until you check your balance later.",
  takeaway: 'One-tap paying removes the moment where you might stop.' },
{ id: 'xiao-mei-3',
  q: 'Why the claw machines and not the fighting games?',
  a: 'The fighting games scare me. Everyone smashes buttons and nobody tells you the rules. The claw machine explains itself in one look. Move, drop, maybe win. Anyone can start right away, so everyone does.',
  takeaway: "A game that explains itself at a glance gets everyone's money." },
```

**C-12 — Zhang Ming** (role unchanged: `Parent at Castle in the Sky`)

```ts
{ id: 'zhang-ming-1',
  q: 'What do you buy when you come here?',
  a: "Twenty yuan gets him two hundred steel marbles for the pusher machines, and that lasts us forty-five minutes. Every marble that drops, he won it himself. He counts them, he carries the tub around, and he won't let me touch them.",
  takeaway: 'The marbles are his. That is what the forty-five minutes is really made of.' },
{ id: 'zhang-ming-2',
  q: 'Why here and not games on the phone?',
  a: 'At home he asks for the games with the little payments, and those never end. Here I spend sixty-seven yuan and I watch where every coin goes. He runs, he grabs, he saves his paper tickets for weeks to trade for a two-yuan eraser. He treats those tickets like treasure.',
  takeaway: 'He owns the tickets and the marbles. I own the limit. We both leave happy.' },
```

**C-13 — Mr. Zhou** (role unchanged: `Spends ¥15,000 to 30,000 a month on a strategy game`)

```ts
{ id: 'mr-zhou-1',
  q: 'How much do you spend on your strategy game?',
  a: 'Fifteen to thirty thousand yuan a month. In the big castle fights, the top men in my alliance have spent a hundred thousand. My hands are too slow for the fighting games. Money is what I have. Here, money buys a faster army, more land, and a seat at the table.',
  takeaway: 'The game priced power, and he pays the price without blinking.' },
{ id: 'mr-zhou-2',
  q: 'What happens when you buy a pack?',
  a: "I buy a six-hundred-forty-eight yuan pack and all two hundred people in my alliance get a gift chest. The free players scout and guard for us. The spenders pay for everyone. It runs like a company, and I'm one of the owners.",
  takeaway: 'One payer keeps two hundred free players in the game.' },
```

**C-14 — Alex** (role unchanged: `Plays Honor of Kings`)

```ts
{ id: 'alex-1',
  q: 'Why does everyone you know play Honor of Kings?',
  a: "Because it lives inside WeChat, and WeChat is where everyone already is. You add somebody, and within a day they ask your rank in Kings. You don't go find this game. It's already in your pocket, sitting next to your friends.",
  takeaway: 'The game moved into the app where the players already were.' },
{ id: 'alex-2',
  q: 'Do skins actually matter?',
  a: "They sell them as looks. On paper, one adds about ten attack. But the expensive ones feel different. Han Xin's Street Haunter comes out faster, the moves flow better. You're paying for a small edge, everyone knows it, and everyone pretends it's just a look.",
  takeaway: 'The edge is real, small, and sold as a costume.' },
{ id: 'alex-3',
  q: 'What keeps you playing at night?',
  a: "The matchmaking keeps you winning about half the time. Lose twice and you're annoyed, and you can't sleep on a lost star. So you tell yourself one more. Then it's 2 AM, and you're still chasing the rank you had at dinner.",
  takeaway: 'Win half, lose half: every loss feels one game away from fixed.' },
```

**C-15 — Yuki** (role unchanged: `Plays Genshin Impact and Fantasy Westward Journey`)

```ts
{ id: 'yuki-1',
  q: 'Why do you spend money on Genshin Impact?',
  a: "Because I love the characters. HoYoverse spends six weeks on one character's music and story, so by the day they arrive I already know them and I already want them. Weak or strong in a fight doesn't matter. They're mine, they're in my party, and they stay.",
  takeaway: 'She pays for characters she loves, and they stay hers.' },
{ id: 'yuki-2',
  q: 'And Fantasy Westward Journey?',
  a: "That one is a market. I bought gear on NetEase's trading site for eight thousand yuan, and I call it saving. Two years from now I can sell it again. It holds its value better than some things in my closet.",
  takeaway: 'Her gear keeps its value because she can sell it later.' },
{ id: 'yuki-3',
  q: 'What do arcades get wrong for you?',
  a: 'Nothing stays with you. Your credits end and the machine forgets you existed. I want a world that keeps my story and my things for years. The games I pay for are the ones that remember me.',
  takeaway: 'Games that remember the player are the games she pays.' },
```

**C-16 — Manager Liu** (role unchanged: `Looks after the machines at a Shanghai arcade`)

```ts
{ id: 'manager-liu-1',
  q: 'Do the old fighting cabinets still earn?',
  a: "Barely. A good player sits on Street Fighter for an hour on three tokens. We keep them because they make the floor look and sound like a real arcade. They set the mood, and the mood brings people in.",
  takeaway: 'The old machines earn almost nothing. They stay because they set the mood.' },
{ id: 'manager-liu-2',
  q: 'How does a claw machine decide who wins?',
  a: "I decide. There's a payout setting inside, and the technician picks the number. Say one win in eighteen tries. The claw grabs at full strength, and at the top the strength drops by half, so the toy slips. When the count comes around, the claw holds all the way down.",
  takeaway: 'The win rate is a number the owner chooses.' },
{ id: 'manager-liu-3',
  q: 'Has scan-to-pay changed the floor?',
  a: 'It saved us money. Less cash, less stealing, fewer staff. But we lost the sound. Fifty brass tokens hitting a metal tray, and every head on the floor turned. That sound was the best advert we ever had, and QR codes killed it.',
  takeaway: 'The tray was the advert. The QR code saved money and silenced it.' },
```

**C-17 — Developer Zhang** (role unchanged: `Makes small games in Shanghai`)

```ts
{ id: 'dev-zhang-1',
  q: 'What is the hardest part of selling a game in China?',
  a: 'The license. Before you sell anything, you need an ISBN from the government, and they check everything. It can take eighteen months. My team is five people with money for twelve. You can run out of road waiting for permission.',
  takeaway: "The license wait can be longer than a small team's money." },
{ id: 'dev-zhang-2',
  q: 'So how do you sell your games?',
  a: "Steam. It sells worldwide and asks for no Chinese license. More than seventy-five percent of my players are in China, and the money comes in from outside. My players were already on Steam. I didn't find them. I just went where they were.",
  takeaway: 'His players were already on Steam. He went to them, no license needed.' },
{ id: 'dev-zhang-3',
  q: 'Where does AI actually help you?',
  a: "Drafts and translation, mostly. It saves us maybe forty percent of the time on that work. It can't tell you if a fight feels fair, and it can't make a character someone loves. And the investors now ask only one thing: how does it keep selling every week.",
  takeaway: 'AI saves time on drafts. Judgement and characters are still on us.' },
```

### C-18 — Game intro cards (BattleScene.ts, RealmScene.ts, FrontierScene.ts `INTRO`)

Only `realWorld` and `pitch` change; `number`, `genre`, `title`, `controls`, `goal`, `accent` unchanged.

**Battle Arena** (L1 cabinet):

```ts
realWorld: 'Based on Honor of Kings, the game that lives inside WeChat',
pitch: 'Walk one lane with your minions. Last-hit enemy minions for gold, break the red tower, take a star for your rank. This is the game that moved into WeChat, where the players already were.',
```

**Lost Realm** (L3 cabinet):

```ts
realWorld: 'Based on Genshin Impact and Fantasy Westward Journey, where what you buy stays yours',
pitch: "Find three pieces of a lonely guardian's heart and learn its story. This game saves your pages and your best time. What you earn here stays yours.",
```

**Frontier** (L2 cabinet):

```ts
realWorld: 'Based on Rise of Kingdoms and the strategy games where the price of power holds',
pitch: 'Build a town and keep it safe through three raids. Every timer has a pink button that skips the wait for a price, and nothing will ever ask if you are sure.',
```

### C-19 — Battle debrief (BattleScene.ts, around line 1260)

Quote ids unchanged: win → `alex-2`, lose → `alex-3` (Alex is the L1 evidence interviewee). `who` line unchanged: `'ALEX · HONOR OF KINGS PLAYER'`.

```ts
let felt = won
  ? `You broke their tower in ${time} and won a star. `
  : `Your tower fell after ${time}, and you lost a star. `;
if (won) {
  felt += hasSkin
    ? `The RMB ${SKIN_PRICE} skin was sold as a look, but it made your attacks ${SKIN_PCT} percent faster. That is about ${extra} extra hits you got this match.`
    : `You did not buy the RMB ${SKIN_PRICE} skin. The shop sells it as a look, but it makes attacks ${SKIN_PCT} percent faster.`;
} else {
  felt += hasSkin
    ? `Your RMB ${SKIN_PRICE} skin made your attacks ${SKIN_PCT} percent faster, and it was sold as a look. `
    : `You skipped the RMB ${SKIN_PRICE} skin, which makes attacks ${SKIN_PCT} percent faster. `;
  felt += `It is now ${clockText(ladder.matches)}, and the star you lost is one match away.`;
}

const finding = won
  ? { quote: answer('alex-2').a,
      who: 'ALEX · HONOR OF KINGS PLAYER',
      point: `<b>The skin did what Alex said it does.</b> A small paid edge, sold as a look. And the game sells it to millions because everyone they know is already inside, asking about rank.` }
  : { quote: answer('alex-3').a,
      who: 'ALEX · HONOR OF KINGS PLAYER',
      point: `<b>The ladder is built to keep you.</b> Alex chases his rank until 2 AM, and he stays because all his friends are already there. The game never has to find players. It lives where they are.` };
```

### C-20 — Realm debrief (RealmScene.ts)

Quote id unchanged: `yuki-3` (L3 evidence). `who` stays `${yuki.name} · ${yuki.role}`.

`finding().point` becomes:

```ts
point: 'An arcade forgets you when your credits run out. This one saved your pages, and the games Yuki pays for keep her story and her gear for years. What players own is what brings them back.',
```

Early-exit `felt` (one word changed: "remember you next time"):

```ts
felt: `You found ${n} of 3 heart pieces${this.deaths ? ` and fell ${this.deaths} time${this.deaths === 1 ? '' : 's'}` : ''}. The game saved your ${pages} story page${pages === 1 ? '' : 's'}, so Elder Chen will remember you next time. An arcade machine would have sent you back to zero.`,
```

Win `felt`:

```ts
let felt = `You freed Yue in ${fmtTime(this.elapsed)}${this.newBest ? '. That is your best time yet' : best !== null ? `. Your best time is ${fmtTime(best)}` : ''}. `;
felt += `The game saved ${pages} of ${PAGES.length} story pages on this machine${returning ? ', together with the ones from your last visit' : ''}.`;
if (this.wishSpent > 0) felt += ` You spent RMB ${this.wishSpent} on a wish. It changed how you looked, and nothing more.`;
```

### C-21 — ArcadeScene: the "why everyone plays" station (skill wing)

Wall label `'CAN YOU BUY A WIN?'` → `'WHY DOES EVERYONE PLAY?'`. The two mini rows change from `ARCADE/NO` and `PHONE/SORT OF` to `ARCADE/THE CROWD` (teal) and `PHONE/WECHAT` (red, keeps the pulse). Station definition:

```ts
{ id: 'buy-a-win', kind: 'exhibit', wing: 'skill', x: 1520, y: 330, px: 1520, py: 124, verb: 'Read', name: 'Why everyone plays',
  use: () => showExhibit({ kicker: 'LESSON 1 · WHAT I FOUND', title: 'Why does everyone play the same game?', accent: 'gold',
    tabs: [{ id: 'baw', label: 'The pull', content: BUY_A_WIN }], onClose: () => this.markVisited('buy-a-win') }) }
```

(Station id `buy-a-win` keeps its name so visited-state keys stay stable.)

### C-22 — ArcadeScene: the marble pusher station (time wing)

Wall label `'HOW LONG DOES ¥1 LAST?'` → `'WHAT DO YOU GET TO KEEP?'`. Exhibit call:

```ts
showExhibit({ kicker: 'LESSON 3 · WHAT I FOUND', title: 'What do you get to keep?', accent: 'violet',
  tabs: [{ id: 'pom', label: 'What stays', content: PRICE_OF_A_MINUTE }], onClose: () => this.markVisited('marbles') })
```

Everything else on the station (verb `'Drop marbles in'`, name `'the pusher'`, the 45:00 counter) is unchanged.

### C-23 — ArcadeScene: the license wall station (backstage)

Wall label `'WAITING FOR A LICENSE'` and the animated bars are unchanged. Exhibit call:

```ts
showExhibit({ kicker: 'BACKSTAGE · THE DOOR', title: 'Waiting for a license', accent: 'teal',
  tabs: [{ id: 'lic', label: 'The license wait', content: LICENSE_WALL }], onClose: () => this.markVisited('license') })
```

### C-24 — ArcadeScene: the token tray station (backstage)

Wall labels `'LISTEN'` and `'THE SOUND ARCADES\nLOST TO QR CODES'` unchanged. Exhibit call:

```ts
showExhibit({ kicker: 'BACKSTAGE · THE RULES', title: 'Fifty tokens in a tray', accent: 'teal',
  tabs: [{ id: 'tt', label: 'Manager Liu', content: TOKEN_TRAY }], onClose: () => this.markVisited('tray') })
```

### C-25 — ArcadeScene: conclusion wall + modal

Wall title label `'WHAT EACH PLACE SELLS'` → `'WHAT I\'D TAKE BACK'`. The four wall rows become:

```ts
const rows: [string, string, string][] = [
  ['PLAYERS', 'go where the players are', HEX.amber],
  ['PRICE', 'name your price, keep it', HEX.pink],
  ['OWN IT', 'let them own something', HEX.violet],
  ['THE DOOR', 'Steam needs no license', HEX.teal],
];
```

Station: `verb: 'Read', name: 'what I\'d take back'`. Modal: `kicker: 'WHAT I\'D TAKE BACK', title: CONCLUSION.title` (the new title from C-09).

### C-26 — ArcadeScene: receipt framing (`showReceipt`)

Only framing strings change; wallet logic, grouping, the per-minute math, and `REAL_SPEND` are untouched.

- `r-head`: `LESSONS FROM CHINA` (small line unchanged: `SHANGHAI · NANJING · ${date}`).
- Section: `WHAT YOU SPENT (PLAY MONEY)` (was `... (PRETEND MONEY)`).
- Section: `WHAT THE PEOPLE I MET ACTUALLY SPEND` (was `WHAT REAL PLAYERS TOLD ME THEY SPEND`).
- Zhou note, total > 0: `` `Mr. Zhou told me he spends at least ¥15,000 a month. At that rate, he burns through your ¥${total.toLocaleString()} in about ${mins < 90 ? `${Math.max(1, Math.round(mins))} minutes` : `${(mins / 60).toFixed(1)} hours`}.` `` ; zero spend: `'Mr. Zhou told me he spends at least ¥15,000 a month. That is about ¥21 every hour, day and night.'` (¥21 is derived: 15,000 ÷ 30 ÷ 24 ≈ 20.8.)
- Receipt modal action label `'What I found'` → `'What I\'d take back'`.
- `YOUR VISIT` section, visit counts line, barcode, and `THANK YOU FOR PLAYING` unchanged.

### C-27 — ArcadeScene: entrance map exhibit

```ts
use: () => showExhibit({ kicker: '3 ARCADES · 2 CITIES', title: 'Where I went', accent: 'gold', ... })
```

(Kicker drops "8 PEOPLE", an interview count, per Req 3.4. Wall label `WHERE I WENT` and pins unchanged.)

### C-28 — ArcadeScene: goodbye modal (`showGoodbye`)

```ts
showModal({
  kicker: 'THANK YOU FOR VISITING', title: 'Three lessons from China', accent: 'teal',
  body: `<p>${ENTRANCE.thesis}</p>
    <p>Every quote and every number here comes from people I met and places I stood, in Shanghai and Nanjing.</p>`,
  ...
```

### C-29 — `index.html`

```html
<title>Lessons from China · Games in China</title>
```

### C-30 — Frontier debrief (FrontierScene.ts, around line 978)

Quote ids unchanged: `mr-zhou-2` (alliance pack), `xiao-mei-2` (3+ purchases), `mr-zhou-1` (otherwise). All L2 evidence interviewees.

```ts
let felt: string;
if (spent > 0) {
  felt = `You spent ¥${spent} in ${this.purchases} tap${this.purchases > 1 ? 's' : ''}`
    + (skipped > 0 ? ` and skipped ${skipped} seconds of waiting.` : '.')
    + (this.allyBought ? ` The alliance pack alone was ¥${ALLY_PRICE}.` : '')
    + ' Nothing asked "are you sure?", so the wait was gone before you felt the cost.';
} else {
  felt = `You paid nothing and waited ${waited} seconds for buildings and workers. `
    + 'A pink price tag sat next to every timer the whole time.';
}

const zhou = 'MR. ZHOU · STRATEGY GAME PLAYER · SPENDS ¥15,000 TO ¥30,000 A MONTH';
let finding: { quote: string; who: string; point: string };
if (this.allyBought) {
  finding = { quote: answer('mr-zhou-2').a, who: zhou,
    point: `Your ¥${spent} is ${Math.max(1, Math.round(spent / 150))}% of his cheapest month. When he buys one pack, 200 free players get gifts and stay. The game named its price, and he keeps paying it.` };
} else if (this.purchases >= 3) {
  finding = { quote: answer('xiao-mei-2').a, who: 'XIAO MEI · PLAYS THE CLAW MACHINES AT FENGYUN ZAIQI',
    point: `Your ${this.purchases} one-tap payments added up to ¥${spent} in one short game. That is her QR code: paying so easy it doesn't feel like spending. Mr. Zhou spends ¥15,000 to ¥30,000 a month the same way, one pack at a time.` };
} else {
  const why = 'Mr. Zhou says money makes your army faster in these games. The timers are priced so that paying to skip them feels worth it.';
  finding = { quote: answer('mr-zhou-1').a, who: zhou,
    point: spent > 0 ? `Your ¥${spent} bought ${skipped} seconds. ${why}` : `You played without paying. ${why}` };
}
```

(The `spent / 150` percent is derived from ¥15,000. The old `zhou` string is uppercased to match the other debrief `who` lines; role facts unchanged.)

### C-31 — Claw summary (ClawScene.ts, `showSummary` around line 707)

Quotes unchanged: `xiao-mei-1`, `xiao-mei-2`, `manager-liu-2` (all L2 evidence). Who-lines unchanged.

- Kicker: `'LESSON 2 · THE CLAW'` (was `'WING C · THE CLAW'`). Also `setLocation('WING C · THE CLAW')` in `create()` → `setLocation('LESSON 2 · THE CLAW')`.
- Titles unchanged: `'You won the plush.'` / `'The claw kept your money.'`
- `felt` and `miss` unchanged (already compliant: ¥15, derived ratio, the machine was set to drop it).
- Point line:

```html
<p class="debrief-point"><b>The point:</b> the machine prices the almost-win, one tap at a time, and the owner picked the odds before you walked in. Xiao Mei paid ¥100 for a ¥15 toy doing exactly this.</p>
```

- "How it works" footnote: `'Real machines at Fengyun Zaiqi, Shanghai'` unchanged.
- Technician view labels (`'1 in 18'`, `'50%'`, `'Only try 18 holds on all the way...'`) unchanged: whitelisted figures describing the machine you just played.

### C-32 — `ui/modals.ts`: shared debrief evidence header

```html
<h4>What the people I met told me</h4>
```

(was `<h4>What I found in my research</h4>`. This one header serves all four debriefs.)

### C-33 — `NPC_PLACES` (museum.ts): final coordinates

Hall is 4400 px. Stations to avoid: facade cx = wing.x0 + 165 (skill 925, time 1805, speed 2685), cabinets 1270 / 2280 / 3160, buy-a-win screen 1520, marbles 2110, claw 2990, tray 3560, license 3750, conclusion 4133, kiosk 4205, door 4333.

```ts
export const NPC_PLACES: Record<string, { wing: WingId; x: number; y: number }> = {
  'alex':        { wing: 'skill', x: 1385, y: 418 },     // unchanged
  'dev-zhang':   { wing: 'backstage', x: 3905, y: 405 }, // unchanged: stays with the license wall
  'yuki':        { wing: 'time', x: 2420, y: 405 },      // unchanged
  'zhang-ming':  { wing: 'time', x: 1985, y: 392 },      // unchanged
  'chen-wei':    { wing: 'time', x: 1700, y: 400 },      // moved from skill 1110
  'xiao-mei':    { wing: 'speed', x: 2870, y: 410 },     // unchanged
  'mr-zhou':     { wing: 'speed', x: 3300, y: 398 },     // unchanged
  'manager-liu': { wing: 'speed', x: 2605, y: 402 },     // moved from backstage 3490
};
```

Clearance check (nearest station or NPC on each side, in px):

- `skill` (760–1640): facade 925 · Alex 1385 (115 from cabinet 1270, 135 from screen 1520). Dev Zhang's old slot 1110 left empty.
- `time` (1640–2520): Chen Wei 1700 (105 from facade 1805) · Zhang Ming 1985 (125 from marbles 2110) · cabinet 2280 · Yuki 2420 (140 from cabinet). All ≥ 105.
- `speed` (2520–3400): Manager Liu 2605 (85 from facade 2685, 85 from the wing divider at 2520) · Xiao Mei 2870 (120 from claw 2990) · cabinet 3160 · Mr. Zhou 3300 (140 from cabinet, 100 from wing edge). All ≥ 85.
- `backstage` (3400–3960): tray 3560 · license 3750 · Dev Zhang 3905 (155 from license, 55 from wing edge).

NPC hit boxes are 44 px wide; interaction is nearest-station-wins, so 85 px gaps cannot mis-target.

### Tools content changes

**`tools/export-notebooklm.mjs`** (structure untouched; only hardcoded strings):

- Document title: `# Lessons from China`.
- Intro paragraphs: `` `I went to China's arcades and came back with three lessons. ${M.ENTRANCE.thesis}` `` then `'The lessons are shown as a walk-through museum that looks like a neon arcade. It has three wings and a backstage area. Each wing pairs a real arcade with a kind of phone game.'`
- Wing headings `## ${w.tag}: ${w.word}` now render as e.g. `## LESSON 1: GO WHERE THE PLAYERS ARE` automatically.
- Exhibit headings: skill → `### Why does everyone play the same game?`; time → `### What do you get to keep?`; backstage → `### Waiting for a license` and `### Fifty tokens in a tray` (both unchanged).
- Conclusion heading: `## What I'd take back` (was `## What I found`).
- Spend heading: `## What the people I met actually spend` (was `## Real spending from the interviews`).
- The `byWing` grouping reads `NPC_PLACES`, so Chen Wei lands in the `time` section and Manager Liu in `speed` with no code change.

**`audio/notebooklm/HOW-TO.md`**: keep the setup section, the shared style-rules paragraph in every prompt, and all file names. Replace the focus text of each prompt:

- `guide-intro.mp3`: "Cover only this: the author went to China's arcades and came back with three lessons. The museum walks through them in order: a wing about going where the players are, a wing about letting players own something, a wing about naming your price, and a backstage about the rules and the door out. Tell the visitor to walk right, press E at anything that glows, play the three cabinets, and print a receipt at the exit. Keep it under 2 minutes."
- `guide-skill.mp3` (plays in the L1 wing): "Talk only about the wing called LESSON 1: GO WHERE THE PLAYERS ARE. Explain Street Jiliehuo, the fighting game arcade in Shanghai, where the regulars are the advert and a coin on the glass calls the next game. Then Honor of Kings, using what Alex said: it lives inside WeChat where everyone already is, some skins sold as looks make you a little faster, and winning about half the time keeps people playing late. Mention that the Battle Arena cabinet in this wing lets you buy a skin that really is faster. Keep it under 2 minutes."
- `guide-time.mp3` (plays in the L3 wing): "Talk only about the wing called LESSON 3: LET THEM OWN SOMETHING. Explain Castle in the Sky, the family arcade in Nanjing, where 20 yuan buys 200 marbles that last 45 minutes, and the child keeps every marble and ticket, using what Zhang Ming said. Then use what Yuki said about phone RPGs: she pays for characters she loves, her 8,000 yuan of gear can be sold again, and these games remember her for years while an arcade resets at zero credits. Use what Chen Wei said too: his skill is the one thing money can't buy. Mention that the Lost Realm cabinet in this wing saves your story pages. Keep it under 2 minutes."
- `guide-speed.mp3` (plays in the L2 wing): "Talk only about the wing called LESSON 2: NAME YOUR PRICE, THEN KEEP IT. Explain Fengyun Zaiqi, the claw-machine arcade in a Shanghai metro station, using what Xiao Mei said: she spent 100 yuan on a 15 yuan toy for the seconds when the claw almost drops it, and scanning to pay doesn't feel like spending. Use what Manager Liu said: the win rate is a payout setting, one win in 18 tries, chosen by the owner. Then use what Mr. Zhou said: he spends 15,000 to 30,000 yuan a month, and one 648 yuan pack gives gifts to all 200 people in his alliance. Mention the claw machine and the Frontier cabinet in this wing. Keep it under 2 minutes."
- `guide-backstage.mp3`: "Talk only about the backstage: the rules and the door. Use what Manager Liu said about the sound of fifty brass tokens in a metal tray being the best advert the arcade had. Then use what Developer Zhang said: selling a game in China needs an ISBN license that can take 18 months while a small team's money lasts 12, so he sells on Steam, which needs no Chinese license, and more than 75 percent of his players are in China. AI saves him about 40 percent of the time on drafts and translation, but investors now only ask how a game keeps selling every week. Keep it under 2 minutes."
- `guide-outro.mp3`: "Sum up the four points of the wall called What I'd take back: go where the players are; name your price, then keep it; let them own something; and the door, Chinese players reached through Steam Global without a Chinese license. One or two sentences each. Then invite the visitor to print their receipt, which compares the pretend money they spent with what the real players spend. Keep it under 90 seconds."
- `guide.mp3` (one long file): "Walk through the museum in order: the entrance, then the three lesson wings (go where the players are; let them own something; name your price, then keep it), then the backstage with the rules and the door, and end at the wall called What I'd take back. Use the people's own words from the interviews. End by telling the listener to play the cabinets and print their receipt at the exit."

**`tools/make-voices.py`**: no code change required. The `SAY` map still covers the only tricky tokens in the new copy (`Kings?`, `2 AM`, `HoYoverse`, `NetEase`, `Sanwa`). Spelled-out numbers ("six-hundred-forty-eight") synthesize correctly as words.

**Regeneration commands** (run in this order after the data rewrite):

```bash
node tools/export-lines.mjs
HF_HUB_DISABLE_IMPLICIT_TOKEN=1 ~/.cache/tts/venv/bin/python tools/make-voices.py --force
node tools/export-notebooklm.mjs
node tools/check-content.mjs
npm run build
```

## Data Models

All interfaces keep their current shape; only field semantics and values change.

### `Wing` (unchanged shape, redefined semantics)

```ts
export interface Wing {
  id: 'entrance' | 'skill' | 'time' | 'speed' | 'backstage' | 'exit';  // stable, D1
  x0: number; x1: number;            // unchanged geometry
  accent: Accent;                    // unchanged per wing, D3
  color: number;                     // unchanged
  tag: string;                       // NOW: 'LESSON 1' | 'LESSON 2' | 'LESSON 3' | 'BACKSTAGE' | 'WELCOME' | 'EXIT'
  word: string;                      // NOW: the lesson title, painted huge (auto-sized per D6.1)
  headline: string;                  // one-sentence lesson summary for walking past
  venue?: { name: string; zh: string; city: string };  // unchanged
  pair?: string;                     // unchanged
}
```

### `Answer` / `NPCData` (unchanged shape)

`codes` is dropped from every answer object; the interface field stays optional so nothing breaks. The takeaway line states what the answer shows, never a lesson name.

### Fieldwork_Figures — canonical whitelist (checker input)

Digit forms (after stripping HTML tags and `style="..."` attributes) allowed in `museum.ts` and `dialogues.ts` string literals:

```
1, 2, 5, 6, 9, 10, 12, 15, 18, 20, 21, 30, 40, 45, 50, 54, 60, 67, 75,
100, 105, 200, 648, 8000, 15000, 30000, 100000
```

Sources: ¥50–60 · ¥67 · ¥100 · ¥15 · ¥20 / 200 marbles / 45 minutes · ¥648 · ¥15,000–30,000 a month · ¥100,000 · 1-in-18 · 18 vs 12 months · 75% · 40% · ¥8,000 · +10 attack · about 50% win rate · 6 weeks per character · team of 5 · ¥30 monthly pass · ¥6 for two tries · 200 alliance members · derived: ≈¥54, ≈¥67, ≈¥105, 2 min 15 s per yuan, 9 s per yuan, ¥21/hour, % of ¥15,000. Spelled-out forms of the same numbers ("eighteen months", "a hundred yuan") are the preferred form in interview speech (D7) and are checked by eye in the review pass; the digit checker enforces the digit forms.

### Banned patterns (checker input)

Scanned in all visitor-visible strings of `src/data/*.ts`, `src/scenes/**/*.ts`, `src/ui/*.ts`, and `index.html`:

- Characters: `—` (em dash), `–` (en dash).
- Substrings (case-insensitive): `delve`, `leverage`, `landscape`, `robust`, `pivotal`, `foster`, `tapestry`, `game-changer`, `deep dive`, `let that sink in`, `here's the thing`, `it's not`, `it isn't`, `semi-structured`, `my research`, `research process`, `methodology`, `interview count`, `western`, `the west`.
- Placeholders: `TODO`, `FIXME`, `lorem`, `placeholder`, `XXX` (in string literals only).

### Pre-rebuild snapshot (checker input)

The checker embeds the 22 original answer texts (from git `HEAD` of `src/data/dialogues.ts`) and asserts each rewritten answer differs (Req 1.2).

## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system-essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

Applicability note: this feature is a static content rewrite, not an algorithm with a large input space, so randomized property-based testing (fast-check and friends) is not the right tool. Instead, each property below is a universally quantified statement over the finite content set (all 22 answers, all visible strings, all wings, all files), encoded as an executable check in a new script `tools/check-content.mjs` (run with `node`, using esbuild the way `tools/export-lines.mjs` does). Each check enumerates the full set, so "for all" is verified exhaustively, not sampled. Human-verified criteria (voice quality, cold-reader reaction, layout) are covered in the Testing Strategy instead.

### Property 1: Figure whitelist conformance

*For all* string literals in `src/data/dialogues.ts` and `src/data/museum.ts` (HTML tags and `style="..."` attributes stripped), every digit group is one of the whitelisted Fieldwork_Figures: 1, 2, 5, 6, 9, 10, 12, 15, 18, 20, 21, 30, 40, 45, 50, 54, 60, 67, 75, 100, 105, 200, 648, 8000, 15000, 30000, 100000 (comma-grouped forms like 15,000 normalized first).

**Validates: Requirements 1.4, 4.1, 4.4**

### Property 2: Answer id stability

*For all* 22 expected Answer_Ids (alex-1…3, chen-wei-1…3, dev-zhang-1…3, manager-liu-1…3, mr-zhou-1…2, xiao-mei-1…3, yuki-1…3, zhang-ming-1…2), the id exists in the rewritten `NPCS`, no other ids exist, and per-NPC answer counts equal (3,3,2,2,3,3,3,3) in NPCS order.

**Validates: Requirements 1.1, 1.5, 6.1**

### Property 3: Takeaway presence

*For all* 22 Interview_Answers, the `takeaway` field is defined, non-empty, and differs from the pre-rebuild takeaway.

**Validates: Requirements 1.6**

### Property 4: Rewrite completeness

*For all* 22 Interview_Answers, the answer text differs from the pre-rebuild text (checker embeds the original 22 texts from git HEAD).

**Validates: Requirements 1.2**

### Property 5: No lesson labels inside answers

*For all* 22 Interview_Answers, neither the question, answer, nor takeaway contains any lesson title or label (`GO WHERE THE PLAYERS ARE`, `NAME YOUR PRICE`, `LET THEM OWN SOMETHING`, `LESSON 1`, `LESSON 2`, `LESSON 3`).

**Validates: Requirements 1.8**

### Property 6: No banned patterns in visible strings

*For all* visitor-visible strings in `src/data/*.ts`, `src/scenes/**/*.ts`, `src/ui/*.ts`, and `index.html`, none contains a banned pattern: em dash (`—`) or en dash (`–`), `delve`, `leverage`, `landscape`, `robust`, `pivotal`, `foster`, `tapestry`, `game-changer`, `deep dive`, `let that sink in`, `here's the thing`, `it's not`, `it isn't`, `semi-structured`, `my research`, `research process`, `methodology`, `interview count`, `western`, `the west`, `TODO`, `FIXME`, `lorem`, `placeholder`, `XXX`. (Dash check runs on whole files; word checks run on string literals, case-insensitive.)

**Validates: Requirements 3.2, 3.3, 3.4, 7.3**

### Property 7: Lesson labeling and conclusion shape

*For all* three themed wings, `word` equals that wing's final lesson title and `tag` equals its lesson label (skill → LESSON 1 / GO WHERE THE PLAYERS ARE; time → LESSON 3 / LET THEM OWN SOMETHING; speed → LESSON 2 / NAME YOUR PRICE, THEN KEEP IT); and `CONCLUSION.points` has exactly 4 entries with words PLAYERS, PRICE, OWN IT, THE DOOR, where the PRICE/OWN IT/PLAYERS texts state their lesson's first sentence and the DOOR text contains `Steam Global`. Additionally: `LICENSE_WALL` contains the 12- and 18-month figures and `Steam`; `ENTRANCE.teaser` carries the three lesson lines in walking order.

**Validates: Requirements 2.2, 2.3, 2.4, 2.7**

### Property 8: Quote traceability

*For all* debrief quote lookups in scene files, the quoted Answer_Id belongs to that mini-game's evidence set (BattleScene: `alex-*`; RealmScene: `yuki-*`; FrontierScene: `mr-zhou-*`, `xiao-mei-*`; ClawScene: `xiao-mei-*`, `manager-liu-*`); and the static quote paragraph in `TOKEN_TRAY` is an exact substring of `answer('manager-liu-3').a`.

**Validates: Requirements 2.5, 4.2**

### Property 9: Platform stability

*For all* wings, the id set and order (`entrance, skill, time, speed, backstage, exit`) and the x-ranges are unchanged; `VENUES` has keys `skill`, `time`, `speed`; the guide id mapping (`guide-${wing.id}`, `guide-intro`, `guide-outro`) is defined for every wing; the ArcadeScene station id set is unchanged; mechanic constants are unchanged (`SKIN_PRICE` 88, `PAYOUT` 18, `PRICE` 6, `TRIES_PER_PAY` 2, `ALLY_PRICE` 648, and `src/wallet.ts` unmodified); `REAL_SPEND` keeps its 5 rows with their original figures.

**Validates: Requirements 2.6, 4.3, 5.1, 5.2, 6.4**

### Property 10: Pipeline coverage

*For all* 22 Answer_Ids after running the pipeline: `tools/lines.json` contains exactly one entry keyed by that id, `audio/<id>.mp3` exists and is non-empty, and `audio/notebooklm/source.md` contains that answer's full text; and `source.md` additionally contains every non-empty wing headline and every conclusion point text.

**Validates: Requirements 6.1, 6.2, 6.3, 6.5**

## Error Handling

This rebuild adds no runtime behavior, so there are no new runtime error paths. The failure modes are all in the pipeline and checks, and they fail loudly:

- **Content checker**: `node tools/check-content.mjs` prints each failing property with the offending string/id and exits non-zero. It is the gate after every content edit.
- **Voice pipeline**: `make-voices.py` requires the Kokoro venv (`~/.cache/tts/venv`) and `ffmpeg`; if either is missing the command fails before writing files. `HF_HUB_DISABLE_IMPLICIT_TOKEN=1` avoids hub-auth warnings. Without `--force` it skips existing clips; the rebuild requires `--force` so all 22 clips match the new text. Missing clips are not fatal on site: `speech.ts` falls back to browser speech synthesis, but Property 10 treats a missing clip as a failed check.
- **NotebookLM export**: `export-notebooklm.mjs` bundles the two data files with esbuild; a syntax error in the data rewrite fails the export immediately, before `source.md` is written.
- **Guide audio**: `speech.hasClip('guide-*')` returns false if guide clips were not produced yet; the guide button stays hidden. Guides are optional by design (D9).
- **Build gate**: `npm run build` (tsc + vite) must exit 0. Type errors from a malformed string edit (unescaped apostrophe) are caught here first.

## Testing Strategy

Three layers, in the order they run during implementation:

**1. Executable content checks (`tools/check-content.mjs`, new).** One test per Correctness Property (10 total), each tagged in comments as `Feature: lessons-from-china, Property N: <title>`. These are exhaustive for-all checks over the finite content set, not sampled PBT (see the applicability note above). The checker runs after the data rewrite, again after the scene edits, and a final time after audio regeneration (Property 10's file checks). Run: `node tools/check-content.mjs`.

**2. Build smoke test.** `npm run build` after each implementation task batch (Req 5.4). No dev-server or watch tasks; verification is build + checker.

**3. Manual review passes** (the parts no checker can prove):

- **Voice pass**: read all 22 answers aloud; confirm each sounds like a distinct person speaking, questions match answers in tone (Req 3.5), and no dramatic one-word sentences or "it's not X, it's Y" constructions slipped past the substring scan. Grep checklist to run over `src/` and `index.html`: `—`, `–`, `delve`, `leverage`, `landscape`, `robust`, `pivotal`, `foster`, `it's not`, `it isn't`, `let that sink`, `here's the thing`, `deep dive`, `semi-structured`, `my research`, `methodology`, `western`, `the west`, `TODO`, `lorem`, `placeholder`. Expected result: zero hits in string literals.
- **Layout walkthrough** (Req 7.3): build, open the site, walk the hall once. Check: long wall words render inside their wings (D6.1), teaser lines don't overlap (D6.2), minimap shows LESSON 1/3/2 (D6.3), location bar and facade kickers fit (D6.4), conclusion wall rows fit their frame, receipt prints, all 8 NPC name tags show the right wing color (Chen Wei violet, Manager Liu pink).
- **Cold-reader test** (Req 7.1, 7.2): someone who did not write the copy spends ~10 minutes in the built site, then states the three lessons and one reason each matters; note any string that reads as AI-written.
- **Audio spot check**: play 3–4 regenerated clips (one per voice family) to confirm Kokoro handled the spelled-out numbers ("six-hundred-forty-eight", "seventy-five percent") acceptably.

Unit tests and example-based tests beyond the checker are intentionally not added: the repo has no test runner, the platform code is unchanged, and every behavior this feature touches is static content covered by the checker plus the build.
