/**
 * Lao <-> Lao Karaoke (Romanization) Transliteration Engine
 * Supports 3 styles:
 * - 'chat' (ພິມລົມ - Casual Lao chat style)
 * - 'moh'  (MoH 2020 - Lao Ministry of Health 2020 standard)
 * - 'bgn'  (BGN/PCGN standard)
 */

export const STYLES = {
  chat: {
    id: 'chat',
    label: 'ພິມລົມ (Chat)',
    description: 'ແບບທີ່ຄົນລາວນິຍົມພິມລົມກັນທົ່ວໄປໃນ Facebook, Messenger, WhatsApp',
  },
  moh: {
    id: 'moh',
    label: 'MoH 2020',
    description: 'ມາດຕະຖານກະຊວງສາທາລະນະສຸກ ປີ 2020',
  },
  bgn: {
    id: 'bgn',
    label: 'BGN/PCGN',
    description: 'ມາດຕະຖານສາກົນ BGN/PCGN ສຳລັບຊື່ສະຖານທີ່ ແລະ ເອກະສານ',
  },
};

// Common Lao words dictionary for high-accuracy word segmentation & natural romanization
export const WORD_DICT = {
  'ສະບາຍດີ': { chat: 'sa bai dee', moh: 'sabaidi', bgn: 'sabaidi' },
  'ຂອບໃຈ': { chat: 'khop jai', moh: 'khopchai', bgn: 'khopchai' },
  'ບໍ່ເປັນຫຍັງ': { chat: 'bor pen yung', moh: 'bo pen nyang', bgn: 'bo pen gnang' },
  'ຄາລາໂອເກະ': { chat: 'ka la o ke', moh: 'kalaoke', bgn: 'kalaoke' },
  'ວຽງຈັນ': { chat: 'vieng chan', moh: 'viangchan', bgn: 'viangchan' },
  'ຫຼວງພະບາງ': { chat: 'luang pha bang', moh: 'louangphabang', bgn: 'louangphabang' },
  'ປະເທດລາວ': { chat: 'pa thet lao', moh: 'pathet lao', bgn: 'pathét lao' },
  'ພາສາລາວ': { chat: 'pha sa lao', moh: 'phasa lao', bgn: 'phasa lao' },
  'ຂ້ອຍ': { chat: 'khoy', moh: 'khoi', bgn: 'khoi' },
  'ເຈົ້າ': { chat: 'jao', moh: 'chao', bgn: 'chao' },
  'ຊື່': { chat: 'sue', moh: 'xu', bgn: 'xu' },
  'ເດີ້': { chat: 'der', moh: 'deu', bgn: 'deu' },
  'ເດີ': { chat: 'der', moh: 'deu', bgn: 'deu' },
  'ແນວ': { chat: 'neo', moh: 'naeo', bgn: 'nèo' },
  'ຢູ່': { chat: 'yu', moh: 'you', bgn: 'you' },
  'ດອກຟ້າ': { chat: 'drk fah', moh: 'dok fa', bgn: 'dok fa' },
  'ໂດຍ': { chat: 'doy', moh: 'doi', bgn: 'doi' },
  'ບໍ່': { chat: 'bor', moh: 'bo', bgn: 'bo' },
  'ແມ່ນ': { chat: 'maen', moh: 'maen', bgn: 'mèn' },
  'ເປັນ': { chat: 'pen', moh: 'pen', bgn: 'pen' },
  'ຫຍັງ': { chat: 'yung', moh: 'nyang', bgn: 'gnang' },
  'ຢູ່ໃສ': { chat: 'yu sai', moh: 'yousai', bgn: 'yousai' },
  'ເຮັດ': { chat: 'het', moh: 'het', bgn: 'het' },
  'ເຮັດວຽກ': { chat: 'het viak', moh: 'het viak', bgn: 'het viak' },
  'ເຮັດຫຍັງ': { chat: 'het yung', moh: 'het nyang', bgn: 'het gnang' },
  'ກິນເຂົ້າ': { chat: 'kin khao', moh: 'kin khao', bgn: 'kin khao' },
  'ແຊບ': { chat: 'saep', moh: 'saep', bgn: 'sèp' },
  'ຮັກ': { chat: 'hak', moh: 'hak', bgn: 'hak' },
  'ຄິດຮອດ': { chat: 'khit hot', moh: 'khithot', bgn: 'khithot' },
  'ມື້ນີ້': { chat: 'meu nee', moh: 'mu ni', bgn: 'mu ni' },
  'ມື້ອື່ນ': { chat: 'meu eun', moh: 'mu un', bgn: 'mu un' },
  'ມື້ວານ': { chat: 'meu van', moh: 'mu van', bgn: 'mu van' },
  'ຕອນເຊົ້າ': { chat: 'torn sao', moh: 'ton sao', bgn: 'ton sao' },
  'ຕອນແລງ': { chat: 'torn laeng', moh: 'ton laeng', bgn: 'ton lèng' },
  'ກາງຄືນ': { chat: 'kang kheun', moh: 'kang khun', bgn: 'kang khun' },
  'ເທົ່າໃດ': { chat: 'thao dai', moh: 'thao dai', bgn: 'thao dai' },
  'ລາຄາ': { chat: 'la kha', moh: 'lakha', bgn: 'lakha' },
  'ຫຼາຍ': { chat: 'lai', moh: 'lai', bgn: 'lai' },
  'ໜ້ອຍ': { chat: 'noy', moh: 'noi', bgn: 'noi' },
  'ງາມ': { chat: 'ngam', moh: 'ngam', bgn: 'ngam' },
  'ດີ': { chat: 'dee', moh: 'di', bgn: 'di' },
  'ໄດ້': { chat: 'dai', moh: 'dai', bgn: 'dai' },
  'ໄປ': { chat: 'pai', moh: 'pai', bgn: 'pai' },
  'ມາ': { chat: 'ma', moh: 'ma', bgn: 'ma' },
  'ກັບ': { chat: 'kap', moh: 'kap', bgn: 'kap' },
  'ສາມາດ': { chat: 'sa mat', moh: 'samat', bgn: 'samat' },
  'ສຳລັບ': { chat: 'sum lub', moh: 'samlap', bgn: 'samlap' },
  'ສຳນຽງ': { chat: 'sum niang', moh: 'samniang', bgn: 'samniang' },
  'ມາດຕະຖານ': { chat: 'mart ta than', moh: 'mattathan', bgn: 'mattathan' },
  'ສຳນຽງມາດຕະຖານ': { chat: 'sum niang mart ta than', moh: 'samniang mattathan', bgn: 'samniang mattathan' },
  'ລະບົບ': { chat: 'la bop', moh: 'labop', bgn: 'labop' },
  'ລະບອບ': { chat: 'la bob', moh: 'labop', bgn: 'labop' },
  'ມ່ວນ': { chat: 'muan', moh: 'mouan', bgn: 'mouan' },
  'ເມື່ອຍ': { chat: 'meuy', moh: 'mueai', bgn: 'meuay' },
  'ໜາວ': { chat: 'naow', moh: 'nao', bgn: 'nao' },
  'ແຮງ': { chat: 'haeng', moh: 'haeng', bgn: 'hèng' },
  'ດຽວນີ້': { chat: 'dw ny', moh: 'diaoni', bgn: 'diaoni' },
  'ເພື່ອ': { chat: 'pheua', moh: 'phuea', bgn: 'pheua' },
  'ໜຶ່ງ': { chat: 'nueng', moh: 'nueng', bgn: 'neung' },
  'ຊ່ຳ': { chat: 'sum', moh: 'xam', bgn: 'xam' },
  'ຕ້ອງ': { chat: 'trng', moh: 'tong', bgn: 'tong' },
  'ສູ': { chat: 'su', moh: 'sou', bgn: 'sou' },
  'ແນ່ໃຈ': { chat: 'nae jai', moh: 'nae chai', bgn: 'nè chai' },
  'ແລ້ວ': { chat: 'laew', moh: 'laeo', bgn: 'lèo' },
  'ຍັງ': { chat: 'yung', moh: 'nyang', bgn: 'gnang' },
  'ກຳລັງ': { chat: 'kam lang', moh: 'kamlang', bgn: 'kamlang' },
  'ຕ້ອງການ': { chat: 'tong kan', moh: 'tongkan', bgn: 'tongkan' },
  'ຊ່ວຍ': { chat: 'suay', moh: 'souai', bgn: 'souai' },
  'ຂໍໂທດ': { chat: 'khor thot', moh: 'khothot', bgn: 'khothot' },
  'ຍິນດີ': { chat: 'nyin dee', moh: 'nyindi', bgn: 'gnindi' },
  'ໂຊກດີ': { chat: 'sok dee', moh: 'sokdi', bgn: 'sokdi' },
  'ຝັນດີ': { chat: 'fan dee', moh: 'fandi', bgn: 'fandi' },
  'ນ້ຳ': { chat: 'nam', moh: 'nam', bgn: 'nam' },
  'ເຂົ້າ': { chat: 'khao', moh: 'khao', bgn: 'khao' },
  'ຄົນ': { chat: 'khon', moh: 'khon', bgn: 'khon' },
  'ເພື່ອນ': { chat: 'pheuan', moh: 'phuan', bgn: 'phuan' },
  'ໝູ່': { chat: 'mu', moh: 'mou', bgn: 'mou' },
  'ເຮືອນ': { chat: 'heuan', moh: 'huan', bgn: 'huan' },
  'ວຽກ': { chat: 'viak', moh: 'viak', bgn: 'viak' },
  'ໂຮງຮຽນ': { chat: 'hong hian', moh: 'honghian', bgn: 'honghian' },
  'ຮ້ານອາຫານ': { chat: 'han a han', moh: 'han ahan', bgn: 'han ahan' },
  'ສະໜາມບິນ': { chat: 'sa nam bin', moh: 'sanambin', bgn: 'sanambin' },
};

const LAO_DIGITS = {
  '໐': '0', '໑': '1', '໒': '2', '໓': '3', '໔': '4',
  '໕': '5', '໖': '6', '໗': '7', '໘': '8', '໙': '9',
};

