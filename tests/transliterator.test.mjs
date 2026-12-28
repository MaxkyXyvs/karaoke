import test from 'node:test';
import assert from 'node:assert/strict';
import { laoToKaraoke, laoToKaraokeAlternatives, karaokeToLao, karaokeToLaoAlternatives } from '../src/transliterator.js';

test('laoToKaraoke converts common Lao phrases across styles', () => {
  assert.equal(laoToKaraoke('ສະບາຍດີ', 'chat').text, 'sa bai dee');
  assert.equal(laoToKaraoke('ສະບາຍດີ', 'moh').text, 'sabaidi');
  assert.equal(laoToKaraoke('ຂອບໃຈ', 'chat').text, 'khop jai');
  assert.equal(laoToKaraoke('ບໍ່ເປັນຫຍັງ', 'chat').text, 'bor pen yung');
});

test('laoToKaraoke handles arbitrary Lao syllables without limits', () => {
  const res = laoToKaraoke('ກາ ນາ ມາ ໄປ ກິນ ນອນ', 'chat');
  assert.equal(res.text, 'ka na ma pai kin norn');
  assert.equal(laoToKaraoke('ສົ່ງ', 'chat').text, 'song');
  assert.equal(laoToKaraoke('ຈົດໝາຍ', 'chat').text, 'jot mai');
  assert.equal(laoToKaraoke('ບົດລາຍງານ', 'chat').text, 'bot lai ngan');
  assert.equal(laoToKaraoke('ໄຟລ໌', 'chat').text, 'fai');
  assert.equal(laoToKaraoke('ສາມາດ', 'chat').text, 'sa mat');
});

test('laoToKaraoke preserves punctuation and English text', () => {
  const res = laoToKaraoke('ສະບາຍດີ! Hello 123', 'chat');
  assert.equal(res.text, 'sa bai dee! Hello 123');
});

test('karaokeToLao converts Karaoke back to Lao', () => {
  assert.equal(karaokeToLao('sabaidee').text, 'ສະບາຍດີ');
  assert.equal(karaokeToLao('khopjai').text, 'ຂອບໃຈ');
  assert.equal(karaokeToLao('bor pen yung').text, 'ບໍ່ເປັນຫຍັງ');
});

