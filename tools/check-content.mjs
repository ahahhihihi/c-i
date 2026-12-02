// Content correctness checker for "Lessons from China".
// Runs the 10 properties from design.md as exhaustive for-all checks.
// Usage: node tools/check-content.mjs   (exit 0 = all pass)
import { build } from 'esbuild';
import { readFileSync, readdirSync } from 'node:fs';
import { execSync } from 'node:child_process';

function walk(dir) {
  const out = [];
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const p = dir + '/' + e.name;
    if (e.isDirectory()) out.push(...walk(p));
    else out.push(p);
  }
  return out;
}

const read = (p) => readFileSync(p, 'utf8');
async function load(path) {
  const out = await build({ entryPoints: [path], bundle: true, write: false, format: 'esm', platform: 'node' });
  return import('data:text/javascript;base64,' + Buffer.from(out.outputFiles[0].text).toString('base64'));
}

const { NPCS } = await load('src/data/dialogues.ts');
const M = await load('src/data/museum.ts');
const dlgSrc = read('src/data/dialogues.ts');
const musSrc = read('src/data/museum.ts');
const oldDlg = execSync('git show HEAD:src/data/dialogues.ts', { encoding: 'utf8' });
const oldArcade = execSync('git show HEAD:src/scenes/ArcadeScene.ts', { encoding: 'utf8' });
const arcade = read('src/scenes/ArcadeScene.ts');

let failures = 0;
const fail = (prop, msg) => { failures++; console.log(`FAIL ${prop}: ${msg}`); };
const pass = (prop) => console.log(`pass ${prop}`);

// String literals from a TS source (single, double, backtick quotes)
function stringLiterals(src) {
  const out = [];
  const re = /'((?:[^'\\]|\\.)*)'|"((?:[^"\\]|\\.)*)"|`((?:[^`\\]|\\.)*)`/gs;
  let m;
  while ((m = re.exec(src))) out.push(m[1] ?? m[2] ?? m[3] ?? '');
  return out;
}
const stripHtml = (s) => s.replace(/style="[^"]*"/g, ' ').replace(/<[^>]+>/g, ' ').replace(/LESSON \d/g, ' ');

// Feature: lessons-from-china, Property 1: figure whitelist conformance
{
  const OK = new Set(['1','2','3','5','6','9','10','12','15','18','20','21','30','40','45','50','54','60','67','75','100','105','200','648','8000','15000','30000','100000']);
  let bad = [];
  for (const src of [dlgSrc, musSrc]) {
    for (const lit of stringLiterals(src)) {
      if (/^[a-z-]+-\d+$/.test(lit)) continue; // answer ids are not prose
      const t = stripHtml(lit).replace(/(\d),(\d)/g, '$1$2');
      for (const m of t.matchAll(/\d+/g)) if (!OK.has(m[0])) bad.push(`${m[0]} in "${lit.slice(0, 60)}"`);
    }
  }
  bad.length ? fail('P1 figures', bad.slice(0, 6).join(' | ')) : pass('P1 figures');
}

// Feature: lessons-from-china, Property 2: answer id stability
{
  const expected = { 'chen-wei': 3, 'xiao-mei': 3, 'zhang-ming': 2, 'mr-zhou': 2, 'alex': 3, 'yuki': 3, 'manager-liu': 3, 'dev-zhang': 3 };
  let bad = [];
  const ids = [];
  for (const n of NPCS) {
    if (n.questions.length !== expected[n.id]) bad.push(`${n.id} has ${n.questions.length} answers`);
    for (const q of n.questions) {
      ids.push(q.id);
      if (!q.id.startsWith(n.id + '-')) bad.push(`id ${q.id} under ${n.id}`);
    }
  }
  for (const [npc, count] of Object.entries(expected))
    for (let i = 1; i <= count; i++) if (!ids.includes(`${npc}-${i}`)) bad.push(`missing ${npc}-${i}`);
  if (ids.length !== 22) bad.push(`total ${ids.length}`);
  bad.length ? fail('P2 ids', bad.join(' | ')) : pass('P2 ids');
}

