/* ══════════════════════════════════════════
   api.js – fetch helper + základní utility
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

/** Ošetří text před vložením do HTML (ochrana proti XSS) */
function esc(v) {
  return String(v ?? '').replace(/[&<>"']/g, ch =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
}
