/* ══════════════════════════════════════════
   api.js – fetch helper + sdílené utility
   ══════════════════════════════════════════ */

/**
 * Fetch wrapper – automaticky serializuje body do JSON
 * a posílá správné hlavičky.
 */
function api(url, opt = {}) {
  return fetch(url, {
    headers: { 'Content-Type': 'application/json' },
    ...opt,
    body: opt.body ? JSON.stringify(opt.body) : undefined,
  });
}

/* ── Ikony obtížnosti (z assets) ── */
const DIFF_ICONS = {
  beginner: '/static/assets/TdA _ Icons/vector/vector-black/t-1-beginner-black.svg',
  easy:     '/static/assets/TdA _ Icons/vector/vector-black/t-2-easy-black.svg',
  medium:   '/static/assets/TdA _ Icons/vector/vector-black/t-3-medium-black.svg',
  hard:     '/static/assets/TdA _ Icons/vector/vector-black/t-4-hard-black.svg',
  extreme:  '/static/assets/TdA _ Icons/vector/vector-black/t-5-extreme-black.svg',
};

const DIFF_LABEL = {
  beginner: 'Začátečník',
  easy:     'Lehká',
  medium:   'Střední',
  hard:     'Těžká',
  extreme:  'Extrémní',
};

/**
 * Vrátí HTML badge s ikonkou a popisem obtížnosti.
 * @param {string} level – klíč obtížnosti (beginner, easy, …)
 */
function diffBadge(level) {
  const icon  = DIFF_ICONS[level] || '';
  const label = DIFF_LABEL[level] || level || '';
  if (!icon && !label) return '';
  return icon
    ? `<span class="badge"><img src="${icon}" alt="">${label}</span>`
    : `<span class="badge">${label}</span>`;
}

/**
 * Formátuje ISO datum do českého formátu.
 * @param {string} iso
 */
function formatDate(iso) {
  return new Date(iso).toLocaleDateString('cs');
}