const INITIALS = {
  'ກ': { chat: 'k', moh: 'k', bgn: 'k' },
  'ຂ': { chat: 'kh', moh: 'kh', bgn: 'kh' },
  'ຄ': { chat: 'kh', moh: 'kh', bgn: 'kh' },
  'ງ': { chat: 'ng', moh: 'ng', bgn: 'ng' },
  'ຈ': { chat: 'j', moh: 'ch', bgn: 'ch' },
  'ສ': { chat: 's', moh: 's', bgn: 's' },
  'ຊ': { chat: 's', moh: 'x', bgn: 'x' },
  'ຍ': { chat: 'ny', moh: 'ny', bgn: 'gn' },
  'ດ': { chat: 'd', moh: 'd', bgn: 'd' },
  'ຕ': { chat: 't', moh: 't', bgn: 't' },
  'ຖ': { chat: 'th', moh: 'th', bgn: 'th' },
  'ທ': { chat: 'th', moh: 'th', bgn: 'th' },
  'ນ': { chat: 'n', moh: 'n', bgn: 'n' },
  'ບ': { chat: 'b', moh: 'b', bgn: 'b' },
  'ປ': { chat: 'p', moh: 'p', bgn: 'p' },
  'ຜ': { chat: 'ph', moh: 'ph', bgn: 'ph' },
  'ຝ': { chat: 'f', moh: 'f', bgn: 'f' },
  'ພ': { chat: 'ph', moh: 'ph', bgn: 'ph' },
  'ຟ': { chat: 'f', moh: 'f', bgn: 'f' },
  'ມ': { chat: 'm', moh: 'm', bgn: 'm' },
  'ຢ': { chat: 'y', moh: 'y', bgn: 'y' },
  'ຣ': { chat: 'r', moh: 'r', bgn: 'r' },
  'ລ': { chat: 'l', moh: 'l', bgn: 'l' },
  'ວ': { chat: 'v', moh: 'v', bgn: 'v' },
  'ຫ': { chat: 'h', moh: 'h', bgn: 'h' },
  'ອ': { chat: '', moh: '', bgn: '' },
  'ຮ': { chat: 'h', moh: 'h', bgn: 'h' },
  'ໜ': { chat: 'n', moh: 'n', bgn: 'n' },
  'ໝ': { chat: 'm', moh: 'm', bgn: 'm' },
  'ຫງ': { chat: 'ng', moh: 'ng', bgn: 'ng' },
  'ຫຍ': { chat: 'ny', moh: 'ny', bgn: 'gn' },
  'ຫນ': { chat: 'n', moh: 'n', bgn: 'n' },
  'ຫມ': { chat: 'm', moh: 'm', bgn: 'm' },
  'ຫຼ': { chat: 'l', moh: 'l', bgn: 'l' },
  'ຫລ': { chat: 'l', moh: 'l', bgn: 'l' },
  'ຫວ': { chat: 'v', moh: 'v', bgn: 'v' },
  'ຫຣ': { chat: 'r', moh: 'r', bgn: 'r' },
};

const FINALS = {
  'ກ': { chat: 'k', moh: 'k', bgn: 'k' },
  'ງ': { chat: 'ng', moh: 'ng', bgn: 'ng' },
  'ດ': { chat: 't', moh: 't', bgn: 't' },
  'ນ': { chat: 'n', moh: 'n', bgn: 'n' },
  'ບ': { chat: 'p', moh: 'p', bgn: 'p' },
  'ມ': { chat: 'm', moh: 'm', bgn: 'm' },
  'ຍ': { chat: 'y', moh: 'i', bgn: 'i' },
  'ວ': { chat: 'w', moh: 'o', bgn: 'o' },
  // Rare/loanword finals
  'ຈ': { chat: 't', moh: 't', bgn: 't' },
  'ສ': { chat: 't', moh: 't', bgn: 't' },
  'ຊ': { chat: 't', moh: 't', bgn: 't' },
  'ຕ': { chat: 't', moh: 't', bgn: 't' },
  'ທ': { chat: 't', moh: 't', bgn: 't' },
  'ປ': { chat: 'p', moh: 'p', bgn: 'p' },
  'ພ': { chat: 'p', moh: 'p', bgn: 'p' },
  'ຟ': { chat: 'p', moh: 'p', bgn: 'p' },
  'ລ': { chat: 'n', moh: 'n', bgn: 'n' },
  'ຣ': { chat: 'n', moh: 'n', bgn: 'n' },
};

const LEADING_VOWELS = new Set(['ເ', 'ແ', 'ໂ', 'ໃ', 'ໄ']);
const TONE_MARKS = new Set(['່', '້', '໊', '໋', '໌']);
const DIACRITIC_VOWELS = new Set(['ັ', 'ິ', 'ີ', 'ຶ', 'ື', 'ຸ', 'ູ', 'ົ', 'ໍ', 'ຽ']);
const POST_VOWELS = new Set(['ະ', 'າ', 'ຳ', 'ອ', 'ວ', 'ຍ']);
const CLUSTER_SECONDS = new Set(['ວ', 'ລ', 'ຣ']);
const CLUSTER_FIRSTS = new Set(['ກ', 'ຂ', 'ຄ', 'ງ', 'ຈ', 'ສ', 'ຊ', 'ຕ', 'ທ', 'ປ', 'ພ', 'ຟ', 'ລ']);

const isConsonant = (ch) => ch && (ch in INITIALS);
const isLaoChar = (ch) => ch && ch >= '\u0E80' && ch <= '\u0EFF';

function getVowelRoman(pattern, hasFinal, style) {
  // Exact vowel pattern mappings
  const map = {
    'ະ': { chat: 'a', moh: 'a', bgn: 'a' },
    'ັ': { chat: 'a', moh: 'a', bgn: 'a' },
    'າ': { chat: 'a', moh: 'a', bgn: 'a' },
    'ຳ': { chat: 'am', moh: 'am', bgn: 'am' },
    'ິ': { chat: 'i', moh: 'i', bgn: 'i' },
    'ີ': { chat: hasFinal ? 'i' : 'ee', moh: 'i', bgn: 'i' },
    'ຶ': { chat: 'eu', moh: 'ue', bgn: 'u' },
    'ື': { chat: 'eu', moh: 'ue', bgn: 'u' },
    'ຸ': { chat: 'u', moh: 'ou', bgn: 'ou' },
    'ູ': { chat: 'u', moh: 'ou', bgn: 'ou' },
    'ົ': { chat: 'o', moh: 'o', bgn: 'o' },
    '-ົ': { chat: 'o', moh: 'o', bgn: 'ô' },
    '-ັ': { chat: 'a', moh: 'a', bgn: 'a' },
    'ໍ': { chat: 'or', moh: 'o', bgn: 'o' },
    'ອ': { chat: 'or', moh: 'o', bgn: 'o' },
    'ເ-ະ': { chat: 'e', moh: 'e', bgn: 'é' },
    'ເ-ັ': { chat: 'e', moh: 'e', bgn: 'é' },
    'ເ-': { chat: 'e', moh: 'e', bgn: 'é' },
    'ແ-ະ': { chat: 'ae', moh: 'ae', bgn: 'è' },
    'ແ-ັ': { chat: 'ae', moh: 'ae', bgn: 'è' },
    'ແ-': { chat: 'ae', moh: 'ae', bgn: 'è' },
    'ໂ-ະ': { chat: 'o', moh: 'o', bgn: 'ô' },
    'ໂ-': { chat: 'o', moh: 'o', bgn: 'ô' },
    'ໃ-': { chat: 'ai', moh: 'ai', bgn: 'ai' },
    'ໄ-': { chat: 'ai', moh: 'ai', bgn: 'ai' },
    'ເ-າະ': { chat: 'or', moh: 'o', bgn: 'o' },
    'ເ-ົາ': { chat: 'ao', moh: 'ao', bgn: 'ao' },
    'ເ-ົາະ': { chat: 'ao', moh: 'ao', bgn: 'ao' },
    'ເ-ິ': { chat: 'eu', moh: 'eu', bgn: 'eu' },
    'ເ-ີ': { chat: 'eu', moh: 'eu', bgn: 'eu' },
    'ເ-ີຍ': { chat: 'euy', moh: 'eui', bgn: 'eui' },
    'ເ-ຍ': { chat: 'ia', moh: 'ia', bgn: 'ia' },
    'ເ-ັຍ': { chat: 'ia', moh: 'ia', bgn: 'ia' },
    'ເ-ັຍະ': { chat: 'ia', moh: 'ia', bgn: 'ia' },
    'ເ-ືອ': { chat: 'eua', moh: 'ua', bgn: 'ua' },
    'ເ-ຶອ': { chat: 'eua', moh: 'ua', bgn: 'ua' },
    '-ົວ': { chat: 'ua', moh: 'oua', bgn: 'oua' },
    '-ົວະ': { chat: 'ua', moh: 'oua', bgn: 'oua' },
    '-ັວ': { chat: 'ua', moh: 'oua', bgn: 'oua' },
    '-ຽ': { chat: 'ia', moh: 'ia', bgn: 'ia' },
    '-ຽວ': { chat: 'iao', moh: 'iao', bgn: 'iao' },
    '': { chat: 'o', moh: 'o', bgn: 'o' }, // inherent vowel (e.g. ຄົນ, ກົບ, ນົກ)
  };

  if (map[pattern]) return map[pattern][style];

  // Fallback heuristics for composite patterns
  if (pattern.startsWith('ເ') && pattern.includes('ື') && pattern.includes('ອ')) {
    return style === 'chat' ? 'eua' : 'ua';
  }
  if (pattern.startsWith('ເ') && pattern.includes('ົ') && pattern.includes('າ')) {
    return 'ao';
  }
  if (pattern.startsWith('ເ') && (pattern.includes('ິ') || pattern.includes('ີ'))) {
    return 'eu';
  }
  if (pattern.startsWith('ເ') && pattern.includes('ຍ')) {
    return 'ia';
  }
  if (pattern.startsWith('ແ')) return style === 'bgn' ? 'è' : 'ae';
  if (pattern.startsWith('ໂ')) return style === 'bgn' ? 'ô' : 'o';
  if (pattern.startsWith('ເ')) return style === 'bgn' ? 'é' : 'e';
  if (pattern.startsWith('ໃ') || pattern.startsWith('ໄ')) return 'ai';
  if (pattern.includes('ົວ') || pattern.includes('ັວ')) return style === 'chat' ? 'ua' : 'oua';
  if (pattern.includes('ຽ')) return 'ia';
  if (pattern.includes('າ')) return 'a';
  if (pattern.includes('ີ') || pattern.includes('ິ')) return 'i';
  if (pattern.includes('ູ') || pattern.includes('ຸ')) return style === 'chat' ? 'u' : 'ou';
  if (pattern.includes('ື') || pattern.includes('ຶ')) return style === 'chat' ? 'eu' : 'u';
  if (pattern.includes('ໍ') || pattern.includes('ອ')) return style === 'chat' ? 'or' : 'o';
  return 'a';
}