test('karaokeToLao handles chat abbreviations and slang', () => {
  assert.equal(karaokeToLao('sbd').text, 'ສະບາຍດີ');
  assert.equal(karaokeToLao('jhy').text, 'ເຈົ້າເຮັດຫຍັງຢູ່');
  assert.equal(karaokeToLao('sbd b?').text, 'ສະບາຍດີ ບໍ່?');
  assert.equal(karaokeToLao('baw pen yung').text, 'ບໍ່ເປັນຫຍັງ');
  assert.equal(karaokeToLao('jao h y u').text, 'ເຈົ້າເຮັດຫຍັງຢູ່');
  assert.equal(karaokeToLao('khob jai laiy2').text, 'ຂອບໃຈຫຼາຍໆ');
  assert.equal(karaokeToLao('sah baiy dee').text, 'ສະບາຍດີ');
  assert.equal(karaokeToLao('sa baiy dee').text, 'ສະບາຍດີ');
  assert.equal(karaokeToLao('sah bai dee').text, 'ສະບາຍດີ');
  assert.equal(karaokeToLao('naow haeng').text, 'ໜາວແຮງ');
  assert.equal(karaokeToLao('naow').text, 'ໜາວ');
  assert.equal(karaokeToLao('ma hn dw ny').text, 'ມາ ຮຽນ ດຽວນີ້');
  assert.equal(karaokeToLao('dw ny').text, 'ດຽວນີ້');
  assert.equal(karaokeToLao('ph hean yu sh').text, 'ເພິ່ນ ຮຽນ ຢູ່ໃສ');
  assert.equal(karaokeToLao('hean').text, 'ຮຽນ');
  assert.equal(karaokeToLao('pheua yh ni').text, 'ເພື່ອ ຫຍັງ ນິ');
  assert.equal(karaokeToLao('pheua').text, 'ເພື່ອ');
  assert.equal(karaokeToLao('khoi yung br sure va si neo dh').text, 'ຂ້ອຍ ຍັງ ບໍ່ ແນ່ໃຈ ວ່າ ຊິ ແນວໃດ');
  assert.equal(karaokeToLao('chao pai kin khao la wah').text, 'ເຈົ້າ ໄປ ກິນເຂົ້າ ລະ ຫວາ');
  assert.equal(karaokeToLao('pheang tae brk kun hai hu nae neo dh ka daiy').text, 'ພຽງ ແຕ່ ບອກ ກັນ ໃຫ້ ຮູ້ ແໜ່ ແນວໃດ ກະ ໄດ້');
  assert.equal(karaokeToLao('neo ny ka pen nr khn hao').text, 'ແນວ ນີ້ ກະ ເປັນ ເນາະ ຄົນ ເຮົາ');
  assert.equal(karaokeToLao('oiyyy thr day').text, 'ໂອ້ຍ ທໍ່ ເດ');
  assert.equal(karaokeToLao('oiyyy thor day').text, 'ໂອ້ຍ ທໍ່ ເດ');
  assert.equal(karaokeToLao('oiy thr day').text, 'ໂອ້ຍ ທໍ່ ເດ');
  assert.equal(karaokeToLao('sum ny nueng ka').text, 'ຊ່ຳ ນີ້ ໜຶ່ງ ກະ');
  assert.equal(karaokeToLao('khue va day').text, 'ຄື ວ່າ ເດ');
  assert.equal(karaokeToLao('sum lub vk t trng h').text, 'ສຳລັບ ວຽກ ທີ່ ຕ້ອງ ເຮັດ');
  assert.equal(karaokeToLao('sum lup').text, 'ສຳລັບ');
  assert.equal(karaokeToLao('sum niang mart ta than').text, 'ສຳນຽງມາດຕະຖານ');
  assert.equal(karaokeToLao('la bop').text, 'ລະບົບ');
  assert.equal(karaokeToLao('la bob').text, 'ລະບົບ');
  assert.equal(karaokeToLao('su h yh u ni').text, 'ສູ ເຮັດຫຍັງຢູ່ ນິ');
  assert.equal(karaokeToLao('pen dh muan u wah').text, 'ເປັນ ໃດ ມ່ວນ ຢູ່ ຫວາ');
  assert.equal(karaokeToLao('pen dh meuy br').text, 'ເປັນ ໃດ ເມື່ອຍ ບໍ່');
  assert.equal(karaokeToLao('meuy').text, 'ເມື່ອຍ');
  assert.ok(karaokeToLaoAlternatives('thr').some((a) => a.text === 'ທໍ້'));
  assert.equal(laoToKaraoke('ຄື', 'moh').text, 'khue');
  assert.equal(karaokeToLao('br').text, 'ບໍ່');
  assert.equal(karaokeToLao('khn').text, 'ຄົນ');
  assert.equal(karaokeToLao('lw').text, 'ແລ້ວ');
  assert.equal(karaokeToLao('hy').text, 'ໃຫ້');
  assert.equal(karaokeToLao('pn').text, 'ເປັນ');
  assert.equal(karaokeToLao('dr').text, 'ເດີ');
  assert.equal(karaokeToLao('hed y').text, 'ເຮັດຫຍັງ');
  assert.equal(karaokeToLao('hed yung you').text, 'ເຮັດຫຍັງຢູ່');
  assert.equal(karaokeToLao('kin khao leo bor').text, 'ກິນເຂົ້າແລ້ວບໍ່');
  assert.equal(karaokeToLao('zok dee').text, 'ໂຊກດີ');
  assert.equal(karaokeToLao('zuay dae').text, 'ຊ່ວຍແດ່');
});

test('karaokeToLao handles stuck-together words and custom user dict', () => {
  assert.equal(karaokeToLao('sabaideekhopjai').text, 'ສະບາຍດີຂອບໃຈ');
  assert.equal(karaokeToLao('kinkhao').text, 'ກິນເຂົ້າ');
  assert.equal(karaokeToLao('mycustom', { mycustom: 'ຄຳຂອງຂ້ອຍ' }).text, 'ຄຳຂອງຂ້ອຍ');
  assert.equal(laoToKaraoke('ຄຳຂອງຂ້ອຍ', 'chat', { 'ຄຳຂອງຂ້ອຍ': 'khamkhongkhoy' }).text, 'khamkhongkhoy');
});

