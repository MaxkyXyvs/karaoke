import { WORD_DICT, REVERSE_DICT, laoToKaraoke, karaokeToLao } from '../src/transliterator.js';

const uniqueLaoFromReverse = [...new Set(Object.values(REVERSE_DICT))];
const missingInWordDict = [];
const roundTripMismatches = [];

for (const lao of uniqueLaoFromReverse) {
  if (!(lao in WORD_DICT)) {
    missingInWordDict.push(lao);
  }
  const kar = laoToKaraoke(lao, 'chat').text;
  const back = karaokeToLao(kar).text;
  if (back.replace(/\s+/g, '') !== lao.replace(/\s+/g, '')) {
    roundTripMismatches.push({ lao, kar, back });
  }
}

console.log(`Unique Lao words/phrases in REVERSE_DICT: ${uniqueLaoFromReverse.length}`);
console.log(`Missing from WORD_DICT: ${missingInWordDict.length}`);
console.log(`Round-trip mismatches (Lao -> Karaoke -> Lao): ${roundTripMismatches.length}`);

if (missingInWordDict.length > 0) {
  console.log('\nSample missing from WORD_DICT (first 20):');
  console.log(missingInWordDict.slice(0, 20).join(', '));
}

if (roundTripMismatches.length > 0) {
  console.log('\nSample round-trip mismatches (first 20):');
  for (const m of roundTripMismatches.slice(0, 20)) {
    console.log(`  ${m.lao} -> "${m.kar}" -> ${m.back}`);
  }
}