// Sorted dictionary keys by length descending for greedy matching
const SORTED_DICT_KEYS = Object.keys(WORD_DICT).sort((a, b) => b.length - a.length);

/**
 * Transliterate a single Lao syllable starting at `start` in `text`.
 * Returns { roman, nextIndex, raw }.
 */
function parseLaoSyllable(text, start, style) {
  let i = start;
  const len = text.length;

  let leading = '';
  if (LEADING_VOWELS.has(text[i])) {
    leading = text[i];
    i++;
  }

  // Initial consonant
  if (i >= len || !isConsonant(text[i])) {
    return { roman: leading || text[start], nextIndex: start + 1, raw: text.slice(start, start + 1) };
  }

  let initial = text[i];
  i++;

  // Check ຫ + consonant digraph (ຫງ, ຫຍ, ຫນ, ຫມ, ຫລ, ຫວ, ຫຣ)
  if (initial === 'ຫ' && i < len && (`ຫ${text[i]}` in INITIALS)) {
    initial = `ຫ${text[i]}`;
    i++;
  } else if (
    CLUSTER_FIRSTS.has(initial) &&
    i < len &&
    CLUSTER_SECONDS.has(text[i]) &&
    text[i + 1] !== '໌' &&
    // Ensure the second consonant is not acting as a vowel/final with no following vowel
    (i + 1 < len && (DIACRITIC_VOWELS.has(text[i + 1]) || POST_VOWELS.has(text[i + 1]) || TONE_MARKS.has(text[i + 1]) || isConsonant(text[i + 1])))
  ) {
    // Special check: in ລວມ or ຄວນ, ວ is vowel 'ua' if followed by final consonant and no vowel!
    // Only treat as cluster if followed by a vowel (like ຄວາມ, ຂວາ, ກວ້າງ)
    const next = text[i + 1];
    if (next === 'າ' || next === 'ັ' || next === 'ິ' || next === 'ີ' || next === 'ະ' || TONE_MARKS.has(next)) {
      if (text[i] === 'ວ' && !['າ', 'ັ', 'ິ', 'ີ', 'ະ'].includes(next)) {
        // Might be tone mark on ົວ/ັວ, don't consume as cluster
      } else {
        initial += text[i];
        i++;
      }
    }
  }

  // Collect diacritic vowels & tone marks
  let diacritics = '';
  while (i < len && (DIACRITIC_VOWELS.has(text[i]) || TONE_MARKS.has(text[i]))) {
    if (DIACRITIC_VOWELS.has(text[i])) {
      diacritics += text[i];
    }
    i++;
  }

  // Collect post-consonant vowels (ະ, າ, ຳ)
  let post = '';
  if (i < len && (text[i] === 'ະ' || text[i] === 'າ' || text[i] === 'ຳ')) {
    post += text[i];
    i++;
    // Handle trailing ະ after າ/ົວ/ເ-ົາ e.g. ເ-າະ
    if (i < len && text[i] === 'ະ') {
      post += text[i];
      i++;
    }
  }

  // Handle ອ or ວ acting as vowel (e.g. ກອດ, ນອນ, ບໍ່, ບວກ, ລວມ, ເ-ືອ)
  if (i < len && text[i] === 'ອ' && !post.includes('າ') && !post.includes('ຳ')) {
    // Lookahead: if ອ is followed by a vowel, ອ is the initial of the next syllable
    const afterO = text[i + 1];
    if (!afterO || (!DIACRITIC_VOWELS.has(afterO) && !POST_VOWELS.has(afterO) && !TONE_MARKS.has(afterO))) {
      post += 'ອ';
      i++;
    }
  }

  if (i < len && text[i] === 'ວ' && (diacritics.includes('ົ') || diacritics.includes('ັ'))) {
    post += 'ວ';
    i++;
    if (i < len && text[i] === 'ະ') {
      post += 'ະ';
      i++;
    }
  } else if (i < len && text[i] === 'ວ' && !diacritics && !post) {
    // Handle ວ acting as vowel -ua- before a final consonant (e.g. ສວນ -> suan, ດວງ -> duang, ບວກ -> buak)
    const afterV = text[i + 1];
    const afterFinal = text[i + 2];
    const afterFinalIsVowel = afterFinal && (DIACRITIC_VOWELS.has(afterFinal) || POST_VOWELS.has(afterFinal) || TONE_MARKS.has(afterFinal));
    if (afterV && (afterV in FINALS) && !afterFinalIsVowel) {
      post = 'ົວ';
      i++;
    }
  }

  // Check if there is a final consonant
  let finalCons = '';
  if (i < len && (text[i] in FINALS) && !post.includes('ະ') && !post.includes('ຳ')) {
    const cand = text[i];
    const next = text[i + 1];
    // Skip silent consonant marked with thanthakhat (໌) e.g. ໄຟລ໌ -> fai
    if (next === '໌') {
      i += 2;
    } else {
      // Candidate is a final consonant ONLY if it is NOT followed by a vowel or tone mark
      const nextStartsVowel = next && (DIACRITIC_VOWELS.has(next) || POST_VOWELS.has(next) || TONE_MARKS.has(next));
      if (!nextStartsVowel) {
        finalCons = cand;
        i++;
      }
    }
  }

  // Build vowel pattern key
  let pattern = '';
  if (leading) {
    pattern = `${leading}-${diacritics}${post}`;
  } else if (diacritics || post) {
    pattern = diacritics.includes('ົ') || diacritics.includes('ັ') || diacritics.includes('ຽ')
      ? `-${diacritics}${post}`
      : `${diacritics}${post}`;
  }

  // Format initial
  let initRoman = '';
  if (initial.length === 2 && !(initial in INITIALS)) {
    const c1 = INITIALS[initial[0]]?.[style] ?? '';
    const c2 = initial[1] === 'ວ' ? (style === 'chat' ? 'w' : 'v') : (INITIALS[initial[1]]?.[style] ?? '');
    initRoman = c1 + c2;
  } else {
    initRoman = INITIALS[initial]?.[style] ?? '';
  }

  let vowelRoman = getVowelRoman(pattern, Boolean(finalCons), style);
  let finalRoman = finalCons ? (FINALS[finalCons]?.[style] ?? '') : '';

  // Smooth common diphthongs with final ຍ / ວ
  if (finalCons === 'ຍ') {
    if (pattern === 'າ' || pattern === 'ັ') {
      vowelRoman = 'a';
      finalRoman = style === 'chat' ? 'i' : 'i';
    } else if (pattern === 'ອ' || pattern === 'ໍ') {
      vowelRoman = style === 'chat' ? 'o' : 'o';
      finalRoman = style === 'chat' ? 'y' : 'i';
    } else if (pattern === 'ເ-ີ') {
      vowelRoman = 'eu';
      finalRoman = style === 'chat' ? 'y' : 'i';
    } else if (pattern === '-ົວ') {
      vowelRoman = 'ua';
      finalRoman = style === 'chat' ? 'y' : 'i';
    }
  } else if (finalCons === 'ວ') {
    if (pattern === 'າ') {
      vowelRoman = 'a';
      finalRoman = 'o';
    } else if (pattern === 'ແ-') {
      vowelRoman = style === 'bgn' ? 'è' : 'ae';
      finalRoman = style === 'chat' ? 'w' : 'o';
    } else if (pattern === 'ເ-') {
      vowelRoman = style === 'bgn' ? 'é' : 'e';
      finalRoman = style === 'chat' ? 'w' : 'o';
    } else if (pattern === 'ິ') {
      vowelRoman = 'i';
      finalRoman = style === 'chat' ? 'w' : 'o';
    } else if (pattern === '-ຽ') {
      vowelRoman = 'ia';
      finalRoman = 'o';
    }
  }

  // Inherent vowel adjustment: if no vowel pattern and no final consonant, default to 'a' (e.g. ສະ, ພະ, ນະ)
  if (!pattern && !finalCons) {
    vowelRoman = 'a';
  }

  return {
    roman: `${initRoman}${vowelRoman}${finalRoman}`,
    nextIndex: i,
    raw: text.slice(start, i),
  };
}

/**
 * Convert Lao text to Lao Karaoke.
 * Returns { text, tokens } where tokens is an array of { raw, roman, isLao }.
 */
export function laoToKaraoke(input, style = 'chat', customDict = {}) {
  if (!input) return { text: '', tokens: [] };

  const customKeys = Object.keys(customDict || {}).sort((a, b) => b.length - a.length);
  const tokens = [];
  let i = 0;
  let lastSyllableRoman = '';

  while (i < input.length) {
    const ch = input[i];

    // Check user-taught custom dictionary first
    let matchedCustom = null;
    for (const key of customKeys) {
      if (key && input.startsWith(key, i)) {
        matchedCustom = key;
        break;
      }
    }
    if (matchedCustom) {
      const roman = customDict[matchedCustom];
      tokens.push({ raw: matchedCustom, roman, isLao: true });
      lastSyllableRoman = roman;
      i += matchedCustom.length;
      continue;
    }

    // Lao digits
    if (ch in LAO_DIGITS) {
      tokens.push({ raw: ch, roman: LAO_DIGITS[ch], isLao: true });
      i++;
      continue;
    }

    // Repetition mark ໆ
    if (ch === 'ໆ') {
      const rep = lastSyllableRoman || '';
      tokens.push({ raw: ch, roman: rep, isLao: true });
      i++;
      continue;
    }

    // Non-Lao characters (spaces, punctuation, English, newlines)
    if (!isLaoChar(ch)) {
      let j = i;
      while (j < input.length && !isLaoChar(input[j])) j++;
      const raw = input.slice(i, j);
      tokens.push({ raw, roman: raw, isLao: false });
      i = j;
      continue;
    }

    // Check dictionary match first
    let matchedDict = null;
    for (const word of SORTED_DICT_KEYS) {
      if (input.startsWith(word, i)) {
        matchedDict = word;
        break;
      }
    }

    if (matchedDict) {
      const roman = WORD_DICT[matchedDict][style] || WORD_DICT[matchedDict].chat;
      tokens.push({ raw: matchedDict, roman, isLao: true });
      lastSyllableRoman = roman;
      i += matchedDict.length;
      continue;
    }

    // Fallback to syllable parser
    const res = parseLaoSyllable(input, i, style);
    tokens.push({ raw: res.raw, roman: res.roman, isLao: true });
    if (res.roman) lastSyllableRoman = res.roman;
    i = res.nextIndex;
  }

  // Join tokens with smart spacing between adjacent Lao tokens
  let out = '';
  for (let k = 0; k < tokens.length; k++) {
    const cur = tokens[k];
    const prev = tokens[k - 1];
    if (k > 0 && cur.isLao && prev.isLao && cur.roman && prev.roman) {
      out += ' ';
    }
    out += cur.roman;
  }

  return { text: out, tokens };
}

