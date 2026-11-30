// Content correctness checker for "Lessons from China".
// Runs the 10 properties from design.md as exhaustive for-all checks.
// Usage: node tools/check-content.mjs   (exit 0 = all pass)
import { build } from 'esbuild';
import { readFileSync, existsSync, statSync, readdirSync } from 'node:fs';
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
  const OK = new Set(['1','2','5','6','9','10','12','15','18','20','21','30','40','45','50','54','60','67','75','100','105','200','648','8000','15000','30000','100000']);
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

// Feature: lessons-from-china, Property 3: takeaway presence
{
  const oldTakeaways = [...oldDlg.matchAll(/takeaway: (["'])((?:[^"\\]|\\.)*)\1/g)].map(m => m[2]);
  let bad = [];
  for (const n of NPCS) for (const q of n.questions) {
    if (!q.takeaway || !q.takeaway.trim()) bad.push(`${q.id} empty`);
    else if (oldTakeaways.includes(q.takeaway)) bad.push(`${q.id} unchanged`);
  }
  bad.length ? fail('P3 takeaways', bad.join(' | ')) : pass('P3 takeaways');
}

// Feature: lessons-from-china, Property 4: rewrite completeness
{
  const oldAnswers = [...oldDlg.matchAll(/a: (["'])((?:[^"\\]|\\.)*)\1/g)].map(m => m[2].replace(/\\'/g, "'"));
  let bad = [];
  for (const n of NPCS) for (const q of n.questions) if (oldAnswers.includes(q.a)) bad.push(q.id);
  bad.length ? fail('P4 rewrite', bad.join(' | ')) : pass('P4 rewrite');
}

// Feature: lessons-from-china, Property 5: no lesson labels inside answers
{
  const LABELS = ['WHERE THEY ALREADY ARE', 'YOU SET THE PRICE', 'THEY KEEP THEIR STUFF', 'LESSON 1', 'LESSON 2', 'LESSON 3'];
  let bad = [];
  for (const n of NPCS) for (const q of n.questions) {
    const t = (q.q + ' ' + q.a + ' ' + (q.takeaway ?? '')).toUpperCase();
    for (const l of LABELS) if (t.includes(l)) bad.push(`${q.id}: ${l}`);
  }
  bad.length ? fail('P5 labels', bad.join(' | ')) : pass('P5 labels');
}

// Feature: lessons-from-china, Property 6: no banned patterns in visible strings
{
  const DASH = ['—', '–'];
  const WORDS = ['delve', 'leverage', 'landscape', 'robust', 'pivotal', 'foster', 'tapestry', 'game-changer', 'deep dive',
    'let that sink', "here's the thing", "it's not", 'it’s not', "it isn't", 'it isn’t', 'semi-structured', 'my research',
    'research process', 'methodology', 'interview count', 'western', 'the west', 'todo', 'fixme', 'lorem', 'placeholder', 'xxx'];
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

// Feature: lessons-from-china, Property 7: lesson labeling and conclusion shape
{
  let bad = [];
  const w = Object.fromEntries(M.WINGS.map(x => [x.id, x]));
  if (w.skill.tag !== 'LESSON 1' || w.skill.word !== 'WHERE THEY ALREADY ARE') bad.push('skill');
  if (w.time.tag !== 'LESSON 3' || w.time.word !== 'THEY KEEP THEIR STUFF') bad.push('time');
  if (w.speed.tag !== 'LESSON 2' || w.speed.word !== 'YOU SET THE PRICE') bad.push('speed');
  const pts = M.CONCLUSION.points;
  if (pts.length !== 4) bad.push(`conclusion ${pts.length}`);
  const words = pts.map(p => p.word).join(',');
  if (words !== 'WHERE,PRICE,KEEP,STEAM') bad.push(`words ${words}`);
  if (!pts[3].text.includes('Steam Global')) bad.push('door text');
  if (!M.LICENSE_WALL.includes('12 months') || !M.LICENSE_WALL.includes('18 months') || !M.LICENSE_WALL.includes('Steam')) bad.push('license wall');
  if (M.ENTRANCE.teaser.length !== 3) bad.push('teaser');
  bad.length ? fail('P7 lessons', bad.join(' | ')) : pass('P7 lessons');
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
  for (const g of ['guide-intro', 'guide-outro', ...M.WINGS.map(x => `guide-${x.id}`)]) if (!g) bad.push('guide');
  const stationIds = (src) => [...src.matchAll(/id: [`']([a-z][a-z0-9-]*)[`']/g)].map(m => m[1]).filter(i => !['battle', 'realm', 'frontier', 'map'].includes(i) && !i.startsWith('v-')).sort().join(',');
  if (stationIds(oldArcade) !== stationIds(arcade)) bad.push('station ids changed');
  try { execSync('git diff --quiet HEAD -- src/wallet.ts'); } catch { bad.push('wallet.ts modified'); }
  if (M.REAL_SPEND.length !== 5) bad.push('real spend rows');
  bad.length ? fail('P9 platform', bad.join(' | ')) : pass('P9 platform');
}

// Feature: lessons-from-china, Property 10: pipeline coverage
{
  let bad = [];
  let lines = [];
  try { lines = JSON.parse(read('tools/lines.json')); } catch { bad.push('lines.json missing'); }
  const ids = NPCS.flatMap(n => n.questions.map(q => q.id));
  for (const id of ids) {
    if (!lines.some(l => l.id === id)) bad.push(`lines.json ${id}`);
    const mp3 = `audio/${id}.mp3`;
    if (!existsSync(mp3) || statSync(mp3).size < 1000) bad.push(`audio ${id}`);
  }
  let source = '';
  try { source = read('audio/notebooklm/source.md'); } catch { bad.push('source.md missing'); }
  if (source) {
    for (const n of NPCS) for (const q of n.questions) if (!source.includes(q.a.slice(0, 40))) bad.push(`source ${q.id}`);
    for (const w of M.WINGS) if (w.headline && !source.includes(w.headline)) bad.push(`source headline ${w.id}`);
    for (const p of M.CONCLUSION.points) if (!source.includes(p.text.slice(0, 40))) bad.push(`source conclusion ${p.word}`);
  }
  bad.length ? fail('P10 pipeline', bad.slice(0, 8).join(' | ')) : pass('P10 pipeline');
}

console.log(failures ? `\n${failures} check(s) FAILED` : '\nAll content checks passed.');
process.exit(failures ? 1 : 0);
