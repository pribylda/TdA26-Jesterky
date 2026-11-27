/* ══════════════════════════════════════════
   api.js – fetch helper + sdílené utility
   ══════════════════════════════════════════ */

/**
 * Fetch wrapper – automaticky serializuje body do JSON
 * a posílá správné hlavičky.
 */
function api(url, opt = {}) {
  // FormData (nahrávání souborů) se posílá beze změny, prohlížeč doplní správnou hlavičku
  const isForm = typeof FormData !== 'undefined' && opt.body instanceof FormData;
  return fetch(url, {
    headers: isForm ? {} : { 'Content-Type': 'application/json' },
    ...opt,
    body: opt.body ? (isForm ? opt.body : JSON.stringify(opt.body)) : undefined,
  });
}

/** Ošetří text před vložením do HTML (ochrana proti XSS) */
function esc(v) {
  return String(v ?? '').replace(/[&<>"']/g, ch =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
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

/** Vrátí metadata jazyka z nabídky stránky (I18N.LANGS). */
function getCourseLang(code) {
  const langs = (typeof I18N !== 'undefined' && I18N.LANGS) || [];
  return langs.find(l => l.code === code) || null;
}

/** Odznak jazyka kurzu podle nabídky jazyků stránky. */
function courseLangBadge(code) {
  const lang = getCourseLang(code);
  if (!lang) return '';
  return `<span class="tag-lang" title="Jazyk kurzu: ${esc(lang.name)}">🌐 <span translate="no">${esc(lang.name)}</span></span>`;
}

/**
 * Zjistí, zda je kurz již uzavřený podle data closedAt.
 */
function isCourseClosed(closedAt) {
  if (!closedAt) return false;
  const d = new Date(closedAt);
  return !isNaN(d.getTime()) && d <= new Date();
}

/**
 * Vrátí HTML odznaku se stavem kurzu (Aktivní s budoucím datem nebo Uzavřený s datem).
 */
function courseStatusBadge(closedAt) {
  if (!closedAt) return '<span class="tag-active">✅ Aktivní</span>';
  return isCourseClosed(closedAt)
    ? `<span class="tag-closed">🔒 Uzavřen (${formatDate(closedAt)})</span>`
    : `<span class="tag-active">📅 Uzavře se: ${formatDate(closedAt)}</span>`;
}

/**
 * Vrátí HTML náhledového obrázku kurzu, nebo výchozí pozadí ze složky assets s logem TdA.
 * Pokud je kurz uzavřený, obrázek i pozadí se zobrazí černobíle (grayscale).
 */
function courseThumbHtml(c) {
  const hasImg = !!(c && c.imageUrl);
  const closed = isCourseClosed(c && c.closedAt);
  const classes = ['card-thumb'];
  if (!hasImg) classes.push('card-thumb-default');
  if (closed) classes.push('is-closed');

  return `
    <div class="${classes.join(' ')}">
      ${hasImg ? `<img src="${esc(c.imageUrl)}" alt="${esc(c.name)}" loading="lazy" onerror="this.remove(); this.parentElement.classList.add('card-thumb-default');">` : ''}
      <img class="card-thumb-icon"
           src="/static/assets/TdA _ Logo/SVG/Think-different-Academy_LOGO_oficialni-bile.svg"
           alt="Think different Academy">
      ${closed ? '<span class="thumb-closed-badge">🔒 Uzavřeno</span>' : ''}
      ${c && c.uuid ? favButtonHtml(c.uuid) : ''}
    </div>`;
}

/**
 * Formátuje ISO datum do českého formátu.
 * @param {string} iso
 */
function formatDate(iso) {
  return new Date(iso).toLocaleDateString(I18N.locale);
}


/* ── Studijní materiály: pomocné funkce ── */

/** Velikost souboru čitelně (1,2 MB) */
function formatSize(bytes) {
  if (bytes < 1024) return bytes + ' B';
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(0) + ' kB';
  return I18N.decimal((bytes / 1024 / 1024).toFixed(1)) + ' MB';
}

/** Absolutní adresu ze serveru převede na cestu na stejném webu (funguje i za proxy s HTTPS). */
function localPath(url) {
  try { const u = new URL(url, location.origin); return u.pathname + u.search; } catch { return ''; }
}

/** Povolí jen odkazy http(s) – ochrana proti javascript: adresám. */
function safeHref(url) {
  try { const u = new URL(url); return /^https?:$/.test(u.protocol) ? u.href : '#'; } catch { return '#'; }
}

/** Zkratka typu souboru z přípony (PDF, DOCX…) */
function fileExt(name) {
  const m = /\.([a-z0-9]+)$/i.exec(name || '');
  return m ? m[1].toUpperCase() : 'SOUBOR';
}

/** Ikona materiálu: favicon odkazu, nebo obecná ikona souboru / odkazu */
function materialIcon(m) {
  const base = '/static/assets/TdA _ Icons/vector/vector-black/';
  if (m.type === 'url' && m.faviconUrl)
    return `<img src="${esc(localPath(m.faviconUrl))}" alt="" width="24" height="24" loading="lazy">`;
  return `<img src="${base}${m.type === 'file' ? 'files-black.svg' : 'connect-black.svg'}" alt="" width="24" height="24">`;
}

/** Povolené přípony pro nahrávání (shodné se serverem) a limit velikosti */
const UPLOAD_EXT = ['pdf', 'docx', 'txt', 'png', 'jpg', 'jpeg', 'gif', 'mp4', 'mp3'];
const UPLOAD_MAX = 30 * 1024 * 1024;


/* ── Kvízy: pomocné funkce ── */

/** České skloňování podle počtu: plural(3, 'otázka', 'otázky', 'otázek') → 'otázky' */
function plural(n, one, few, many) {
  return n === 1 ? one : (n >= 2 && n <= 4 ? few : many);
}

/** Datum a čas v českém formátu */
function formatDateTime(iso) {
  return new Date(iso).toLocaleString(I18N.locale);
}

/** Text z chybové odpovědi API (pole message), jinak výchozí hláška */
async function apiError(r, fallback) {
  try { return (await r.json()).message || fallback; } catch { return fallback; }
}


/* ── Oblíbené kurzy ──
   Portál nemá účty studentů, proto se oblíbené ukládají jen v tomto prohlížeči (localStorage).
   Když je úložiště zakázané, drží se v paměti do zavření stránky. */
const FAV_KEY = 'tda_favorites';
let _favMem = null;

function favList() {
  if (_favMem) return _favMem;
  try {
    const v = JSON.parse(localStorage.getItem(FAV_KEY) || '[]');
    return Array.isArray(v) ? v.filter(x => typeof x === 'string') : [];
  } catch { return []; }
}
function favSave(list) {
  try { localStorage.setItem(FAV_KEY, JSON.stringify(list)); _favMem = null; }
  catch { _favMem = list; }
}
const favHas = uuid => favList().includes(uuid);

/** Přidá/odebere kurz z oblíbených; vrací nový stav (true = je v oblíbených). */
function favToggle(uuid) {
  const list = favList();
  const i = list.indexOf(uuid);
  if (i >= 0) list.splice(i, 1); else list.push(uuid);
  favSave(list);
  return i < 0;
}

/** Tlačítko se srdíčkem; stav i popisek hlídá favSync. */
function favButtonHtml(uuid, label = false) {
  const on = favHas(uuid);
  return `<button type="button" class="fav-btn${label ? ' fav-btn-label' : ''}${on ? ' is-fav' : ''}" data-fav="${esc(uuid)}"
            aria-pressed="${on}" title="${on ? 'Odebrat z oblíbených' : 'Přidat do oblíbených'}">
            <span class="fav-heart" aria-hidden="true">${on ? '♥' : '♡'}</span>${label ? `<span class="fav-text">${on ? 'V oblíbených' : 'Přidat do oblíbených'}</span>` : ''}
          </button>`;
}

/** Sjednotí vzhled všech tlačítek téhož kurzu na stránce. */
function favSync(uuid) {
  const on = favHas(uuid);
  document.querySelectorAll('[data-fav]').forEach(b => {
    if (b.dataset.fav !== uuid) return;
    b.classList.toggle('is-fav', on);
    b.setAttribute('aria-pressed', on);
    b.title = on ? 'Odebrat z oblíbených' : 'Přidat do oblíbených';
    b.querySelector('.fav-heart').textContent = on ? '♥' : '♡';
    const t = b.querySelector('.fav-text');
    if (t) t.textContent = on ? 'V oblíbených' : 'Přidat do oblíbených';
  });
}

document.addEventListener('click', e => {
  const b = e.target.closest('[data-fav]');
  if (!b) return;
  e.preventDefault();
  const uuid = b.dataset.fav;
  favToggle(uuid);
  favSync(uuid);
  document.dispatchEvent(new CustomEvent('favchange', { detail: { uuid } }));
});


/* ── Hodnocení hvězdičkami ── */

/** Hvězdičky pro zobrazení (value 0–5, může být desetinné); text pro čtečky obsahuje číselnou hodnotu. */
function starsHtml(value) {
  const full = Math.round(Number(value) || 0);
  return `<span class="stars" role="img" aria-label="Hodnocení ${value} z 5">`
    + '★'.repeat(full) + '<span class="stars-off">' + '★'.repeat(5 - full) + '</span></span>';
}

/** Malý odznak průměrného hodnocení pro kartu kurzu (nebo značka, že kurz zatím nemá hodnocení). */
function ratingBadge(c) {
  if (!c) return '';
  if (!c.reviewsCount) {
    return `<span class="tag-rating tag-rating-empty"><span aria-hidden="true">☆</span> Bez hodnocení</span>`;
  }
  return `<span class="tag-rating" title="${c.reviewsCount} ${plural(c.reviewsCount, 'recenze', 'recenze', 'recenzí')}">★ ${I18N.decimal(c.ratingAverage)} <small>(${c.reviewsCount})</small></span>`;
}