// Build reverse dictionary for Karaoke -> Lao
export const REVERSE_DICT = {};
for (const [lao, forms] of Object.entries(WORD_DICT)) {
  for (const form of Object.values(forms)) {
    const key = form.toLowerCase();
    if (!(key in REVERSE_DICT)) {
      REVERSE_DICT[key] = lao;
    }
  }
}
// Extra common chat variants
Object.assign(REVERSE_DICT, {
  'sabaidee': 'ສະບາຍດີ',
  'sa bai dee': 'ສະບາຍດີ',
  'sa baiy dee': 'ສະບາຍດີ',
  'sa baiy di': 'ສະບາຍດີ',
  'sa baiy dy': 'ສະບາຍດີ',
  'sabaiy dee': 'ສະບາຍດີ',
  'sah bai dee': 'ສະບາຍດີ',
  'sah baiy di': 'ສະບາຍດີ',
  'sabai dee': 'ສະບາຍດີ',
  'sabaidi': 'ສະບາຍດີ',
  'khopjai': 'ຂອບໃຈ',
  'khop jai': 'ຂອບໃຈ',
  'khobchai': 'ຂອບໃຈ',
  'khob jai': 'ຂອບໃຈ',
  'khop jai': 'ຂອບໃຈ',
  'khop chai': 'ຂອບໃຈ',
  'bo': 'ບໍ່',
  'bor': 'ບໍ່',
  'chao': 'ເຈົ້າ',
  'jao': 'ເຈົ້າ',
  'doi': 'ໂດຍ',
  'doy': 'ໂດຍ',
  'khoi': 'ຂ້ອຍ',
  'khoy': 'ຂ້ອຍ',
  'yang': 'ຫຍັງ',
  'yang': 'ຫຍັງ',
  'gnang': 'ຫຍັງ',
  'der': 'ເດີ',
  'deu': 'ເດີ',
  'na': 'ນະ',
  'la': 'ລະ',
  'leo': 'ແລ້ວ',
  'laeo': 'ແລ້ວ',
  'laew': 'ແລ້ວ',
  'khao': 'ເຂົ້າ',
  'kin': 'ກິນ',
  'hak': 'ຮັກ',
  'pai': 'ໄປ',
  'ma': 'ມາ',
  'dai': 'ໄດ້',
  'dee': 'ດີ',
  'di': 'ດີ',
  'ngam': 'ງາມ',
  'saep': 'ແຊບ',
  'sep': 'ແຊບ',
  'lao': 'ລາວ',
  'kalaoke': 'ຄາລາໂອເກະ',
  'viengchan': 'ວຽງຈັນ',
  'vientiane': 'ວຽງຈັນ',
  // Chat abbreviations & slang from public sources (data/abbreviations.json)
  'sbd': 'ສະບາຍດີ',
  'sabaidy': 'ສະບາຍດີ',
  'bpen yang': 'ບໍ່ເປັນຫຍັງ',
  'baw pen yung': 'ບໍ່ເປັນຫຍັງ',
  'jhy': 'ເຈົ້າເຮັດຫຍັງຢູ່',
  'j h y': 'ເຈົ້າເຮັດຫຍັງຢູ່',
  'b': 'ບໍ່',
  'baw': 'ບໍ່',
  'bhor': 'ບໍ່',
  'd': 'ດີ',
  'dii': 'ດີ',
  'huk': 'ຮັກ',
  'khaw thot': 'ຂໍໂທດ',
  'khawp jai': 'ຂອບໃຈ',
  'kasouang sathanasouk': 'ກະຊວງສາທາລະນະສຸກ',
  // Exact examples provided by user from Kalaoke reference
  'sah baiy dee': 'ສະບາຍດີ',
  'jao h y u': 'ເຈົ້າເຮັດຫຍັງຢູ່',
  'h y u': 'ເຮັດຫຍັງຢູ່',
  'hyu': 'ເຮັດຫຍັງຢູ່',
  'h yh u': 'ເຮັດຫຍັງຢູ່',
  'hyhu': 'ເຮັດຫຍັງຢູ່',
  'h yh': 'ເຮັດຫຍັງ',
  'yh': 'ຫຍັງ',
  'khoi huk jao': 'ຂ້ອຍຮັກເຈົ້າ',
  'khob jai': 'ຂອບໃຈ',
  'khob jai laiy2': 'ຂອບໃຈຫຼາຍໆ',
  'khrop jai lai2': 'ຂອບໃຈຫຼາຍໆ',
  'khrop jai laiy2': 'ຂອບໃຈຫຼາຍໆ',
  'khrop jai lai lai': 'ຂອບໃຈຫຼາຍໆ',
  'khrop jai': 'ຂອບໃຈ',
  'khrop': 'ຂອບ',
  'laiy2': 'ຫຼາຍໆ',
  'laiy': 'ຫຼາຍ',
  'lai': 'ຫຼາຍ',
  'man': 'ແມ່ນ',
  'maen': 'ແມ່ນ',
  'men': 'ແມ່ນ',
  'sue': 'ຊື່',
  'zue': 'ຊື່',
  'seu': 'ຊື່',
  'xeu': 'ຊື່',
  'jao sue yh': 'ເຈົ້າຊື່ຫຍັງ',
  'jao zue yh': 'ເຈົ້າຊື່ຫຍັງ',
  'chao sue yang': 'ເຈົ້າຊື່ຫຍັງ',
  'chao zue yang': 'ເຈົ້າຊື່ຫຍັງ',
  'u sai': 'ຢູ່ໃສ',
  'you sai': 'ຢູ່ໃສ',
  'yu sai': 'ຢູ່ໃສ',
  'yu sh': 'ຢູ່ໃສ',
  'u sh': 'ຢູ່ໃສ',
  'yu': 'ຢູ່',
  'yuu': 'ຢູ່',
  'yoo': 'ຢູ່',
  'kum lung': 'ກຳລັງ',
  'un ni thao dai': 'ອັນນີ້ເທົ່າໃດ',
  'phob kun mue uen': 'ພົບກັນມື້ອື່ນ',
  'sah baiy dee jao sah baiy dee bor': 'ສະບາຍດີ ເຈົ້າສະບາຍດີບໍ',
  'h': 'ເຮັດ',
  'y': 'ຫຍັງ',
  'u': 'ຢູ່',
  // Chat abbreviations & readable Kalaoke vocabulary from user-provided blog guides
  'br': 'ບໍ່',
  'khn': 'ຄົນ',
  'lw': 'ແລ້ວ',
  'hy': 'ໃຫ້',
  'pn': 'ເປັນ',
  'dr': 'ເດີ',
  'hed y': 'ເຮັດຫຍັງ',
  'hed yung': 'ເຮັດຫຍັງ',
  'hed yung you': 'ເຮັດຫຍັງຢູ່',
  'kin khao leo bor': 'ກິນເຂົ້າແລ້ວບໍ່',
  'khoi bor dai pai': 'ຂ້ອຍບໍ່ໄດ້ໄປ',
  'hed': 'ເຮັດ',
  'yung': 'ຫຍັງ',
  'you': 'ຢູ່',
  'you sai': 'ຢູ່ໃສ',
  'bor pen yung': 'ບໍ່ເປັນຫຍັງ',
  'br pen yh': 'ບໍ່ເປັນຫຍັງ',
  'b pen yh': 'ບໍ່ເປັນຫຍັງ',
  'bor pen yh': 'ບໍ່ເປັນຫຍັງ',
  'br pen y': 'ບໍ່ເປັນຫຍັງ',
  'b pen y': 'ບໍ່ເປັນຫຍັງ',
  'bor khao jai': 'ບໍ່ເຂົ້າໃຈ',
  'khao jai': 'ເຂົ້າໃຈ',
  'khit hot': 'ຄິດຮອດ',
  'dee jai': 'ດີໃຈ',
  'sia jai': 'ເສຍໃຈ',
  'zok dee': 'ໂຊກດີ',
  'yin dee': 'ຍິນດີ',
  'phob kun': 'ພົບກັນ',
  'khor thod': 'ຂໍໂທດ',
  'muk': 'ມັກ',
  'yark': 'ຢາກ',
  'num': 'ນ້ຳ',
  'huean': 'ເຮືອນ',
  'mueang': 'ເມືອງ',
  'hien': 'ຮຽນ',
  'phuean': 'ເພື່ອນ',
  'tah lard': 'ຕະຫຼາດ',
  'harn': 'ຮ້ານ',
  'ngern': 'ເງິນ',
  'mue nee': 'ມື້ນີ້',
  'mue uen': 'ມື້ອື່ນ',
  'mue': 'ມື',
  'mee': 'ມີ',
  'nee': 'ນີ້',
  'torn zao': 'ຕອນເຊົ້າ',
  'torn laeng': 'ຕອນແລງ',
  'khuen nee': 'ຄືນນີ້',
  'vay la': 'ເວລາ',
  'pai sai': 'ໄປໃສ',
  'zuay dae': 'ຊ່ວຍແດ່',
  'hed viek': 'ເຮັດວຽກ',
  'viek': 'ວຽກ',
  'ngarm': 'ງາມ',
  'arn': 'ອ່ານ',
  'phor': 'ພໍ່',
  'vun nee': 'ວັນນີ້',
  'la kha thao dai': 'ລາຄາເທົ່າໃດ',
  // Multi-variant example: ຄິດຮອດເດ
  'khit hrt day': 'ຄິດຮອດເດ',
  'khit hot day': 'ຄິດຮອດເດ',
  'kit hrt day': 'ຄິດຮອດເດ',
  'kit hot day': 'ຄິດຮອດເດ',
  'khit hrt der': 'ຄິດຮອດເດີ້',
  'kit hot der': 'ຄິດຮອດເດີ້',
  'khit hot der': 'ຄິດຮອດເດີ້',
  'kit hrt der': 'ຄິດຮອດເດີ້',
  'kin khao leo br': 'ກິນເຂົ້າແລ້ວບໍ',
  'kin khao laew br': 'ກິນເຂົ້າແລ້ວບໍ',
  'kin khao lw br': 'ກິນເຂົ້າແລ້ວບໍ',
  'kin khao leo b': 'ກິນເຂົ້າແລ້ວບໍ',
  'khit hrt': 'ຄິດຮອດ',
  'hrt': 'ຮອດ',
  'khit': 'ຄິດ',
  'kit': 'ຄິດ',
  'day': 'ເດ',
  // User-taught chat shortcuts
  'drk': 'ດອກ',
  'dork': 'ດອກ',
  'drk fah': 'ດອກຟ້າ',
  'drk fa': 'ດອກຟ້າ',
  'dok fah': 'ດອກຟ້າ',
  'dok fa': 'ດອກຟ້າ',
  'dork fa': 'ດອກຟ້າ',
  'dork fah': 'ດອກຟ້າ',
  'so fa': 'ໂຊຟາ',
  'sofa': 'ໂຊຟາ',
  'xo fa': 'ໂຊຟາ',
  'xofa': 'ໂຊຟາ',
  'rk': 'ອອກ',
  // All 18 Lao provinces + Pakse (standard & alternate spellings)
  'attapeu': 'ອັດຕະປື',
  'bokeo': 'ບໍ່ແກ້ວ',
  'bolikhamxai': 'ບໍລິຄຳໄຊ',
  'bolikhamsai': 'ບໍລິຄຳໄຊ',
  'borikhamxay': 'ບໍລິຄຳໄຊ',
  'champasak': 'ຈຳປາສັກ',
  'champasack': 'ຈຳປາສັກ',
  'pakse': 'ປາກເຊ',
  'houaphanh': 'ຫົວພັນ',
  'houaphan': 'ຫົວພັນ',
  'khammouane': 'ຄຳມ່ວນ',
  'khammouan': 'ຄຳມ່ວນ',
  'luang namtha': 'ຫຼວງນ້ຳທາ',
  'louang namtha': 'ຫຼວງນ້ຳທາ',
  'luang prabang': 'ຫຼວງພະບາງ',
  'louangphrabang': 'ຫຼວງພະບາງ',
  'luangphabang': 'ຫຼວງພະບາງ',
  'oudomxay': 'ອຸດົມໄຊ',
  'oudomxai': 'ອຸດົມໄຊ',
  'phongsaly': 'ຜົ້ງສາລີ',
  'phongsali': 'ຜົ້ງສາລີ',
  'salavan': 'ສາລະວັນ',
  'saravane': 'ສາລະວັນ',
  'savannakhet': 'ສະຫວັນນະເຂດ',
  'xaignabouli': 'ໄຊຍະບູລີ',
  'sainyabuli': 'ໄຊຍະບູລີ',
  'xayaboury': 'ໄຊຍະບູລີ',
  'xaisomboun': 'ໄຊສົມບູນ',
  'xaysomboon': 'ໄຊສົມບູນ',
  'xekong': 'ເຊກອງ',
  'sekong': 'ເຊກອງ',
  'xiangkhouang': 'ຊຽງຂວາງ',
  'xiangkhoang': 'ຊຽງຂວາງ',
  // Sentence-ending particles & everyday chat words
  'dae': 'ແດ່',
  'nor': 'ເນາະ',
  'nr': 'ເນາະ',
  'oiy': 'ໂອ້ຍ',
  'oiyy': 'ໂອ້ຍ',
  'oiyyy': 'ໂອ້ຍ',
  'oiyyyy': 'ໂອ້ຍ',
  'thr': 'ທໍ່',
  'thor': 'ທໍ່',
  'sum': 'ຊ່ຳ',
  'sum lub': 'ສຳລັບ',
  'sum lup': 'ສຳລັບ',
  'sum niang': 'ສຳນຽງ',
  'mart ta than': 'ມາດຕະຖານ',
  'mat ta than': 'ມາດຕະຖານ',
  'sum niang mart ta than': 'ສຳນຽງມາດຕະຖານ',
  'la bop': 'ລະບົບ',
  'la bob': 'ລະບົບ',
  'vk': 'ວຽກ',
  't': 'ທີ່',
  'trng': 'ຕ້ອງ',
  'nueng': 'ໜຶ່ງ',
  'neung': 'ໜຶ່ງ',
  'su': 'ສູ',
  'muan': 'ມ່ວນ',
  'naw': 'ເນາະ',
  'nae': 'ແໜ່',
  'va': 'ຫວາ',
  'wa': 'ຫວາ',
  'wah': 'ຫວາ',
  'hwa': 'ຫວາ',
  'ka': 'ກະ',
  'ti': 'ຕິ',
  'mueai': 'ເມື່ອຍ',
  'meuai': 'ເມື່ອຍ',
  'meuy': 'ເມື່ອຍ',
  'muey': 'ເມື່ອຍ',
  'meuay': 'ເມື່ອຍ',
  'hiu': 'ຫິວ',
  'im': 'ອີ່ມ',
  'hon': 'ຮ້ອນ',
  'nao': 'ໜາວ',
  'naow': 'ໜາວ',
  'naow haeng': 'ໜາວແຮງ',
  'haeng': 'ແຮງ',
  'ngao': 'ເຫງົາ',
  'nguang': 'ງ່ວງ',
  'faow': 'ຟ້າວ',
  'fao': 'ຟ້າວ',
  'kafae': 'ກາເຟ',
  'tholasap': 'ໂທລະສັບ',
  'saet': 'ແຊັດ',
  'akat': 'ອາກາດ',
  'paithiao': 'ໄປທ່ຽວ',
  'kapban': 'ກັບບ້ານ',
  'khabban': 'ກັບບ້ານ',
  'nonlap': 'ນອນຫຼັບ',
  'fandee': 'ຝັນດີ',
  'tha paep': 'ຖ້າແປັບ',
  // Common context prefixes for tone restoration
  'si': 'ສີ',
  'an': 'ອ່ານ',
  'ton': 'ຕົ້ນ',
  'khi': 'ຂີ່',
  'het': 'ເຮັດ',
  'pi': 'ປີ',
  'me': 'ມີ',
  'b me': 'ບໍ່ມີ',
  'bor me': 'ບໍ່ມີ',
  'phua': 'ຜົວ',
  'mia': 'ເມຍ',
  'faen': 'ແຟນ',
  // Common chat "-u-" for "-ັ-" (mai kan)
  'kub': 'ກັບ',
  'kup': 'ກັບ',
  'kab': 'ກັບ',
  'kap': 'ກັບ',
  'kun': 'ກັນ',
  'vun': 'ວັນ',
  'un': 'ອັນ',
  'hun': 'ຫັ້ນ',
  'hn': 'ຮຽນ',
  'hean': 'ຮຽນ',
  'pheua': 'ເພື່ອ',
  'phuea': 'ເພື່ອ',
  'pheua yh ni': 'ເພື່ອ ຫຍັງ ນິ',
  'sure': 'ແນ່ໃຈ',
  'phonsavan': 'ພອນສະຫວັນ',
  'sbc': 'ສະບໍ',
  'aw hn phonsavan sbc': 'ອ່າວ ຮຽນ ພອນສະຫວັນ ສະບໍ',
  'dw': 'ດຽວ',
  'ny': 'ນີ້',
  'dw ny': 'ດຽວນີ້',
  'ma hn dw ny': 'ມາ ຮຽນ ດຽວນີ້',
  // Common English slang mixed in Lao chat
  'luv': 'ຮັກ',
  'luv u': 'ຮັກເຈົ້າ',
  'luv you': 'ຮັກເຈົ້າ',
  'luv jao': 'ຮັກເຈົ້າ',
  'miss u': 'ຄິດຮອດເຈົ້າ',
  'miss you': 'ຄິດຮອດເຈົ້າ',
  'thx': 'ຂອບໃຈ',
  'ty': 'ຂອບໃຈ',
  'sry': 'ຂໍໂທດ',
  'srry': 'ຂໍໂທດ',
  'gn': 'ຝັນດີ',
  'gm': 'ສະບາຍດີຕອນເຊົ້າ',
  'hbd': 'ສຸກສັນວັນເກີດ',
  'plz': 'ກະລຸນາ',
  'pls': 'ກະລຸນາ',
  'np': 'ບໍ່ເປັນຫຍັງ',
  'nvm': 'ບໍ່ເປັນຫຍັງ',
  'idk': 'ຂ້ອຍບໍ່ຮູ້',
  'brb': 'ດຽວມາ',
  'gtg': 'ຕ້ອງໄປແລ້ວ',
  'omw': 'ກຳລັງໄປ',
  'otw': 'ກຳລັງໄປ',
  'rn': 'ຕອນນີ້',
  'jk': 'ລໍ້ຫຼິ້ນ',
  'btw': 'ວ່າແຕ່',
  'tbh': 'ເວົ້າຕົງໆ',
  'asap': 'ໄວທີ່ສຸດ',
  'ily': 'ຂ້ອຍຮັກເຈົ້າ',
  'tc': 'ດູແລໂຕເອງເດີ',
  'cu': 'ພົບກັນ',
  'c u': 'ພົບກັນ',
  'gl': 'ໂຊກດີ',
  'gz': 'ຍິນດີນຳ',
  'congrats': 'ຍິນດີນຳ',
  'lol': 'ຮາໆໆ',
  'lmao': 'ຮາໆໆ',
  'ork': 'ອອກ',
  'neo': 'ແນວ',
  'naeo': 'ແນວ',
  'naew': 'ແນວ',
  'neo dh': 'ແນວໃດ',
  'hu': 'ຮູ້',
  'tae': 'ແຕ່',
  'hai': 'ໃຫ້',
  'daiy': 'ໄດ້',
  'khoi br hu va h neo dh': 'ຂ້ອຍບໍ່ຮູ້ວ່າເຮັດແນວໃດ',
  'khoy br hu va h neo dh': 'ຂ້ອຍບໍ່ຮູ້ວ່າເຮັດແນວໃດ',
  'khoi b hu va h neo dh': 'ຂ້ອຍບໍ່ຮູ້ວ່າເຮັດແນວໃດ',
  'khoy b hu va h neo dh': 'ຂ້ອຍບໍ່ຮູ້ວ່າເຮັດແນວໃດ',
  'khoi bor hu va h neo dh': 'ຂ້ອຍບໍ່ຮູ້ວ່າເຮັດແນວໃດ',
  // Common variants of ຄວາມ
  'khwam': 'ຄວາມ',
  'khvam': 'ຄວາມ',
  'khuam': 'ຄວາມ',
  'kwam': 'ຄວາມ',
  'kvam': 'ຄວາມ',
  'kuam': 'ຄວາມ',
  'khwm': 'ຄວາມ',
  'khvm': 'ຄວາມ',
  'sh': 'ໃສ',
  'dh': 'ໃດ',
  'ph': 'ເພິ່ນ',
});

