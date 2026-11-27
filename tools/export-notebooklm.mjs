// Builds the source document to upload to NotebookLM, from the museum's own data,
// so the audio guide says exactly what the museum says.
// Run: node tools/export-notebooklm.mjs   →  audio/notebooklm/source.md
import { build } from 'esbuild';
import { mkdirSync, writeFileSync } from 'node:fs';

async function load(path) {
  const out = await build({ entryPoints: [path], bundle: true, write: false, format: 'esm', platform: 'node' });
  return import('data:text/javascript;base64,' + Buffer.from(out.outputFiles[0].text).toString('base64'));
}
const strip = (html) => html
  .replace(/<\/(p|div|tr|h4)>/g, '\n').replace(/<br\s*\/?>/g, ' ').replace(/<\/th>/g, ' | ').replace(/<td[^>]*>/g, ' | ')
  .replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/[ \t]+/g, ' ').replace(/\n\s*\n+/g, '\n').trim();

const { NPCS } = await load('src/data/dialogues.ts');
const M = await load('src/data/museum.ts');

const byWing = { skill: [], time: [], speed: [], backstage: [] };
for (const [id, place] of Object.entries(M.NPC_PLACES)) byWing[place.wing]?.push(NPCS.find(n => n.id === id));

let md = `# Lessons from China\n\n`;
md += `I went to China's arcades and came back with three lessons. ${M.ENTRANCE.thesis}\n\n`;
md += `The lessons are shown as a walk-through museum that looks like a neon arcade. It has three wings and a backstage area. Each wing pairs a real arcade with a kind of phone game.\n\n`;
for (const w of M.WINGS.filter(w => w.word)) {
  md += `## ${w.tag}: ${w.word}\n\n**Main point:** ${w.headline}\n\n`;
  if (w.venue) md += `**Real arcade:** ${w.venue.name} (${w.venue.zh}), ${w.venue.city}.\n\n${strip(M.VENUES[w.id])}\n\n`;
  if (w.id === 'skill') md += `### Why does everyone play the same game?\n${strip(M.BUY_A_WIN)}\n\n`;
  if (w.id === 'time') md += `### What do you get to keep?\n${strip(M.PRICE_OF_A_MINUTE)}\n\n`;
  if (w.id === 'backstage') md += `### Waiting for a license\n${strip(M.LICENSE_WALL)}\n\n### Fifty tokens in a tray\n${strip(M.TOKEN_TRAY)}\n\n`;
  for (const n of byWing[w.id] ?? []) {
    md += `### Interview: ${n.name} (${n.role})\n\n`;
    for (const q of n.questions) md += `**Q: ${q.q}**\n\n${n.name}: "${q.a}"\n\nWhat this shows: ${q.takeaway}\n\n`;
  }
}
md += `## What I'd take back\n\n`;
for (const p of M.CONCLUSION.points) md += `**${p.word}:** ${p.text}\n\n`;
md += `## What the people I met actually spend\n\n` + M.REAL_SPEND.map(r => `- ${r.who}: ${r.rmb}`).join('\n') + '\n';

mkdirSync('audio/notebooklm', { recursive: true });
writeFileSync('audio/notebooklm/source.md', md);
console.log('wrote audio/notebooklm/source.md', md.length, 'chars');