// Feature: insights-one-and-three, Property 3: takeaway presence and required dialogue copy
{
  let bad = [];
  for (const n of NPCS) for (const q of n.questions) {
    if (!q.takeaway || !q.takeaway.trim()) bad.push(`${q.id} empty`);
  }
  const zhang = NPCS.find(n => n.id === 'dev-zhang')?.questions.find(q => q.id === 'dev-zhang-3');
  if (zhang?.q !== 'How does a small team decide which game to grow?') bad.push('dev-zhang-3 question');
  if (zhang?.a !== 'We build several small WeChat Mini Games. They open inside WeChat without a separate download. Many teams elsewhere ask for an install first. We keep account, progress, friends, and payments in one game-only platform. We watch opens, shares, returns, and purchases. If players choose one idea, we expand it. If they do not, we keep it small.') bad.push('dev-zhang-3 answer');
  if (zhang?.takeaway !== 'Use one-click player testing. Build small, test with players, keep what works, and repeat.') bad.push('dev-zhang-3 takeaway');
  bad.length ? fail('P3 takeaways', bad.join(' | ')) : pass('P3 takeaways');
}

// Feature: insights-one-and-three, Property 4: required Insight 1 testing model
{
  const text = [M.WINGS.find(w => w.id === 'skill')?.headline, M.WINGS.find(w => w.id === 'backstage')?.headline,
    M.VENUES.skill, M.BUY_A_WIN, M.ITERATE_LOOP, M.DESIGN_NOTES.battle].join(' ');
  const required = ['inside WeChat', 'without a separate download', 'many teams elsewhere', 'separate download',
    'low-friction player testing', 'not easier development', 'game-only instant-play platform', 'one click away',
    'account', 'progress', 'friends', 'payments', 'opens', 'shares', 'returns', 'purchases', 'Build several small',
    'Expand the selected concept', 'Keep the concept small', 'Build small, test with players, keep what works, and repeat.'];
  const bad = required.filter(s => !text.toLowerCase().includes(s.toLowerCase()));
  bad.length ? fail('P4 testing model', bad.join(' | ')) : pass('P4 testing model');
}

// Feature: insights-one-and-three, Property 5: only approved insight and lesson labels
{
  const LABELS = ['MAKE PROGRESS SOCIAL', 'MAKE PLAYERS CARE FIRST', 'GIVE EVERY PLAYER A ROLE', 'USE STEAM FIRST',
    'LESSON 1', 'LESSON 2', 'LESSON 3'];
  let bad = [];
  const files = ['src/data/dialogues.ts', 'src/data/museum.ts', 'index.html',
    ...walk('src/scenes').filter(f => f.endsWith('.ts')), ...walk('src/ui').filter(f => f.endsWith('.ts'))];
  for (const f of files) {
    const visibleSrc = read(f).replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '');
    for (const lit of stringLiterals(visibleSrc)) {
      const t = lit.toUpperCase();
      for (const l of LABELS) if (t.includes(l)) bad.push(`${f}: ${l}`);
      for (const m of t.matchAll(/INSIGHT\s+(\d+)/g)) if (!['1', '2', '3'].includes(m[1])) bad.push(`${f}: INSIGHT ${m[1]}`);
    }
  }
  [...new Set(bad)].length ? fail('P5 labels', [...new Set(bad)].join(' | ')) : pass('P5 labels');
}