const REV_INITIALS = [
  ['kh', 'ຄ'], ['ng', 'ງ'], ['ch', 'ຈ'], ['th', 'ທ'], ['ph', 'ພ'], ['ny', 'ຍ'], ['gn', 'ຍ'],
  ['k', 'ກ'], ['j', 'ຈ'], ['s', 'ສ'], ['x', 'ຊ'], ['d', 'ດ'], ['t', 'ຕ'], ['n', 'ນ'],
  ['b', 'ບ'], ['p', 'ປ'], ['f', 'ຟ'], ['m', 'ມ'], ['y', 'ຢ'], ['r', 'ຣ'], ['l', 'ລ'],
  ['v', 'ວ'], ['w', 'ວ'], ['h', 'ຮ'],
];

const REV_VOWELS = [
  ['eua', { pre: 'ເ', post: 'ືອ' }],
  ['oua', { pre: '', post: 'ົວ' }],
  ['iao', { pre: '', post: 'ຽວ' }],
  ['euy', { pre: 'ເ', post: 'ີຍ' }],
  ['eui', { pre: 'ເ', post: 'ີຍ' }],
  ['aeo', { pre: 'ແ', post: 'ວ' }],
  ['aew', { pre: 'ແ', post: 'ວ' }],
  ['aiy', { pre: '', post: 'າຍ' }],
  ['uay', { pre: '', post: 'ວຍ' }],
  ['uai', { pre: '', post: 'ວຍ' }],
  ['uea', { pre: 'ເ', post: 'ືອ' }],
  ['ue', { pre: '', post: 'ື' }],
  ['ie', { pre: '', post: 'ຽ' }],
  ['ea', { pre: '', post: 'ຽ' }],
  ['ar', { pre: '', post: 'າ' }],
  ['ah', { pre: '', post: 'າ' }],
  ['ai', { pre: 'ໄ', post: '' }],
  ['ay', { pre: 'ໄ', post: '' }],
  ['aow', { pre: '', post: 'າວ' }],
  ['ao', { pre: 'ເ', post: 'ົາ' }],
  ['aw', { pre: 'ເ', post: 'ົາ' }],
  ['ia', { pre: 'ເ', post: 'ຍ' }],
  ['ua', { pre: '', post: 'ົວ' }],
  ['ae', { pre: 'ແ', post: '' }],
  ['ee', { pre: '', post: 'ີ' }],
  ['eu', { pre: 'ເ', post: 'ີ' }],
  ['ou', { pre: '', post: 'ູ' }],
  ['oo', { pre: '', post: 'ູ' }],
  // Lao chat rhyme rules: rk / ok / awk = -ອກ, r / o / aw + final = -ອ[final]
  ['ork', { pre: '', post: 'ອກ' }],
  ['awk', { pre: '', post: 'ອກ' }],
  ['rk', { pre: '', post: 'ອກ' }],
  ['ok', { pre: '', post: 'ອກ' }],
  ['awt', { pre: '', post: 'ອດ' }],
  ['awd', { pre: '', post: 'ອດ' }],
  ['rt', { pre: '', post: 'ອດ' }],
  ['rd', { pre: '', post: 'ອດ' }],
  ['ot', { pre: '', post: 'ອດ' }],
  ['od', { pre: '', post: 'ອດ' }],
  ['awng', { pre: '', post: 'ອງ' }],
  ['rng', { pre: '', post: 'ອງ' }],
  ['ong', { pre: '', post: 'ອງ' }],
  ['awn', { pre: '', post: 'ອນ' }],
  ['rn', { pre: '', post: 'ອນ' }],
  ['on', { pre: '', post: 'ອນ' }],
  ['awp', { pre: '', post: 'ອບ' }],
  ['awb', { pre: '', post: 'ອບ' }],
  ['rp', { pre: '', post: 'ອບ' }],
  ['rb', { pre: '', post: 'ອບ' }],
  ['op', { pre: '', post: 'ອບ' }],
  ['ob', { pre: '', post: 'ອບ' }],
  ['awm', { pre: '', post: 'ອມ' }],
  ['rm', { pre: '', post: 'ອມ' }],
  ['om', { pre: '', post: 'ອມ' }],
  ['or', { pre: '', post: 'ໍ' }],
  ['oy', { pre: '', post: 'ອຍ' }],
  ['oi', { pre: '', post: 'ອຍ' }],
  ['am', { pre: '', post: 'ຳ' }],
  ['a', { pre: '', post: 'າ' }],
  ['e', { pre: 'ເ', post: '' }],
  ['i', { pre: '', post: 'ິ' }],
  ['o', { pre: 'ໂ', post: '' }],
  ['u', { pre: '', post: 'ຸ' }],
  // Lao chat vowel shortcut: C + c -> ເCາະ (e.g. bc->ເບາະ, nc->ເນາະ, pc->ເປາະ, lc->ເລາະ, phc->ເພາະ)
  ['c', { pre: 'ເ', post: 'າະ' }],
];

