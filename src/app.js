import { laoToKaraoke, laoToKaraokeAlternatives, karaokeToLao, karaokeToLaoAlternatives, STYLES } from './transliterator.js?v=70';
import {
  COMMON_PHRASES,
  STYLE_EXAMPLES,
  CONSONANTS_TABLE,
  VOWELS_TABLE,
  GAME_PROMPTS,
} from './data.js?v=70';

let direction = 'lao-to-karaoke'; // or 'karaoke-to-lao'
let currentStyle = 'chat';

const STORAGE_KEY = 'kalaoke_custom_pairs_v1';
let customPairs = [];
try {
  customPairs = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
  if (!Array.isArray(customPairs)) customPairs = [];
} catch {
  customPairs = [];
}

function getCustomDicts() {
  const l2k = {};
  const k2l = {};
  // Iterate oldest-to-newest so index 0 (newest correction) always wins
  for (let idx = customPairs.length - 1; idx >= 0; idx--) {
    const p = customPairs[idx];
    if (p.lao && p.karaoke) {
      l2k[p.lao] = p.karaoke;
      k2l[p.karaoke.toLowerCase()] = p.lao;
    }
  }
  return { l2k, k2l };
}

function countVisibleChars(str) {
  if (!str) return 0;
  if (typeof Intl !== 'undefined' && Intl.Segmenter) {
    const seg = new Intl.Segmenter(undefined, { granularity: 'grapheme' });
    let count = 0;
    for (const _ of seg.segment(str)) count++;
    return count;
  }
  return Array.from(str).length;
}

function saveCustomPairs() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(customPairs));
  } catch {
    // ignore storage quota errors
  }
}

const inputEl = document.getElementById('input-text');
const outputEl = document.getElementById('output-text');
const leftLangEl = document.getElementById('left-lang');
const rightLangEl = document.getElementById('right-lang');
const charCountEl = document.getElementById('char-count');
const copyStatusEl = document.getElementById('copy-status');
const styleDescEl = document.getElementById('style-desc');
const breakdownCard = document.getElementById('breakdown-card');
const breakdownChips = document.getElementById('breakdown-chips');
const alternativesCard = document.getElementById('alternatives-card');
const alternativesList = document.getElementById('alternatives-list');

function updateStyleDesc() {
  styleDescEl.textContent = STYLES[currentStyle]?.description || '';
}

function convert() {
  const val = inputEl.value;
  charCountEl.textContent = `${countVisibleChars(val)} ຕົວອັກສອນ`;

  if (!val.trim()) {
    outputEl.textContent =
      direction === 'lao-to-karaoke'
        ? 'ຂໍ້ຄວາມຄາລາໂອເກະຈະປາກົດຢູ່ນີ້'
        : 'ຂໍ້ຄວາມພາສາລາວຈະປາກົດຢູ່ນີ້';
    outputEl.classList.add('empty');
    breakdownCard.classList.add('hidden');
    breakdownChips.innerHTML = '';
    alternativesCard.classList.add('hidden');
    alternativesList.innerHTML = '';
    return;
  }

  const { l2k, k2l } = getCustomDicts();
  const result =
    direction === 'lao-to-karaoke'
      ? laoToKaraoke(val, currentStyle, l2k)
      : karaokeToLao(val, k2l);

  outputEl.textContent = result.text;
  outputEl.classList.remove('empty');

  const wordTokens = result.tokens.filter((t) => t.isLao && t.raw.trim() && t.roman.trim());
  if (wordTokens.length > 0) {
    breakdownCard.classList.remove('hidden');
    breakdownChips.innerHTML = wordTokens
      .map(
        (t) => `
        <div class="chip">
          <span class="chip-raw">${escapeHtml(t.raw)}</span>
          <span class="chip-rom">${escapeHtml(t.roman)}</span>
        </div>`
      )
      .join('');
  } else {
    breakdownCard.classList.add('hidden');
  }

  // Show alternative spellings in both directions (ambiguous shortcuts like ph -> ເພິ່ນ / ໃຜ)
  const alts =
    direction === 'lao-to-karaoke'
      ? laoToKaraokeAlternatives(val, currentStyle, l2k)
      : karaokeToLaoAlternatives(val, k2l);

  if (alts.length > 0) {
    alternativesCard.classList.remove('hidden');
    alternativesList.innerHTML = alts
      .map(
        (a) => `
        <button class="alt-pill" data-copy="${escapeHtml(a.text)}">
          <span>${escapeHtml(a.text)}</span>
          <span class="alt-tag">${escapeHtml(a.label)}</span>
        </button>`
      )
      .join('');
  } else {
    alternativesCard.classList.add('hidden');
  }
}

