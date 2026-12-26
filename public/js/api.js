/* ══════════════════════════════════════════
   api.js – fetch helper + sdílené pomocné funkce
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

/** Respektuje nastavení „omezit pohyb“ v systému. */
const prefersReducedMotion = () =>
  window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Sdílený seznam filtrů vlastností zastávek */
const STOP_FILTERS = [
  { key: 'is_transfer',           label: 'Přestupní' },
  { key: 'wheelchair_accessible', label: 'Bezbariérová' },
  { key: 'has_shelter',           label: 'Přístřešek' },
  { key: 'has_bench',             label: 'Lavička' },
  { key: 'has_ticket_machine',    label: 'Automat na jízdenky' },
  { key: 'has_display',           label: 'Informační displej' },
];

/** Sdílená karta zastávky pro domovskou stránku i katalog /stops */
function stopCardHtml(stop) {
  return `
    <article class="card course-card" data-href="/stops/${esc(stop.id)}">
      <div class="cc-media">
        <div class="card-thumb${stop.image_url ? '' : ' card-thumb-default'}">
          ${stop.image_url
            ? `<img src="${esc(stop.image_url)}" alt="${esc(stop.name)}" loading="lazy"
                    style="width:100%;height:100%;object-fit:cover;display:block;">`
            : `<img class="card-thumb-icon"
                    src="/static/assets/TdA _ Logo/SVG/Think-different-Academy_LOGO_oficialni-bile.svg"
                    alt="${esc(stop.name)}">`}
        </div>
      </div>
      <div class="cc-body">
        <div class="cc-eyebrow">
          <span class="cc-subject">${stop.is_transfer ? 'Přestupní uzel' : 'Zastávka'}</span>
          ${stop.has_ticket_machine ? '<span class="cc-lang">Automat</span>' : ''}
        </div>
        <h3>${esc(stop.name)}</h3>
        <div class="cc-facts">
          ${stop.wheelchair_accessible ? '<span class="tag-active">Bezbariérová</span>' : ''}
          ${stop.has_shelter ? '<span class="badge">Přístřešek</span>' : ''}
          ${stop.has_display ? '<span class="badge">Displej</span>' : ''}
        </div>
        <div class="cc-foot">
          <span class="card-teacher">Poloha v kampusu: <b>${esc(stop.x)}, ${esc(stop.y)}</b></span>
          <a class="cc-go" href="/stops/${esc(stop.id)}" data-link aria-label="Detail zastávky ${esc(stop.name)}">&rarr;</a>
        </div>
      </div>
    </article>`;
}

/** Číslo, které se při zobrazení plynule dopočítá z nuly. */
function countUp(el, target, ms = 750) {
  if (!el) return;
  if (prefersReducedMotion() || target < 2) { el.textContent = target; return; }
  const t0 = performance.now();
  const tick = now => {
    const p = Math.min(1, (now - t0) / ms);
    el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
    if (p < 1 && document.body.contains(el)) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}