test('supports multi-variant alternatives like ຄິດຮອດເດ', () => {
  assert.equal(karaokeToLao('khit hrt day').text, 'ຄິດຮອດເດ');
  assert.equal(karaokeToLao('khit hot day').text, 'ຄິດຮອດເດ');
  assert.equal(karaokeToLao('kit hrt day').text, 'ຄິດຮອດເດ');
  const alts = laoToKaraokeAlternatives('ຄິດຮອດເດ', 'chat').map((a) => a.text);
  assert.ok(alts.includes('khit hrt der'));
  assert.ok(alts.includes('khit hot day'));
  assert.ok(alts.includes('kit hot der'));
});

test('supports user-taught shortcuts drk, sh, dh', () => {
  assert.equal(karaokeToLao('drk').text, 'ດອກ');
  assert.equal(karaokeToLao('sh').text, 'ໃສ');
  assert.equal(karaokeToLao('dh').text, 'ໃດ');
  assert.ok(laoToKaraokeAlternatives('ດອກ', 'chat').some((a) => a.text === 'drk'));
  assert.ok(laoToKaraokeAlternatives('ໃສ', 'chat').some((a) => a.text === 'sh'));
  assert.ok(laoToKaraokeAlternatives('ໃດ', 'chat').some((a) => a.text === 'dh'));
});

test('supports -rk and -ok rhyme rule (-ອກ)', () => {
  assert.equal(karaokeToLao('rk').text, 'ອອກ');
  assert.equal(karaokeToLao('ok').text, 'ອອກ');
  assert.equal(karaokeToLao('drk').text, 'ດອກ');
  assert.equal(karaokeToLao('dok').text, 'ດອກ');
  assert.equal(karaokeToLao('brk').text, 'ບອກ');
  assert.equal(karaokeToLao('bok').text, 'ບອກ');
  assert.equal(karaokeToLao('nrk').text, 'ນອກ');
  assert.equal(karaokeToLao('nok').text, 'ນອກ');
  assert.equal(karaokeToLao('krk').text, 'ກອກ');
  assert.equal(karaokeToLao('nrn').text, 'ນອນ');
  assert.equal(karaokeToLao('non').text, 'ນອນ');
  assert.equal(karaokeToLao('srng').text, 'ສອງ');
  assert.equal(karaokeToLao('trp').text, 'ຕອບ');
  assert.equal(karaokeToLao('baiy').text, 'ບາຍ');
  assert.equal(karaokeToLao('kuay').text, 'ກວຍ');
  assert.equal(karaokeToLao('karm').text, 'ກາມ');
  assert.equal(karaokeToLao('sien').text, 'ສຽນ');
  assert.equal(karaokeToLao('ph').text, 'ເພິ່ນ');
  assert.equal(karaokeToLao('phrk').text, 'ພອກ');
  assert.equal(karaokeToLao('drk fah').text, 'ດອກຟ້າ');
  assert.equal(karaokeToLao('drk fa').text, 'ດອກຟ້າ');
  assert.ok(karaokeToLaoAlternatives('ph').some((a) => a.text === 'ໃຜ'));
  assert.ok(karaokeToLaoAlternatives('ph ma').some((a) => a.text.includes('ເພິ່ນ')));
});

test('handles interchangeable equivalents and unknown multi-syllable words', () => {
  assert.equal(karaokeToLao('so fa').text, 'ໂຊຟາ');
  assert.equal(karaokeToLao('sofa').text, 'ໂຊຟາ');
  assert.equal(karaokeToLao('xo fa').text, 'ໂຊຟາ');
  assert.equal(karaokeToLao('mama').text, 'ມາມາ');
  assert.equal(karaokeToLao('papa').text, 'ປາປາ');
  assert.equal(karaokeToLao('baba').text, 'ບາບາ');
  assert.equal(karaokeToLao('kolo').text, 'ໂກໂລ');
  assert.equal(karaokeToLao('h yh u').text, 'ເຮັດຫຍັງຢູ່');
  assert.equal(karaokeToLao('yh').text, 'ຫຍັງ');
});

test('predicts ambiguous shortcuts from sentence context', () => {
  assert.equal(karaokeToLao('ph ma').text, 'ໃຜ ມາ');
  assert.equal(karaokeToLao('ph pai laew').text, 'ເພິ່ນ ໄປ ແລ້ວ');
  assert.equal(karaokeToLao('pai h jao').text, 'ໄປ ຫາ ເຈົ້າ');
  assert.equal(karaokeToLao('dee j').text, 'ດີ ໃຈ');
  assert.equal(karaokeToLao('j pai sh').text, 'ເຈົ້າ ໄປ ໃສ');
  assert.equal(karaokeToLao('y sh').text, 'ຢູ່ ໃສ');
});