function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

// Click alternative pill to copy
alternativesList.addEventListener('click', async (e) => {
  const pill = e.target.closest('.alt-pill');
  if (!pill) return;
  try {
    await navigator.clipboard.writeText(pill.dataset.copy);
    copyStatusEl.textContent = `ສຳເນົາ "${pill.dataset.copy}" ແລ້ວ ✓`;
    setTimeout(() => {
      copyStatusEl.textContent = '';
    }, 2000);
  } catch {
    // ignore clipboard error
  }
});

// View & Tab switching (with Poster Landing Page)
const landingSection = document.getElementById('tab-home');
function showView(target) {
  const isHome = target === 'home';
  document.body.classList.toggle('view-home', isHome);

  if (landingSection) {
    landingSection.classList.toggle('active', isHome);
  }

  document.querySelectorAll('.nav-btn').forEach((b) => {
    b.classList.toggle('active', !isHome && b.dataset.tab === target);
  });
  document.querySelectorAll('.tab-panel').forEach((p) => {
    p.classList.toggle('active', !isHome && p.id === `tab-${target}`);
  });

  if (target === 'converter') {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

document.querySelectorAll('.nav-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    const target = btn.dataset.tab;
    showView(target);
    history.replaceState(null, '', `#${target}`);
  });
});