// Feature: insights-one-and-three, Property 6: no banned patterns in visible strings
{
  const DASH = ['—', '–'];
  const WORDS = ['delve', 'leverage', 'landscape', 'robust', 'pivotal', 'foster', 'tapestry', 'game-changer', 'deep dive',
    'let that sink', "here's the thing", "it's not", 'it’s not', "it isn't", 'it isn’t', 'semi-structured', 'interview count',
    'western', 'the west', 'china vs', 'china versus', 'chinese vs', 'chinese versus', 'west vs', 'west versus',
    'compared with china', 'compared to china', 'country comparison', 'country-versus-country',
    'china invented', 'only in china', 'every team elsewhere', 'all teams elsewhere', 'every game outside china', 'skill-only',
    'people i met', 'places i went', 'told me', 'research', 'fieldwork', 'methodology', 'findings', 'evidence', 'report',
    'todo', 'fixme', 'lorem', 'placeholder', 'xxx'];
  let bad = [];
  const files = ['src/data/dialogues.ts', 'src/data/museum.ts', 'index.html',
    ...walk('src/scenes').filter(f => f.endsWith('.ts')), ...walk('src/ui').filter(f => f.endsWith('.ts'))];
  for (const f of files) {
    const src = read(f);
    for (const d of DASH) if (src.includes(d)) bad.push(`${f}: dash ${d}`);
    for (const lit of stringLiterals(src)) {
      const low = lit.toLowerCase();
      for (const w of WORDS) if (low.includes(w)) bad.push(`${f}: "${w}" in "${lit.slice(0, 50)}"`);
    }
  }
  [...new Set(bad)].length ? fail('P6 banned', [...new Set(bad)].slice(0, 8).join(' | ')) : pass('P6 banned');
}

// Feature: insights-one-and-three, Property 7: required insight copy and fixed shapes
{
  let bad = [];
  const insight1Title = 'Insight 1: WeChat Mini Programs as a Testing Ecosystem';
  const insight2Title = 'Insight 2: Create the Moment, Not Just the Ad';
  const insight3Title = 'Insight 3: Pay-to-Win Monetization with Persistent Ownership';
  const w = Object.fromEntries(M.WINGS.map(x => [x.id, x]));
  if (w.skill.tag !== 'INSIGHT 1') bad.push('skill mapping');
  if (w.time.tag !== 'INSIGHT 3') bad.push('time mapping');
  if (w.speed.tag !== 'INSIGHT 3') bad.push('speed mapping');
  if (w.backstage.tag !== 'INSIGHT 1') bad.push('backstage mapping');
  if (!M.ENTRANCE.thesis.includes(insight1Title) || !M.ENTRANCE.thesis.includes(insight2Title) || !M.ENTRANCE.thesis.includes(insight3Title)) bad.push('entrance titles');

  const conclusionText = M.CONCLUSION.points.map(p => p.text).join(' ');
  if (!conclusionText.includes(insight1Title) || !conclusionText.includes(insight2Title) || !conclusionText.includes(insight3Title)) bad.push('conclusion titles');
  if (M.CONCLUSION.points.length !== 4) bad.push(`conclusion ${M.CONCLUSION.points.length}`);
  if (M.ENTRANCE.teaser.length !== 3) bad.push(`teaser ${M.ENTRANCE.teaser.length}`);

  const ownership = [w.time.headline, M.VENUES.time, M.DESIGN_NOTES.realm].join(' ');
  if (!ownership.includes('Persistent ownership means that characters, gear, progress, status, power, and collections stay with a player.')) bad.push('ownership definition');
  if (!ownership.includes('characters') || !ownership.includes('gear') || !ownership.includes('progress') || !ownership.includes('collections')) bad.push('saved ownership value');

  const insight2 = M.PRICE_OF_A_MINUTE;
  for (const phrase of ['some Chinese publishers', 'challenges', 'fellow players', 'costumes or artwork', 'collections', 'shared videos',
    'return to the game', 'many teams elsewhere', 'booth', 'trailer or demo', 'collect attention', 'leave',
    'extend a playable game world', 'more than an ad', 'repeatable event',
    'challenge, quest, tournament, group goal, or creative role', 'in-game reward, story element, or social space',
    'shareable', 'play, returns, invitations, and retention'])
    if (!insight2.toLowerCase().includes(phrase.toLowerCase())) bad.push(`insight 2 ${phrase}`);

  const insight3 = [ownership, w.speed.pair, M.VENUES.speed, M.DESIGN_NOTES.frontier, conclusionText,
    read('src/scenes/FrontierScene.ts')].join(' ');
  for (const phrase of ['some Chinese free-to-play strategy games', 'small competitive cohort',
    'lasting personal power, status, progress, and alliance value', 'many games elsewhere', 'cosmetics or convenience', 'skill',
    '¥648', '200 alliance members', '¥15,000 to ¥30,000 each month', 'bounded', 'useful free progress', 'useful group roles',
    'time, planning, leadership, cooperation, and skill', 'spending controls', 'Money must not settle every result'])
    if (!insight3.toLowerCase().includes(phrase.toLowerCase())) bad.push(`insight 3 ${phrase}`);

  if (!M.LICENSE_WALL.includes('12 months') || !M.LICENSE_WALL.includes('18 months') || !M.LICENSE_WALL.includes('Steam')) bad.push('license wall');
  bad.length ? fail('P7 insights', bad.join(' | ')) : pass('P7 insights');
}

