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
    </div>`;
}

/**
 * Formátuje ISO datum do českého formátu.
 * @param {string} iso
 */
function formatDate(iso) {
  return new Date(iso).toLocaleDateString('cs');
}


/* ── Studijní materiály: pomocné funkce ── */

/** Velikost souboru čitelně (1,2 MB) */
function formatSize(bytes) {
  if (bytes < 1024) return bytes + ' B';
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(0) + ' kB';
  return (bytes / 1024 / 1024).toFixed(1).replace('.', ',') + ' MB';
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
  return new Date(iso).toLocaleString('cs');
}

/** Text z chybové odpovědi API (pole message), jinak výchozí hláška */
async function apiError(r, fallback) {
  try { return (await r.json()).message || fallback; } catch { return fallback; }
}