const brandHomeLink = document.getElementById('brand-home-link');
if (brandHomeLink) {
  brandHomeLink.addEventListener('click', (e) => {
    e.preventDefault();
    showView('home');
    history.replaceState(null, '', '#home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

const startBtn = document.getElementById('start-btn');
if (startBtn) {
  startBtn.addEventListener('click', () => {
    showView('converter');
    history.replaceState(null, '', '#converter');
    setTimeout(() => inputEl.focus(), 120);
  });
}

// Interactive swap on landing preview cards
let previewReversed = false;
const landingSwapBtn = document.getElementById('landing-swap-btn');
if (landingSwapBtn) {
  landingSwapBtn.addEventListener('click', () => {
    previewReversed = !previewReversed;
    const leftLabel = document.getElementById('preview-left-label');
    const rightLabel = document.getElementById('preview-right-label');
    const leftText = document.getElementById('preview-left-text');
    const rightText = document.getElementById('preview-right-text');
    if (previewReversed) {
      leftLabel.textContent = 'KARAOKE';
      leftText.innerHTML = 'sa bai dee<br />khrop jai laiy2';
      leftText.classList.add('is-karaoke');
      rightLabel.textContent = 'LAO';
      rightText.innerHTML = 'ສະບາຍດີ<br />ຂອບໃຈຫຼາຍໆ';
      rightText.classList.remove('is-karaoke');
    } else {
      leftLabel.textContent = 'LAO';
      leftText.innerHTML = 'ສະບາຍດີ<br />ຂອບໃຈຫຼາຍໆ';
      leftText.classList.remove('is-karaoke');
      rightLabel.textContent = 'KARAOKE';
      rightText.innerHTML = 'sa bai dee<br />khrop jai laiy2';
      rightText.classList.add('is-karaoke');
    }
  });
}

// Restore view from URL hash on initial load (default: 'home' poster page)
const initialHash = location.hash.replace('#', '');
if (['converter', 'learn', 'game'].includes(initialHash)) {
  showView(initialHash);
} else {
  showView('home');
}

// Style pills
document.querySelectorAll('.style-pill').forEach((pill) => {
  pill.addEventListener('click', () => {
    currentStyle = pill.dataset.style;
    document.querySelectorAll('.style-pill').forEach((p) => p.classList.remove('active'));
    pill.classList.add('active');
    updateStyleDesc();
    convert();
  });
});

// Swap direction
document.getElementById('swap-btn').addEventListener('click', () => {
  const prevOut = outputEl.classList.contains('empty') ? '' : outputEl.textContent;
  direction = direction === 'lao-to-karaoke' ? 'karaoke-to-lao' : 'lao-to-karaoke';

  if (direction === 'lao-to-karaoke') {
    leftLangEl.textContent = 'ລາວ';
    rightLangEl.textContent = 'Karaoke';
    inputEl.placeholder = 'ພິມ ຫຼື ວາງຂໍ້ຄວາມພາສາລາວທີ່ນີ້...';
  } else {
    leftLangEl.textContent = 'Karaoke';
    rightLangEl.textContent = 'ລາວ';
    inputEl.placeholder = 'ພິມຄາລາໂອເກະທີ່ນີ້ (ເຊັ່ນ: sabaidee)...';
  }

  if (prevOut) {
    inputEl.value = prevOut;
  }
  convert();
});

// Input & Actions
inputEl.addEventListener('input', convert);

document.getElementById('clear-btn').addEventListener('click', () => {
  inputEl.value = '';
  convert();
  inputEl.focus();
});

document.getElementById('paste-btn').addEventListener('click', async () => {
  try {
    const text = await navigator.clipboard.readText();
    inputEl.value = text;
    convert();
  } catch {
    inputEl.focus();
  }
});

document.getElementById('copy-btn').addEventListener('click', async () => {
  if (outputEl.classList.contains('empty')) return;
  try {
    await navigator.clipboard.writeText(outputEl.textContent);
    copyStatusEl.textContent = 'ສຳເນົາແລ້ວ ✓';
    setTimeout(() => {
      copyStatusEl.textContent = '';
    }, 2000);
  } catch {
    copyStatusEl.textContent = 'ບໍ່ສາມາດສຳເນົາໄດ້';
  }
});

// Render Common Phrases
const phrasesGrid = document.getElementById('phrases-grid');
phrasesGrid.innerHTML = COMMON_PHRASES.map(
  (p) => `
  <button class="phrase-card" data-lao="${escapeHtml(p.lao)}">
    <div class="phrase-lao">${escapeHtml(p.lao)}</div>
    <div class="phrase-kar">${escapeHtml(p.karaoke)}</div>
    ${p.meaning ? `<div class="phrase-meaning">${escapeHtml(p.meaning)}</div>` : ''}
  </button>`
).join('');

phrasesGrid.addEventListener('click', (e) => {
  const card = e.target.closest('.phrase-card');
  if (!card) return;
  if (direction !== 'lao-to-karaoke') {
    document.getElementById('swap-btn').click();
  }
  inputEl.value = card.dataset.lao;
  convert();
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Render Reference Tables
document.getElementById('style-examples-body').innerHTML = STYLE_EXAMPLES.map(
  (r) => `
  <tr>
    <td><strong>${escapeHtml(r.lao)}</strong></td>
    <td><code>${escapeHtml(r.chat)}</code></td>
    <td><code>${escapeHtml(r.moh)}</code></td>
    <td><code>${escapeHtml(r.bgn)}</code></td>
  </tr>`
).join('');

document.getElementById('consonants-body').innerHTML = CONSONANTS_TABLE.map(
  (r) => `
  <tr>
    <td><strong>${escapeHtml(r.lao)}</strong></td>
    <td><code>${escapeHtml(r.chat)}</code></td>
    <td><code>${escapeHtml(r.moh)}</code></td>
    <td><code>${escapeHtml(r.bgn)}</code></td>
    <td>${escapeHtml(r.example)}</td>
  </tr>`
).join('');

document.getElementById('vowels-body').innerHTML = VOWELS_TABLE.map(
  (r) => `
  <tr>
    <td><strong>${escapeHtml(r.lao)}</strong></td>
    <td><code>${escapeHtml(r.chat)}</code></td>
    <td><code>${escapeHtml(r.moh)}</code></td>
    <td>${escapeHtml(r.example)}</td>
  </tr>`
).join('');

// Typing Game
let gameIdx = 0;
let gameScore = 0;
let gameStreak = 0;
const gameWordEl = document.getElementById('game-word');
const gameInputEl = document.getElementById('game-input');
const gameScoreEl = document.getElementById('game-score');
const gameStreakEl = document.getElementById('game-streak');
const gameFeedbackEl = document.getElementById('game-feedback');

function loadGamePrompt() {
  gameWordEl.textContent = GAME_PROMPTS[gameIdx].lao;
  gameInputEl.value = '';
  gameFeedbackEl.textContent = '';
  gameFeedbackEl.className = 'game-feedback';
}

function normalizeText(str) {
  return (str || '').trim().toLowerCase().replace(/\s+/g, ' ');
}

function stripSpaces(str) {
  return (str || '').replace(/\s+/g, '').replace(/[?.,!]/g, '');
}

function isGameAnswerCorrect(guess, prompt) {
  const normGuess = normalizeText(guess);
  const compactGuess = normGuess.replace(/\s+/g, '');
  const { l2k, k2l } = getCustomDicts();

  // 1. Direct match against curated accepted answers (ignoring extra spaces)
  for (const ans of prompt.answers) {
    const normAns = normalizeText(ans);
    if (normGuess === normAns || compactGuess === normAns.replace(/\s+/g, '')) {
      return true;
    }
  }

  // 2. Match against engine's generated Karaoke forms (chat, moh, bgn, alternatives)
  const targetLaoCompact = stripSpaces(prompt.lao);
  const generated = [
    laoToKaraoke(prompt.lao, 'chat', l2k).text,
    laoToKaraoke(prompt.lao, 'moh', l2k).text,
    laoToKaraoke(prompt.lao, 'bgn', l2k).text,
    ...laoToKaraokeAlternatives(prompt.lao, 'chat', l2k).map((a) => a.text),
  ];
  for (const g of generated) {
    const normG = normalizeText(g);
    if (normGuess === normG || compactGuess === normG.replace(/\s+/g, '')) {
      return true;
    }
  }

  // 3. Round-trip match: if converting the player's Karaoke back to Lao equals the prompt
  const backToLao = karaokeToLao(guess, k2l).text;
  if (stripSpaces(backToLao) === targetLaoCompact) {
    return true;
  }

  return false;
}

gameInputEl.addEventListener('keydown', (e) => {
  if (e.key !== 'Enter') return;
  const guess = gameInputEl.value.trim();
  if (!guess) return;
  const prompt = GAME_PROMPTS[gameIdx];
  if (isGameAnswerCorrect(guess, prompt)) {
    gameScore += 10;
    gameStreak += 1;
    gameScoreEl.textContent = gameScore;
    gameStreakEl.textContent = gameStreak;
    gameFeedbackEl.textContent = `ຖືກຕ້ອງ! "${guess}" ✓`;
    gameFeedbackEl.className = 'game-feedback ok';
    gameIdx = (gameIdx + 1) % GAME_PROMPTS.length;
    setTimeout(loadGamePrompt, 700);
  } else {
    gameStreak = 0;
    gameStreakEl.textContent = gameStreak;
    gameFeedbackEl.textContent = `ລອງໃໝ່! ຕົວຢ່າງຄຳຕອບ: ${prompt.answers.slice(0, 3).join(' · ')}`;
    gameFeedbackEl.className = 'game-feedback err';
  }
});

document.getElementById('game-skip').addEventListener('click', () => {
  gameStreak = 0;
  gameStreakEl.textContent = gameStreak;
  gameIdx = (gameIdx + 1) % GAME_PROMPTS.length;
  loadGamePrompt();
});

// Custom dictionary / teach new word
const teachLaoEl = document.getElementById('teach-lao');
const teachKarEl = document.getElementById('teach-kar');
const teachStatusEl = document.getElementById('teach-status');
const customCountEl = document.getElementById('custom-count');
const customListEl = document.getElementById('custom-list');

function renderCustomList() {
  customCountEl.textContent = String(customPairs.length);
  customListEl.innerHTML = customPairs
    .map(
      (p, idx) => `
      <span class="custom-pill">
        <span><strong>${escapeHtml(p.lao)}</strong> ⇄ <code>${escapeHtml(p.karaoke)}</code></span>
        <button class="custom-del" data-idx="${idx}" title="ລຶບ">✕</button>
      </span>`
    )
    .join('');
}

document.getElementById('teach-save-btn').addEventListener('click', () => {
  const lao = teachLaoEl.value.trim();
  const karaoke = teachKarEl.value.trim().replace(/[ \t]+/g, ' ');
  if (!lao || !karaoke) {
    teachStatusEl.textContent = 'ກະລຸນາໃສ່ທັງພາສາລາວ ແລະ ຄາລາໂອເກະ';
    return;
  }
  if (!/[\u0E80-\u0EFF]/.test(lao)) {
    teachStatusEl.textContent = 'ຊ່ອງພາສາລາວຕ້ອງມີຕົວອັກສອນລາວຢ່າງໜ້ອຍ 1 ໂຕ';
    return;
  }
  if (!/[a-zA-Z]/.test(karaoke)) {
    teachStatusEl.textContent = 'ຊ່ອງຄາລາໂອເກະຕ້ອງມີຕົວອັກສອນພາສາອັງກິດຢ່າງໜ້ອຍ 1 ໂຕ';
    return;
  }
  // Replace existing entry for the same Lao text so newer corrections take effect cleanly
  const existingIdx = customPairs.findIndex((p) => p.lao === lao);
  const isUpdate = existingIdx !== -1;
  if (isUpdate) {
    customPairs.splice(existingIdx, 1);
  }
  customPairs.unshift({ lao, karaoke, style: currentStyle });
  saveCustomPairs();
  renderCustomList();
  teachLaoEl.value = '';
  teachKarEl.value = '';
  teachStatusEl.textContent = isUpdate
    ? `ອັບເດດ "${lao}" ⇄ "${karaoke}" ແລ້ວ ✓`
    : `ບັນທຶກ "${lao}" ⇄ "${karaoke}" ແລ້ວ ✓`;
  setTimeout(() => {
    teachStatusEl.textContent = '';
  }, 2500);
  convert();
});

customListEl.addEventListener('click', (e) => {
  const btn = e.target.closest('.custom-del');
  if (!btn) return;
  const idx = Number(btn.dataset.idx);
  customPairs.splice(idx, 1);
  saveCustomPairs();
  renderCustomList();
  convert();
});

document.getElementById('export-jsonl-btn').addEventListener('click', () => {
  if (customPairs.length === 0) {
    teachStatusEl.textContent = 'ຍັງບໍ່ມີຄຳທີ່ສອນໄວ້';
    return;
  }
  const lines = [];
  for (const p of customPairs) {
    lines.push(JSON.stringify({ direction: 'lao_to_karaoke', style: p.style || 'chat', input: p.lao, target: p.karaoke }));
    lines.push(JSON.stringify({ direction: 'karaoke_to_lao', style: p.style || 'chat', input: p.karaoke, target: p.lao }));
  }
  const blob = new Blob([lines.join('\n') + '\n'], { type: 'application/jsonl' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'custom_lao_karaoke.jsonl';
  a.click();
  URL.revokeObjectURL(url);
});

// Load full abbreviations dataset into Learn tab with live search filter
let allAbbreviations = [];
function renderAbbreviations(list) {
  const tbody = document.getElementById('abbr-table-body');
  const countEl = document.getElementById('abbr-count');
  if (!tbody) return;
  if (countEl) countEl.textContent = String(list.length);
  if (list.length === 0) {
    tbody.innerHTML = '<tr><td colspan="4">ບໍ່ພົບຄຳທີ່ຄົ້ນຫາ</td></tr>';
    return;
  }
  tbody.innerHTML = list
    .map(
      (item) => `
      <tr>
        <td><code>${escapeHtml(item.abbr)}</code></td>
        <td><strong>${escapeHtml(item.lao)}</strong></td>
        <td>${escapeHtml((item.variants || []).join(', '))}</td>
        <td>${escapeHtml(item.meaning || '')}</td>
      </tr>`
    )
    .join('');
}

async function loadAbbreviationsTable() {
  const tbody = document.getElementById('abbr-table-body');
  if (!tbody) return;
  try {
    const res = await fetch('./data/abbreviations.json?v=70');
    const data = await res.json();
    allAbbreviations = data.abbreviations || [];
    renderAbbreviations(allAbbreviations);
  } catch {
    tbody.innerHTML = '<tr><td colspan="4">ບໍ່ສາມາດໂຫຼດຄັງຄຳຫຍໍ້ໄດ້</td></tr>';
  }
}

const abbrSearchEl = document.getElementById('abbr-search');
if (abbrSearchEl) {
  abbrSearchEl.addEventListener('input', () => {
    const q = abbrSearchEl.value.trim().toLowerCase();
    if (!q) {
      renderAbbreviations(allAbbreviations);
      return;
    }
    const filtered = allAbbreviations.filter(
      (item) =>
        (item.abbr || '').toLowerCase().includes(q) ||
        (item.lao || '').toLowerCase().includes(q) ||
        (item.meaning || '').toLowerCase().includes(q) ||
        (item.variants || []).some((v) => v.toLowerCase().includes(q))
    );
    renderAbbreviations(filtered);
  });
}

// Theme toggle (Light / Dark)
const THEME_KEY = 'okelao_theme';
const themeBtn = document.getElementById('theme-toggle');
const ICON_MOON = `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`;
const ICON_SUN = `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>`;

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  if (themeBtn) themeBtn.innerHTML = theme === 'dark' ? ICON_SUN : ICON_MOON;
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {
    // ignore storage errors
  }
}
if (themeBtn) {
  let savedTheme = 'light';
  try {
    savedTheme = localStorage.getItem(THEME_KEY) || 'light';
  } catch {
    savedTheme = 'light';
  }
  applyTheme(savedTheme);
  themeBtn.addEventListener('click', () => {
    const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    applyTheme(next);
  });
}

// Init
updateStyleDesc();
renderCustomList();
convert();
loadGamePrompt();
loadAbbreviationsTable();