const REV_FINALS = [
  ['ng', 'ງ'],
  ['k', 'ກ'], ['t', 'ດ'], ['d', 'ດ'], ['n', 'ນ'], ['p', 'ບ'], ['b', 'ບ'],
  ['m', 'ມ'], ['y', 'ຍ'], ['i', 'ຍ'], ['w', 'ວ'], ['o', 'ວ'],
];

function romanSyllableToLao(word) {
  let s = word.toLowerCase();
  if (!s || !/^[a-z]+$/.test(s)) return word;
  if (REVERSE_DICT[s]) return REVERSE_DICT[s];

  let initLao = 'ອ';
  for (const [rom, lao] of REV_INITIALS) {
    if (s.startsWith(rom)) {
      initLao = lao;
      s = s.slice(rom.length);
      break;
    }
  }

  let pre = '';
  let post = '';
  for (const [rom, v] of REV_VOWELS) {
    if (s.startsWith(rom)) {
      pre = v.pre;
      post = v.post;
      s = s.slice(rom.length);
      break;
    }
  }

  let finalLao = '';
  if (s) {
    for (const [rom, lao] of REV_FINALS) {
      if (s === rom) {
        finalLao = lao;
        s = '';
        break;
      }
    }
  }

  // If unparsed remainder, return original word
  if (s.length > 0) return word;

  // Adjust short 'a' with final consonant -> mai kan (ັ)
  if (post === 'າ' && finalLao) {
    // Keep າ as default long vowel, or leave as າ
  }
  if (pre === 'ໂ' && finalLao) {
    // ໂ- with final consonant is common (e.g. khon -> ໂຄນ or ຄົນ)
  }

  // Lao orthography: ົວ with a final consonant reduces to ວ (e.g. duang -> ດວງ, suan -> ສວນ, buak -> ບວກ)
  if (post === 'ົວ' && finalLao) {
    post = 'ວ';
  }

  return `${pre}${initLao}${post}${finalLao}`;
}

/**
 * Attempt greedy split of a stuck-together romanized string using REVERSE_DICT
 * (only accepts if the entire string is cleanly segmented into >= 2 known keys).
 */
function splitStuckRoman(word, mergedDict, sortedKeys) {
  const lower = word.toLowerCase();
  if (lower.length < 4) return null;
  const parts = [];
  let pos = 0;
  while (pos < lower.length) {
    let found = null;
    for (const k of sortedKeys) {
      if (k.includes(' ') || k.length < 3) continue;
      if (lower.startsWith(k, pos)) {
        found = k;
        break;
      }
    }
    if (!found) return null;
    parts.push(mergedDict[found]);
    pos += found.length;
  }
  return parts.length >= 2 ? parts.join('') : null;
}

/**
 * Parse an unknown multi-syllable romanized word into Lao script using
 * backtracking over interchangeable Lao initials, vowels, and optional finals.
 * Example: "sofa" -> "ໂສຟາ", "mama" -> "ມາມາ", "sida" -> "ສິດາ"
 */
function parseMultiSyllableLao(word, depth = 0) {
  const s = word.toLowerCase();
  if (!s) return '';
  if (depth > 6 || s.length > 24 || !/^[a-z]+$/.test(s)) return null;

  // Try consonant initial (or empty for ອ)
  const initCandidates = [...REV_INITIALS, ['', 'ອ']];
  for (const [initRom, initLao] of initCandidates) {
    if (initRom && !s.startsWith(initRom)) continue;
    const afterInit = s.slice(initRom.length);
    if (!afterInit) continue;

    for (const [vRom, vObj] of REV_VOWELS) {
      if (!afterInit.startsWith(vRom)) continue;
      const afterVowel = afterInit.slice(vRom.length);

      // Option A: open syllable (no final consonant)
      const sylOpen = `${vObj.pre}${initLao}${vObj.post}`;
      if (!afterVowel) return sylOpen;
      if (afterVowel.length >= 2) {
        const rest = parseMultiSyllableLao(afterVowel, depth + 1);
        if (rest) return sylOpen + rest;
      }

      // Option B: closed syllable (with final consonant)
      for (const [fRom, fLao] of REV_FINALS) {
        if (!afterVowel.startsWith(fRom)) continue;
        const afterFinal = afterVowel.slice(fRom.length);
        const sylClosed = `${vObj.pre}${initLao}${vObj.post}${fLao}`;
        if (!afterFinal) return sylClosed;
        if (afterFinal.length >= 2) {
          const rest = parseMultiSyllableLao(afterFinal, depth + 1);
          if (rest) return sylClosed + rest;
        }
      }
    }
  }
  return null;
}

/**
 * Context-aware disambiguation for ambiguous Lao Karaoke chat tokens.
 * Predicts the intended Lao word based on neighboring words (prev / next).
 */
