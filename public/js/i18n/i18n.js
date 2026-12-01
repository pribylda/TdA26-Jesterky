/* ══════════════════════════════════════════
   i18n/i18n.js – přepínání jazyků (CZ, EN, DE, SK, PL)

   Jak to funguje:
   • Zdrojovým jazykem je čeština – texty ve views zůstávají česky.
   • Slovníky (strings.*.js) mapují český text na EN / DE / SK / PL.
   • Po každém vykreslení stránky (MutationObserver) se texty, atributy
     (placeholder, title, aria-label, alt) a hlášky alert/confirm přeloží.
     Hlášky ze serveru i automatické události v kanálu se překládají
     na klientovi, takže se API ani databáze nemění.
   • FAQ má kompletní překlady po jazycích (faq.*.js).
   • Obsah zadaný lektory (názvy kurzů, popisy, příspěvky…) se nepřekládá.

   Nový text přidáte řádkem do strings.ui.js:
     český text ¦ English ¦ Deutsch ¦ Slovenčina ¦ Polski
   Proměnné se zapisují jako {0}, {1} …
   ══════════════════════════════════════════ */
(function (global) {
  'use strict';

  const LANGS = [
    { code: 'cs', label: 'CZ', name: 'Čeština',    locale: 'cs-CZ' },
    { code: 'en', label: 'EN', name: 'English',    locale: 'en-GB' },
    { code: 'de', label: 'DE', name: 'Deutsch',    locale: 'de-DE' },
    { code: 'sk', label: 'SK', name: 'Slovenčina', locale: 'sk-SK' },
    { code: 'pl', label: 'PL', name: 'Polski',     locale: 'pl-PL' },
  ];
  const CODES     = LANGS.map(l => l.code);
  const COLS      = ['en', 'de', 'sk', 'pl'];            // pořadí sloupců ve slovnících
  const STORE_KEY = 'tda_lang';
  const ATTRS     = ['placeholder', 'title', 'aria-label', 'alt'];
  const SKIP_TAGS = new Set(['SCRIPT', 'STYLE', 'CODE', 'PRE', 'NOSCRIPT']);
  const SKIP_TEXT = new Set([...SKIP_TAGS, 'TEXTAREA']);
  const NO_I18N   = '[translate="no"],[data-no-i18n]';

  const dict = {};
  COLS.forEach(c => { dict[c] = { exact: new Map(), patterns: [], faq: {} }; });
  let current = 'cs';

  /* ── Slovníky ─────────────────────────────────────────────── */

  function addEntry(lang, key, value) {
    const d = dict[lang];
    if (!/\{\d+\}/.test(key)) { d.exact.set(key, value); return; }

    // Klíč s proměnnými ({0}, {1}…) se změní na regulární výraz
    let src = '', lit = 0;
    const idx = [];
    key.split(/(\{\d+\})/).forEach(part => {
      const m = /^\{(\d+)\}$/.exec(part);
      if (m) { src += '(.+?)'; idx.push(Number(m[1])); }
      else   { src += part.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); lit += part.length; }
    });
    d.patterns.push({ re: new RegExp('^' + src + '$', 's'), idx, tpl: value, lit,
                       weak: value === key });   // „identitní“ vzor ({0}. {1}) jen jako poslední možnost
    d.patterns.sort((a, b) => b.lit - a.lit);            // nejkonkrétnější vzory první
  }

  /** Načte řádky „česky ¦ en ¦ de ¦ sk ¦ pl“ (prázdné řádky a # komentáře se přeskočí). */
  function load(text) {
    text.split('\n').forEach((raw, n) => {
      const line = raw.trim();
      if (!line || line[0] === '#') return;
      const cols = line.split('¦').map(s => s.trim());
      if (cols.length !== 5) { console.warn('[i18n] špatný počet sloupců, řádek', n + 1, line); return; }
      const key = cols[0].replace(/\s+/g, ' ');
      COLS.forEach((c, i) => addEntry(c, key, cols[i + 1]));
    });
  }

  function addFaq(lang, data) { if (dict[lang]) dict[lang].faq = data; }
  function faq(catId)         { const d = dict[current]; return (d && d.faq[catId]) || null; }

  /* ── Množné číslo u podstatných jmen s číslem ("5 otázek") ── */

  const NOUNS = {
    question: { en: ['question', 'questions'], de: ['Frage', 'Fragen'],
                sk: ['otázka', 'otázky', 'otázok'], pl: ['pytanie', 'pytania', 'pytań'] },
    review:   { en: ['review', 'reviews'], de: ['Bewertung', 'Bewertungen'],
                sk: ['recenzia', 'recenzie', 'recenzií'], pl: ['recenzja', 'recenzje', 'recenzji'] },
  };
  const NUMS = [
    { key: 'question', re: /(\d+) (otázka|otázky|otázek)(?![\p{L}])/gu },
    { key: 'review',   re: /(\d+) (recenze|recenzí)(?![\p{L}])/gu },
  ];

  function pluralForm(forms, n, lang) {
    let i;
    if (lang === 'sk')      i = n === 1 ? 0 : (n >= 2 && n <= 4 ? 1 : 2);
    else if (lang === 'pl') i = n === 1 ? 0 : (n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14) ? 1 : 2);
    else                    i = n === 1 ? 0 : 1;
    return forms[i];
  }

  function numericNouns(s, lang) {
    let changed = false, out = s;
    NUMS.forEach(({ key, re }) => {
      out = out.replace(re, (_, n) => { changed = true; return n + ' ' + pluralForm(NOUNS[key][lang], Number(n), lang); });
    });
    return changed ? out : null;
  }

  /* ── Překlad jednoho textu ────────────────────────────────── */

  // Úvodní symboly (emoji, ✔, ✓, ♡, ☆, ←, ⚠, +) a koncové › se při hledání odloučí
  const SYM_RE = /^((?:[\p{Extended_Pictographic}\u2713\u2714\u2718\u2661\u2665\u2190-\u2193\u2605\u2606\u26A0+]\uFE0F?\s*)*)(.*?)(\s*[\u2039\u203A\u00AB\u00BB])?$/su;

  function lookup(key, lang, depth) {
    const d = dict[lang];
    const hit = d.exact.get(key);
    if (hit !== undefined) return hit;

    const viaPattern = weak => {
      if (depth >= 3) return null;
      for (const p of d.patterns) {
        if (p.weak !== weak) continue;
        const m = p.re.exec(key);
        if (m) return p.tpl.replace(/\{(\d+)\}/g, (_, n) => {
          const g = p.idx.indexOf(Number(n));
          return g < 0 ? '' : translate(m[g + 1], lang, depth + 1);   // proměnné se překládají také
        });
      }
      return null;
    };

    let out = viaPattern(false);
    if (out != null) return out;

    out = numericNouns(key, lang);
    if (out) return out;

    const s = SYM_RE.exec(key);
    if (s && s[2] && s[2] !== key && depth < 3) {
      const t = lookup(s[2], lang, depth + 1);
      if (t != null && t !== s[2]) return s[1] + t + (s[3] || '');
    }
    return viaPattern(true);
  }

  /** Přeloží text (zachová okrajové mezery); co není ve slovníku, zůstane beze změny. */
  function translate(s, lang, depth) {
    lang = lang || current; depth = depth || 0;
    if (lang === 'cs' || !dict[lang] || typeof s !== 'string') return s;
    const m = /^(\s*)([\s\S]*?)(\s*)$/.exec(s);
    if (!m[2]) return s;
    const out = lookup(m[2].replace(/\s+/g, ' '), lang, depth);
    return out == null ? s : m[1] + out + m[3];
  }

  /* ── Pomocné funkce pro formátování ───────────────────────── */

  const locale  = () => LANGS.find(l => l.code === current).locale;
  const decimal = v => String(v).replace('.', current === 'en' ? '.' : ',');

  /* ── Překlad DOM ──────────────────────────────────────────── */

  const textRec = new WeakMap();   // textový uzel → { orig: český originál, shown: co je zobrazeno }
  const attrRec = new WeakMap();   // prvek → { atribut: { orig, shown } }
  const skipped = el => !!(el && el.closest && el.closest(NO_I18N));

  function applyText(node) {
    const p = node.parentNode;
    if (!p || SKIP_TEXT.has(p.nodeName) || skipped(p)) return;
    const rec = textRec.get(node);
    if (!rec && current === 'cs') return;
    // Změnil text někdo jiný než my? Pak je to nový „originál“.
    const orig = rec && node.nodeValue === rec.shown ? rec.orig : node.nodeValue;
    const out = translate(orig);
    if (out !== node.nodeValue) node.nodeValue = out;
    textRec.set(node, { orig, shown: out });
  }

  function applyAttrs(el) {
    if (skipped(el)) return;
    let recs = attrRec.get(el);
    for (const a of ATTRS) {
      if (!el.hasAttribute(a)) continue;
      const val = el.getAttribute(a);
      const rec = recs && recs[a];
      if (!rec && current === 'cs') continue;
      const orig = rec && val === rec.shown ? rec.orig : val;
      const out = translate(orig);
      if (out !== val) el.setAttribute(a, out);
      if (!recs) { recs = {}; attrRec.set(el, recs); }
      recs[a] = { orig, shown: out };
    }
  }

  function walk(root) {
    if (root.nodeType === 3) { applyText(root); return; }
    if (root.nodeType !== 1 || SKIP_TAGS.has(root.nodeName) || skipped(root)) return;
    applyAttrs(root);
    const tw = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, {
      acceptNode: n => (n.nodeType === 1 && (SKIP_TAGS.has(n.nodeName) || n.matches(NO_I18N)))
        ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT,
    });
    let n;
    while ((n = tw.nextNode())) { if (n.nodeType === 3) applyText(n); else applyAttrs(n); }
  }

  function syncChrome() {
    document.documentElement.lang = current;
    const sel = document.getElementById('lang-select');
    if (sel && sel.value !== current) sel.value = current;
    const meta = document.querySelector('meta[name="description"]');
    if (meta) {
      if (!meta.dataset.cs) meta.dataset.cs = meta.content;
      meta.content = translate(meta.dataset.cs);
    }
  }

  function setLang(code, opts) {
    if (!CODES.includes(code)) code = 'cs';
    const changed = code !== current;
    current = code;
    try { localStorage.setItem(STORE_KEY, code); } catch { /* úložiště zakázané – jazyk platí do zavření stránky */ }
    if (typeof document === 'undefined') return;
    syncChrome();
    walk(document.body);
    if (changed && !(opts && opts.silent))
      document.dispatchEvent(new CustomEvent('i18n:change', { detail: { lang: code } }));
  }

  function detectLang() {
    try { const s = localStorage.getItem(STORE_KEY); if (CODES.includes(s)) return s; } catch { /* nic */ }
    const prefs = (typeof navigator !== 'undefined' && (navigator.languages || [navigator.language])) || [];
    for (const l of prefs) {
      const c = String(l || '').slice(0, 2).toLowerCase();
      if (CODES.includes(c)) return c;
    }
    return 'cs';
  }

  /* ── Veřejné API ──────────────────────────────────────────── */

  global.I18N = {
    LANGS, load, addFaq, faq, translate, setLang, decimal,
    t: s => translate(s),                      // I18N.t('Ukládám…') → text v aktuálním jazyce
    plural: (key, n) => current === 'cs' ? null : pluralForm(NOUNS[key][current], n, current),
    get lang() { return current; },
    get locale() { return locale(); },
  };

  /** Spustí překlad DOM; volá se až po načtení slovníků (viz i18n/init.js). */
  let started = false;
  function init() {
    if (started || typeof document === 'undefined') return;   // testy v Node nemají DOM
    started = true;
    current = detectLang();

  /* alert() a confirm() ukazují hlášky přeložené */
  ['alert', 'confirm'].forEach(fn => {
    const orig = global[fn].bind(global);
    global[fn] = msg => orig(translate(String(msg)));
  });

  /* Překlad všeho, co vznikne později (views se vykreslují přes innerHTML) */
  new MutationObserver(list => {
    if (current === 'cs') return;
    for (const m of list) {
      if (m.type === 'childList')          m.addedNodes.forEach(walk);
      else if (m.type === 'characterData') applyText(m.target);
      else if (m.type === 'attributes')    applyAttrs(m.target);
    }
  }).observe(document.body, {
    childList: true, subtree: true, characterData: true,
    attributes: true, attributeFilter: ATTRS,
  });

  /* Přepínač v navigaci */
  const sel = document.getElementById('lang-select');
  if (sel) sel.addEventListener('change', () => setLang(sel.value));

  setLang(current, { silent: true });
  }
  global.I18N.init = init;
})(typeof window !== 'undefined' ? window : globalThis);