test('restores tones for minimal pairs using sentence context', () => {
  assert.equal(karaokeToLao('si khao').text.includes('ຂາວ'), true);
  assert.equal(karaokeToLao('an khao').text.includes('ຂ່າວ'), true);
  assert.equal(karaokeToLao('kin khao').text.includes('ເຂົ້າ'), true);
  assert.equal(karaokeToLao('huean mai').text, 'ເຮືອນ ໃໝ່');
  assert.equal(karaokeToLao('ton mai').text.includes('ໄມ້'), true);
  assert.equal(karaokeToLao('khi ma').text.includes('ມ້າ'), true);
  assert.equal(karaokeToLao('het na').text.includes('ນາ'), true);
  assert.equal(karaokeToLao('pi na').text.includes('ໜ້າ'), true);
  assert.ok(karaokeToLaoAlternatives('khao').some((a) => a.text === 'ຂາວ'));
  assert.ok(karaokeToLaoAlternatives('mai').some((a) => a.text === 'ໄມ້'));
  assert.equal(karaokeToLao('me').text, 'ມີ');
  assert.equal(karaokeToLao('b me').text, 'ບໍ່ມີ');
  assert.equal(karaokeToLao('yark me phua').text, 'ຢາກ ມີ ຜົວ');
  assert.equal(karaokeToLao('yark me fan').text, 'ຢາກ ມີ ແຟນ');
  assert.equal(karaokeToLao('fan dee').text, 'ຝັນດີ');
  assert.equal(karaokeToLao('mia').text, 'ເມຍ');
  assert.equal(karaokeToLao('kin khao kub yh').text, 'ກິນເຂົ້າ ກັບ ຫຍັງ');
  assert.equal(karaokeToLao('kin khao kup yh').text, 'ກິນເຂົ້າ ກັບ ຫຍັງ');
  assert.equal(karaokeToLao('luv').text, 'ຮັກ');
  assert.equal(karaokeToLao('luv u').text, 'ຮັກເຈົ້າ');
  assert.equal(karaokeToLao('miss u').text, 'ຄິດຮອດເຈົ້າ');
  assert.equal(karaokeToLao('thx').text, 'ຂອບໃຈ');
  assert.equal(karaokeToLao('gn').text, 'ຝັນດີ');
  assert.equal(karaokeToLao('jao ok br').text, 'ເຈົ້າ ໂອເຄ ບໍ່');
  assert.equal(karaokeToLao('ork pai sh').text, 'ອອກ ໄປ ໃສ');
  assert.equal(karaokeToLao('ok pai').text, 'ອອກ ໄປ');
  assert.equal(karaokeToLao('np').text, 'ບໍ່ເປັນຫຍັງ');
  assert.equal(karaokeToLao('idk').text, 'ຂ້ອຍບໍ່ຮູ້');
  assert.equal(karaokeToLao('omw').text, 'ກຳລັງໄປ');
  assert.equal(karaokeToLao('lol').text, 'ຮາໆໆ');
  assert.equal(karaokeToLao('idk va h neo dh').text, 'ຂ້ອຍບໍ່ຮູ້ ວ່າ ເຮັດ ແນວໃດ');
  assert.equal(karaokeToLao('khwam').text, 'ຄວາມ');
  assert.equal(karaokeToLao('khuam').text, 'ຄວາມ');
  assert.equal(karaokeToLao('khvam').text, 'ຄວາມ');
  assert.equal(karaokeToLao('khwm').text, 'ຄວາມ');
  assert.equal(karaokeToLao('laiy2').text, 'ຫຼາຍໆ');
  assert.equal(karaokeToLao('lai2').text, 'ຫຼາຍໆ');
  assert.equal(karaokeToLao('dee2').text, 'ດີໆ');
  assert.equal(karaokeToLao('saep2').text, 'ແຊບໆ');
  assert.equal(karaokeToLao('ngam2').text, 'ງາມໆ');
  assert.equal(karaokeToLao('man la2').text, 'ແມ່ນ ລະໆ');
  assert.equal(karaokeToLao('yung b pai').text, 'ຍັງ ບໍ່ ໄປ');
  assert.equal(karaokeToLao('yung huk jao').text, 'ຍັງ ຮັກ ເຈົ້າ');
  assert.equal(karaokeToLao('hed yung').text, 'ເຮັດຫຍັງ');
  assert.equal(karaokeToLao('jao sue yh').text, 'ເຈົ້າຊື່ຫຍັງ');
  assert.equal(karaokeToLao('jao zue yh').text, 'ເຈົ້າຊື່ຫຍັງ');
  assert.equal(karaokeToLao('chao sue yang').text, 'ເຈົ້າຊື່ຫຍັງ');
  assert.equal(karaokeToLao('chao zue yang').text, 'ເຈົ້າຊື່ຫຍັງ');
  assert.equal(karaokeToLao('kin khao leo br').text, 'ກິນເຂົ້າແລ້ວບໍ');
  assert.equal(karaokeToLao('khit hrt der').text, 'ຄິດຮອດເດີ້');
  assert.equal(karaokeToLao('kit hot der').text, 'ຄິດຮອດເດີ້');
  assert.equal(karaokeToLao('khrop jai lai2').text, 'ຂອບໃຈຫຼາຍໆ');
  assert.equal(karaokeToLao('khrop jai laiy2').text, 'ຂອບໃຈຫຼາຍໆ');
  assert.equal(karaokeToLao('khrop jai').text, 'ຂອບໃຈ');
  assert.equal(karaokeToLao('hyu').text, 'ເຮັດຫຍັງຢູ່');
  assert.equal(karaokeToLao('h y u').text, 'ເຮັດຫຍັງຢູ່');
  assert.equal(karaokeToLao('khoi br hu va h neo dh').text, 'ຂ້ອຍບໍ່ຮູ້ວ່າເຮັດແນວໃດ');
  assert.equal(karaokeToLao('hu').text, 'ຮູ້');
  assert.equal(karaokeToLao('br pen yh').text, 'ບໍ່ເປັນຫຍັງ');
  assert.equal(karaokeToLao('b pen yh').text, 'ບໍ່ເປັນຫຍັງ');
  // Repeated horizontal spaces should still match phrases
  assert.equal(karaokeToLao('sa  bai  dee').text, 'ສະບາຍດີ');
  assert.equal(karaokeToLao('khrop   jai   laiy2').text, 'ຂອບໃຈຫຼາຍໆ');
  assert.equal(karaokeToLao('yu sh').text, 'ຢູ່ໃສ');
  assert.equal(karaokeToLao('u sh').text, 'ຢູ່ໃສ');
  assert.equal(karaokeToLao('yu').text, 'ຢູ່');
  assert.equal(karaokeToLao('sue duang hun va').text, 'ຊື່ ດວງ ຫັ້ນ ຫວາ');
  assert.equal(karaokeToLao('duang').text, 'ດວງ');
  assert.equal(karaokeToLao('suan').text, 'ສວນ');
  assert.equal(karaokeToLao('buak').text, 'ບວກ');
  assert.equal(karaokeToLao('hun').text, 'ຫັ້ນ');
  assert.equal(karaokeToLao('Aw hn phonsavan sbc').text, 'ອ່າວ ຮຽນ ພອນສະຫວັນ ສະບໍ');
  assert.equal(karaokeToLao('bc').text, 'ເບາະ');
  assert.equal(karaokeToLao('nc').text, 'ເນາະ');
  assert.equal(karaokeToLao('pc').text, 'ເປາະ');
  assert.equal(karaokeToLao('lc').text, 'ເລາະ');
  assert.equal(karaokeToLao('phc').text, 'ເພາະ');
  assert.equal(karaokeToLao('jc').text, 'ເຈາະ');
  assert.ok(karaokeToLaoAlternatives('sbc').some((a) => a.text === 'ສະເບາະ'));
  assert.ok(karaokeToLaoAlternatives('sue').some((a) => a.text === 'ຊື້'));
  assert.ok(karaokeToLaoAlternatives('yung').some((a) => a.text === 'ຍັງ'));
  assert.ok(laoToKaraokeAlternatives('ຄວາມ', 'chat').some((a) => a.text === 'khuam'));
  assert.ok(karaokeToLaoAlternatives('me').some((a) => a.text === 'ແມ່'));
});