const VERB_STARTS = new Set([
  'pai', 'ma', 'kin', 'het', 'hed', 'h', 'yu', 'u', 'dai', 'd', 'khao',
  'muk', 'yark', 'khit', 'hak', 'huk', 'pen', 'pn', 'mee', 'me', 'b', 'br',
  'bor', 'bo', 'baw', 'non', 'nrn', 'brk', 'bok', 'arn', 'hien', 'suay', 'zuay',
]);
const QUESTION_OR_PARTICLE = new Set(['y', 'yh', 'yang', 'yung', 'sh', 'sai', 'dh', 'dai', '?']);
const PEOPLE_WORDS = new Set(['ph', 'jao', 'j', 'khoy', 'khoi', 'k', 'mu', 'pheuan', 'phuean', 'khon', 'khn']);
const EMOTION_PREFIXES = new Set(['d', 'dee', 'di', 'sia', 'khao', 'khop', 'khob', 'khrop', 'sai', 'yin', 'yindee']);
const PREPOSITIONS_WITH_WHO = new Set(['kup', 'kap', 'nam', 'h', 'ha', 'khong', 'thang']);
const STATEMENT_AFTER_PH = new Set(['lw', 'laew', 'leo', 'bork', 'brk', 'bok', 'va', 'dai', 'b', 'br', 'bor']);
const PLACE_WORDS = new Set(['sh', 'sai', 'ni', 'nee', 'nan', 'ban', 'huean', 'hong', 'viek', 'viak', 'tah', 'harn']);
const ITEM_WORDS = new Set(['khao', 'nam', 'num', 'an', 'un', 'ni', 'nee', 'khong', 'lai', 'laiy', 'suea', 'ya']);
const THANK_AFTER_K = new Set(['lai', 'laiy', 'laiy2', 'der', 'de', 'dr', 'day', 'jao', 'j', 'ph', 'drk', 'dork']);

function predictContextToken(lowerWord, prev, next, hasQuestionMark) {
  switch (lowerWord) {
    case 'ph':
      if (PREPOSITIONS_WITH_WHO.has(prev)) return 'ໃຜ';
      if (next === 'ma' || next === 'yu' || next === 'u' || next === 'ni' || next === 'nee' || next === 'dai' || next === 'd') return 'ໃຜ';
      if (hasQuestionMark && (!next || next === 'ma' || next === 'pai' || next === 'h' || next === 'het' || next === 'hed')) return 'ໃຜ';
      if (STATEMENT_AFTER_PH.has(next)) return 'ເພິ່ນ';
      if (prev === 'h' || prev === 'ha' || prev === 'b' || prev === 'br' || prev === 'bor') return 'ເພິ່ນ';
      return 'ເພິ່ນ';

    case 'h':
      if (prev === 'pai' || prev === 'ma') return 'ຫາ';
      if (PEOPLE_WORDS.has(next)) return 'ຫາ';
      if (QUESTION_OR_PARTICLE.has(next) || VERB_STARTS.has(next) || next === 'viek' || next === 'viak') return 'ເຮັດ';
      return 'ເຮັດ';

    case 'j':
      if (EMOTION_PREFIXES.has(prev)) return 'ໃຈ';
      if (prev === 'hak' || prev === 'huk' || prev === 'k' || prev === 'khoy' || prev === 'khoi') return 'ເຈົ້າ';
      if (VERB_STARTS.has(next) || QUESTION_OR_PARTICLE.has(next) || !prev) return 'ເຈົ້າ';
      return 'ເຈົ້າ';

    case 'k':
      return null;

    case 'd':
      if (prev === 'khit' || prev === 'hot' || prev === 'hrt' || prev === 'lw' || prev === 'laew' || prev === 'leo') return 'ເດ';
      if (prev === 'yin' || prev === 'zok' || prev === 'sok' || prev === 'fan' || next === 'j' || next === 'jai') return 'ດີ';
      return 'ດີ';

    case 'y':
    case 'yh':
    case 'yung':
      if (prev === 'pheua' || prev === 'phuea' || prev === 'puea') return 'ຫຍັງ';
      if (PLACE_WORDS.has(next)) return 'ຢູ່';
      if (lowerWord === 'yung') {
        if (prev === 'het' || prev === 'hed' || prev === 'h' || prev === 'pen' || prev === 'pn' || prev === 'b' || prev === 'br' || prev === 'bor' || prev === 'me' || prev === 'mee' || prev === 'seu' || prev === 'kin' || prev === 'bpen') return 'ຫຍັງ';
        if (next === 'b' || next === 'br' || next === 'bor' || next === 'bo' || next === 'baw' || next === 'me' || next === 'mee' || next === 'yu' || next === 'u' || next === 'hak' || next === 'huk' || next === 'khit' || next === 'non' || next === 'dai' || next === 'pai' || next === 'ma') return 'ຍັງ';
        if (prev === 'khoy' || prev === 'khoi' || prev === 'k' || prev === 'jao' || prev === 'j' || prev === 'ph') return 'ຍັງ';
      }
      if (prev === 'h' || prev === 'hed' || prev === 'het' || prev === 'pen' || prev === 'pn' || prev === 'b' || prev === 'br' || prev === 'bor' || prev === 'me' || prev === 'mee') return 'ຫຍັງ';
      if (next === 'u' || next === 'yu' || next === 'you') return 'ຫຍັງ';
      return 'ຫຍັງ';

    case 'sh':
      return 'ໃສ';

    case 'b':
    case 'br':
      return 'ບໍ່';

    case 'u':
      return 'ຢູ່';

    case 'day':
      return 'ເດ';

    // Context-aware tone restoration for classic Lao minimal pairs
    case 'khao':
      if (prev === 'si' || prev === 'see') return 'ຂາວ';
      if (prev === 'an' || prev === 'arn' || prev === 'beng' || prev === 'fang') return 'ຂ່າວ';
      if (prev === 'kin' || prev === 'khao' || next === 'jai' || next === 'j' || next === 'laew' || next === 'leo' || next === 'lw') return 'ເຂົ້າ';
      return 'ເຂົ້າ';

    case 'mai':
      if (prev === 'ton' || prev === 'pa' || prev === 'bai' || prev === 'kham') return 'ໄມ້';
      if (prev === 'pi' || prev === 'huean' || prev === 'an' || prev === 'un' || prev === 'tholasap' || prev === 'kheuang' || prev === 'suea') return 'ໃໝ່';
      return 'ໃໝ່';

    case 'ma':
      if (prev === 'khi' || prev === 'khee') return 'ມ້າ';
      return null;

    case 'na':
      if (prev === 'pi' || prev === 'lang' || prev === 'deuan' || prev === 'vun' || prev === 'm' || next === 'ni' || next === 'nee') return 'ໜ້າ';
      if (prev === 'het' || prev === 'hed' || prev === 'thong' || prev === 'pai') return 'ນາ';
      return null;

    case 'fan':
      if (next === 'dee' || next === 'di' || next === 'dii' || next === 'd' || next === 'rai' || next === 'hen') return 'ຝັນ';
      if (prev === 'me' || prev === 'mee' || prev === 'hak' || prev === 'huk' || prev === 'b' || prev === 'br' || prev === 'bor' || prev === 'yark' || next === 'kao' || next === 'mai' || next === 'jao' || next === 'khoy') return 'ແຟນ';
      return 'ແຟນ';

    case 'ok':
      if (next === 'pai' || next === 'ma' || next === 'jak' || next === 'ban' || next === 'huean' || next === 'nok' || next === 'nrk') return 'ອອກ';
      if (prev === 'jao' || prev === 'j' || prev === 'khoy' || prev === 'k' || next === 'b' || next === 'br' || next === 'bor' || next === 'bo' || next === 'baw' || next === 'der' || next === 'dr' || next === 'la' || next === 'lw' || next === 'nor' || next === 'dae') return 'ໂອເຄ';
      return 'ໂອເຄ';

    case 'va':
      if (prev === 'idk' || prev === 'khit' || prev === 'bork' || prev === 'brk' || prev === 'bok' || prev === 'lao' || prev === 'ph' || prev === 'jao' || prev === 'khoy' || prev === 'sure' || prev === 'khue' || prev === 'kheu' || next === 'h' || next === 'het' || next === 'hed' || next === 'j' || next === 'jao' || next === 'ph' || next === 'b' || next === 'br' || next === 'bor' || next === 'si') return 'ວ່າ';
      return 'ຫວາ';

    case 'si':
      if (next === 'khao' || next === 'dam' || next === 'daeng' || next === 'khiao' || next === 'fa' || next === 'lueang') return 'ສີ';
      if (prev === 'va' || prev === 'khoi' || prev === 'khoy' || prev === 'k' || prev === 'jao' || prev === 'j' || prev === 'ph' || prev === 'yung' || next === 'pai' || next === 'ma' || next === 'het' || next === 'hed' || next === 'h' || next === 'kin' || next === 'neo' || next === 'dai' || next === 'ao') return 'ຊິ';
      return 'ສີ';

    default:
      return null;
  }
}

/**
 * Convert Lao Karaoke text back to Lao script.
 */
