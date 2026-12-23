import fs from 'node:fs';
import { laoToKaraoke, karaokeToLao } from '../src/transliterator.js';

const lines = fs.readFileSync('data/eval.jsonl', 'utf8').split('\n').filter((l) => l.trim());
let pass = 0;

for (const line of lines) {
  const row = JSON.parse(line);
  const actual = row.direction === 'karaoke_to_lao'
    ? karaokeToLao(row.input).text
    : laoToKaraoke(row.input, 'chat').text;

  const ok = actual === row.expected;
  if (ok) {
    pass++;
  } else {
    console.log(`FAIL [${row.direction}] "${row.input}" -> got "${actual}", expected "${row.expected}"`);
  }
}

const pct = ((pass / lines.length) * 100).toFixed(1);
console.log(`Evaluation: ${pass}/${lines.length} exact match (${pct}%)`);
process.exit(pass === lines.length ? 0 : 1);
