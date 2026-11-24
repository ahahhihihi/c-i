// Writes every interview answer to tools/lines.json, for voice tools.
// Run: node tools/export-lines.mjs
import { build } from 'esbuild';
import { writeFileSync } from 'node:fs';

const out = await build({ entryPoints: ['src/data/dialogues.ts'], bundle: true, write: false, format: 'esm', platform: 'node' });
const mod = await import('data:text/javascript;base64,' + Buffer.from(out.outputFiles[0].text).toString('base64'));
const lines = mod.NPCS.flatMap(n => n.questions.map(q => ({ id: q.id, speaker: n.id, name: n.name, role: n.role, question: q.q, text: q.a })));
writeFileSync('tools/lines.json', JSON.stringify(lines, null, 2));
console.log(`wrote ${lines.length} lines to tools/lines.json`);