// Feature: lessons-from-china, Property 8: quote traceability
{
  const sets = { 'src/scenes/BattleScene.ts': /^alex-\d$/, 'src/scenes/RealmScene.ts': /^yuki-\d$/,
    'src/scenes/FrontierScene.ts': /^(mr-zhou|xiao-mei)-\d$/, 'src/scenes/ClawScene.ts': /^(xiao-mei|manager-liu)-\d$/ };
  let bad = [];
  for (const [f, re] of Object.entries(sets)) {
    for (const m of read(f).matchAll(/answer\('([a-z-]+-\d)'\)/g)) if (!re.test(m[1])) bad.push(`${f}: ${m[1]}`);
  }
  const liu3 = NPCS.find(n => n.id === 'manager-liu').questions.find(q => q.id === 'manager-liu-3').a;
  const trayText = stripHtml(M.TOKEN_TRAY);
  const frag = 'Fifty brass tokens used to hit a metal tray, and people turned to look.';
  if (!liu3.includes(frag) || !trayText.includes(frag)) bad.push('tray quote mismatch');
  bad.length ? fail('P8 quotes', bad.join(' | ')) : pass('P8 quotes');
}

// Feature: lessons-from-china, Property 9: platform stability
{
  let bad = [];
  const ids = M.WINGS.map(x => x.id).join(',');
  if (ids !== 'entrance,skill,time,speed,backstage,exit') bad.push(`wing order ${ids}`);
  const xr = M.WINGS.map(x => `${x.x0}-${x.x1}`).join(',');
  if (xr !== '0-760,760-1640,1640-2520,2520-3400,3400-3960,3960-4400') bad.push(`ranges ${xr}`);
  for (const k of ['skill', 'time', 'speed']) if (!M.VENUES[k]) bad.push(`venues ${k}`);
  const stationIds = (src) => [...src.matchAll(/id: [`']([a-z][a-z0-9-]*)[`']/g)].map(m => m[1]).filter(i => !['battle', 'realm', 'frontier', 'map', 'test'].includes(i) && !i.startsWith('v-')).sort().join(',');
  if (stationIds(oldArcade) !== stationIds(arcade)) bad.push('station ids changed');
  const noComments = (src) => src.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '').replace(/\s+/g, ' ').trim();
  const oldWallet = execSync('git show HEAD:src/wallet.ts', { encoding: 'utf8' });
  if (noComments(oldWallet) !== noComments(read('src/wallet.ts'))) bad.push('wallet.ts behavior changed');
  if (M.REAL_SPEND.length !== 5) bad.push('real spend rows');
  bad.length ? fail('P9 platform', bad.join(' | ')) : pass('P9 platform');
}

// Feature: lessons-from-china, Property 10: presentation does not expose stale audio
{
  const modal = read('src/ui/modals.ts');
  let bad = [];
  if (/voice-toggle|speech\.|Voice on|Voice off/.test(modal)) bad.push('interview voice UI remains');
  if (/mm-guide|toggleGuide|guideAudio|speech\./.test(arcade)) bad.push('audio guide UI remains');
  bad.length ? fail('P10 no audio UI', bad.join(' | ')) : pass('P10 no audio UI');
}

console.log(failures ? `\n${failures} check(s) FAILED` : '\nAll content checks passed.');
process.exit(failures ? 1 : 0);