export function karaokeToLao(input, customDict = {}) {
  if (!input) return { text: '', tokens: [] };

  // Normalize repeated horizontal spaces so "sa  bai  dee" matches "sa bai dee" (preserve newlines)
  input = input.replace(/[ \t]+/g, ' ');

  // Merge custom user dictionary (highest priority) with built-in REVERSE_DICT
  const mergedDict = { ...REVERSE_DICT };
  for (const [k, v] of Object.entries(customDict || {})) {
    if (k && v) mergedDict[k.toLowerCase()] = v;
  }

  const allKeysSorted = Object.keys(mergedDict).sort((a, b) => b.length - a.length);
  const sortedPhrases = allKeysSorted.filter((k) => k.includes(' '));

  // Extract word list for context window disambiguation
  const wordList = [];
  const wordSpans = [];
  const wordRegex = /[a-zA-Z]+/g;
  let match;
  while ((match = wordRegex.exec(input)) !== null) {
    wordList.push(match[0].toLowerCase());
    wordSpans.push({ start: match.index, end: match.index + match[0].length });
  }
  const hasQuestionMark = input.includes('?');

  const wordPosToIndex = new Map();
  wordSpans.forEach((sp, idx) => wordPosToIndex.set(sp.start, idx));

  const tokens = [];
  let i = 0;

  while (i < input.length) {
    const sliceLower = input.slice(i).toLowerCase();

    // Check user custom phrases first, then built-in multi-word phrases
    let matchedPhrase = null;
    for (const p of sortedPhrases) {
      if (sliceLower.startsWith(p)) {
        const after = input[i + p.length];
        if (!after || !/[a-zA-Z]/.test(after)) {
          matchedPhrase = p;
          break;
        }
      }
    }

    if (matchedPhrase) {
      const raw = input.slice(i, i + matchedPhrase.length);
      const lao = mergedDict[matchedPhrase];
      tokens.push({ raw, roman: lao, isLao: true });
      i += matchedPhrase.length;
      continue;
    }

    if (/[a-zA-Z]/.test(input[i])) {
      let j = i;
      while (j < input.length && /[a-zA-Z]/.test(input[j])) j++;
      const raw = input.slice(i, j);
      const lowerRaw = raw.toLowerCase();

      // Preserve file extensions (.md, .txt, .docx, .pdf) and ALL-CAPS acronyms (PDF, OCR, OT, LNCCI)
      const isFileExt = i > 0 && input[i - 1] === '.';
      const isAllCaps = raw.length >= 2 && raw === raw.toUpperCase() && /^[A-Z]+$/.test(raw);
      if (isFileExt || isAllCaps) {
        tokens.push({ raw, roman: raw, isLao: false });
        i = j;
        continue;
      }

      const wIdx = wordPosToIndex.get(i) ?? -1;
      const prev = wIdx > 0 ? wordList[wIdx - 1] : '';
      const next = wIdx >= 0 && wIdx + 1 < wordList.length ? wordList[wIdx + 1] : '';

      // Priority: 1) user custom dict 2) context prediction for ambiguous shortcuts 3) built-in dict 4) single syllable 5) stuck dict split 6) multi-syllable backtrack (skip capitalized English words like Unicode)
      const customMatch = customDict && customDict[lowerRaw];
      let lao = customMatch;
      if (!lao && (prev || next || hasQuestionMark)) {
        lao = predictContextToken(lowerRaw, prev, next, hasQuestionMark);
      }
      if (!lao) {
        lao = mergedDict[lowerRaw];
      }
      if (!lao) {
        const single = romanSyllableToLao(raw);
        if (single !== raw) {
          lao = single;
        } else {
          const isCapitalized = /^[A-Z]/.test(raw);
          lao = splitStuckRoman(raw, mergedDict, allKeysSorted) || (isCapitalized ? null : parseMultiSyllableLao(raw)) || raw;
        }
      }
      tokens.push({ raw, roman: lao, isLao: true });
      // Treat trailing '2' attached directly to a Lao karaoke word as repetition mark ໆ (e.g. laiy2 -> ຫຼາຍໆ, dee2 -> ດີໆ)
      if (input[j] === '2' && (!input[j + 1] || !/[a-zA-Z0-9]/.test(input[j + 1]))) {
        tokens.push({ raw: '2', roman: 'ໆ', isLao: true });
        j++;
      }
      i = j;
      continue;
    }

    let j = i;
    while (j < input.length && !/[a-zA-Z]/.test(input[j])) j++;
    const raw = input.slice(i, j);
    tokens.push({ raw, roman: raw, isLao: false });
    i = j;
  }

  const text = tokens.map((t) => t.roman).join('');
  return { text, tokens };
}

// Per-phrase/word chat alternatives for "ສະແດງຕົວເລືອກອື່ນ"
const ALT_SPELLING_RULES = [
  ['khit hot', ['khit hrt', 'kit hrt', 'kit hot']],
  ['hot', ['hrt']],
  ['khit', ['kit']],
  ['khop', ['khob', 'khawp']],
  ['dee', ['di', 'dy']],
  ['bor', ['bo', 'baw', 'br']],
  ['hak', ['huk']],
  ['yung', ['yang', 'yh', 'y']],
  ['jao', ['chao']],
  ['der', ['de', 'day', 'dr']],
  ['de', ['day']],
  ['dork', ['drk']],
  ['sai', ['sh']],
  ['dai', ['dh']],
  ['het', ['hed', 'h']],
  ['laew', ['leo', 'lw']],
  ['khon', ['khn']],
  ['pen', ['pn']],
  ['yu', ['you', 'u']],
  ['sabaidee', ['sah baiy dee', 'sabaidi', 'sbd']],
  ['khwam', ['khuam', 'khvam', 'kwam', 'khwm']],
  ['viak', ['viek', 'vk']],
];

/**
 * Generate multiple realistic Karaoke spelling alternatives for a Lao input.
 */
export function laoToKaraokeAlternatives(input, primaryStyle = 'chat', customDict = {}) {
  if (!input || !input.trim()) return [];
  const results = [];
  const seen = new Set();

  const add = (label, text) => {
    const clean = (text || '').trim();
    if (!clean || seen.has(clean.toLowerCase())) return;
    seen.add(clean.toLowerCase());
    results.push({ label, text: clean });
  };

  // Specific full-phrase overrides for super natural Lao chat variants
  const trimmed = input.trim();
  if (trimmed === 'ຄິດຮອດເດ' || trimmed === 'ຄິດຮອດເດີ' || trimmed === 'ຄິດຮອດເດີ້') {
    add('Chat', 'khit hot day');
    add('Chat ຫຍໍ້', 'khit hrt der');
    add('Chat ສັ້ນ', 'kit hot der');
  } else if (trimmed === 'ຂອບໃຈຫຼາຍໆ') {
    add('Chat', 'khrop jai laiy2');
    add('Chat', 'khob jai laiy2');
  } else if (trimmed === 'ເຮັດຫຍັງຢູ່') {
    add('Chat ຫຍໍ້', 'h y u');
    add('Chat ຫຍໍ້', 'hyu');
    add('Chat ຫຍໍ້', 'h yh u');
  } else if (trimmed === 'ແມ່ນລະໆ') {
    add('Chat', 'man la2');
  } else if (trimmed === 'ເຈົ້າຊື່ຫຍັງ') {
    add('Chat', 'jao sue yh');
    add('Chat', 'jao zue yh');
  } else if (trimmed === 'ກິນເຂົ້າແລ້ວບໍ') {
    add('Chat', 'kin khao leo br');
  }

  // Cross-style outputs
  const chatRes = laoToKaraoke(trimmed, 'chat', customDict).text;
  const mohRes = laoToKaraoke(trimmed, 'moh', customDict).text;
  const bgnRes = laoToKaraoke(trimmed, 'bgn', customDict).text;

  add('ພິມລົມ', chatRes);
  add('MoH 2020', mohRes);
  add('BGN/PCGN', bgnRes);

  // Rule-based chat alternatives derived from chat output (word-boundary safe)
  const baseLower = chatRes.toLowerCase();
  for (const [src, alts] of ALT_SPELLING_RULES) {
    const regex = new RegExp(`\\b${src}\\b`, 'g');
    if (regex.test(baseLower)) {
      for (const alt of alts) {
        add('ທາງເລືອກ', baseLower.replace(regex, alt));
        if (results.length >= 6) break;
      }
    }
    if (results.length >= 6) break;
  }

  // Filter out the exact primary output so alternatives are distinct
  const primaryText = laoToKaraoke(trimmed, primaryStyle, customDict).text.trim().toLowerCase();
  return results.filter((r) => r.text.toLowerCase() !== primaryText).slice(0, 5);
}

// Ambiguous Karaoke chat tokens that depend on sentence context
const AMBIGUOUS_KARAOKE = {
  ph: ['ເພິ່ນ', 'ໃຜ'],
  j: ['ເຈົ້າ', 'ໃຈ'],
  k: ['ຂ້ອຍ', 'ຂອບໃຈ'],
  h: ['ເຮັດ', 'ຫາ'],
  y: ['ຫຍັງ', 'ຢູ່'],
  yung: ['ຫຍັງ', 'ຍັງ'],
  u: ['ຢູ່', 'ອູ່'],
  b: ['ບໍ່', 'ບອກ'],
  d: ['ດີ', 'ໄດ້'],
  // Minimal tone pairs (different Lao tone/script, same Karaoke)
  khao: ['ເຂົ້າ', 'ຂາວ', 'ຂ່າວ', 'ເຂົາ'],
  mai: ['ໃໝ່', 'ໄມ້', 'ໄໝ່'],
  kai: ['ໄກ່', 'ໄກ', 'ໃກ້'],
  ma: ['ມາ', 'ມ້າ', 'ໝາ'],
  na: ['ນາ', 'ໜ້າ', 'ໜາ'],
  me: ['ມີ', 'ແມ່', 'ເມ'],
  fan: ['ແຟນ', 'ຝັນ'],
  ok: ['ໂອເຄ', 'ອອກ'],
  va: ['ວ່າ', 'ຫວາ'],
  sue: ['ຊື່', 'ຊື້'],
  aw: ['ເອົາ', 'ອ່າວ'],
  hn: ['ຮຽນ', 'ຫັ້ນ', 'ຮ້ານ'],
  sbc: ['ສະບໍ', 'ສະເບາະ'],
  tc: ['ດູແລໂຕເອງເດີ', 'ເຕາະ'],
  sure: ['ແນ່ໃຈ', 'ຊົວ'],
  si: ['ຊິ', 'ສີ'],
  nr: ['ເນາະ', 'ນໍ'],
  thr: ['ທໍ່', 'ທໍ້'],
  thor: ['ທໍ່', 'ທໍ້'],
  su: ['ສູ', 'ສຸ'],
  'la bop': ['ລະບົບ', 'ລະບອບ'],
  'la bob': ['ລະບົບ', 'ລະບອບ'],
};

/**
 * Generate context-dependent Lao script alternatives for ambiguous Karaoke shortcuts.
 */
export function karaokeToLaoAlternatives(input, customDict = {}) {
  if (!input || !input.trim()) return [];
  const primary = karaokeToLao(input, customDict).text.trim();
  const words = input.trim().toLowerCase().split(/\s+/);
  const results = [];
  const seen = new Set([primary]);

  for (const w of words) {
    const clean = w.replace(/[^a-z]/g, '');
    const cands = AMBIGUOUS_KARAOKE[clean];
    if (!cands) continue;
    for (const c of cands) {
      if (words.length === 1) {
        if (!seen.has(c)) {
          seen.add(c);
          results.push({ label: clean, text: c });
        }
      } else {
        // Replace whichever candidate currently appears in `primary`
        const curTok = cands.find((cand) => primary.includes(cand)) || karaokeToLao(clean, customDict).text;
        const altSentence = primary.replace(curTok, c);
        if (!seen.has(altSentence)) {
          seen.add(altSentence);
          results.push({ label: `${clean}→${c}`, text: altSentence });
        }
      }
    }
  }
  return results.slice(0, 5);
}
