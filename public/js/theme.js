/* ══════════════════════════════════════════
   theme.js – přepínání světlého a tmavého režimu
   Načítá se už v <head>, aby se režim nastavil ještě před vykreslením.
   ══════════════════════════════════════════ */
(function (global) {
  'use strict';

  const KEY = 'tda_theme';
  const META = { light: '#0070BB', dark: '#0c141d' };

  function read() {
    try { return global.localStorage.getItem(KEY) === 'dark' ? 'dark' : 'light'; }
    catch { return 'light'; }
  }

  let current = read();

  function applyTheme(t) {
    current = t === 'dark' ? 'dark' : 'light';
    document.documentElement.dataset.theme = current;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', META[current]);
  }

  function syncButton() {
    const btn = document.getElementById('theme-toggle');
    if (!btn) return;
    const isDark = current === 'dark';
    const label = isDark ? 'Světlý režim' : 'Tmavý režim';
    const action = isDark ? 'Přepnout na světlý režim' : 'Přepnout na tmavý režim';
    btn.setAttribute('aria-pressed', isDark ? 'true' : 'false');
    btn.setAttribute('aria-label', action);
    btn.setAttribute('title', action);
    const span = btn.querySelector('.theme-toggle-label');
    if (span) span.textContent = label;
  }

  function set(t) {
    applyTheme(t);
    try { global.localStorage.setItem(KEY, current); } catch { /* úložiště nedostupné */ }
    syncButton();
  }

  function toggle() { set(current === 'dark' ? 'light' : 'dark'); }

  function init() {
    const btn = document.getElementById('theme-toggle');
    if (btn && !btn.dataset.themeBound) {
      btn.dataset.themeBound = '1';
      btn.addEventListener('click', toggle);
    }
    syncButton();
  }

  // Okamžitá aplikace při načtení skriptu v <head> (bez probliknutí)
  applyTheme(current);

  global.THEME = { get: () => current, set, toggle, init, sync: syncButton };
})(typeof window !== 'undefined' ? window : globalThis);
