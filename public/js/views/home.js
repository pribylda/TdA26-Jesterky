/* ══════════════════════════════════════════
   views/home.js – domovská stránka dopravy v kampusu
   ══════════════════════════════════════════ */

let _spotTimer = null;

function viewHome() {
  clearInterval(_spotTimer);
  $('#app').innerHTML = `
    <section class="hero hero-split">
      <div class="hero-bg" aria-hidden="true"><i></i><i></i><i></i></div>
      <div class="hero-text">
        <img class="hero-logo" src="/static/assets/TdA _ Logo/SVG/Think-different-Academy_LOGO_oficialni-bile.svg"
             alt="Think different Academy">
        <h1>Think different Academy</h1>
        <p>Pohodlné cestování mezi budovami, kolejemi, laboratořemi a eventovými prostory našeho kampusu.</p>

        <form class="hero-search" id="hero-search" role="search">
          <input id="hero-q" type="search" placeholder="Kam máte namířeno? Hledat zastávku…" autocomplete="off" aria-label="Hledat zastávku">
          <button class="btn btn-primary" type="submit">
            <img src="/static/assets/TdA _ Icons/vector/vector-black/t-think-black.svg" alt="">
            Hledat
          </button>
        </form>

        <div class="chip-row hero-chips" aria-label="Rychlé filtry zastávek">
          <a class="chip" href="/stops?filter=is_transfer" data-link>Přestupní uzly</a>
          <a class="chip" href="/stops?filter=wheelchair_accessible" data-link>Bezbariérové</a>
          <a class="chip" href="/stops?filter=has_shelter" data-link>S přístřeškem</a>
          <a class="chip" href="/stops?filter=has_ticket_machine" data-link>S automatem</a>
        </div>

        <div style="margin-top:1.1rem;display:inline-flex;align-items:center;gap:.55rem;padding:.45rem .95rem;border-radius:999px;background:rgba(255,255,255,.14);border:1px solid rgba(255,255,255,.28);backdrop-filter:blur(8px);font-size:.92rem;font-weight:700;">
          <span id="api-health-dot" aria-hidden="true" style="width:9px;height:9px;border-radius:50%;background:#f59e0b;display:inline-block;"></span>
          <span id="api-health" aria-live="polite">Status: načítání…</span>
        </div>
      </div>

      <aside class="spotlight" id="spotlight" aria-live="polite" aria-label="Vybraná zastávka">
        <div class="spot-skeleton skeleton"></div>
      </aside>
    </section>

    <div class="statbar" id="statbar">
      <div class="stat"><strong data-k="total">0</strong><span>Zastávek v kampusu</span></div>
      <div class="stat"><strong data-k="transfer">0</strong><span>Přestupních uzlů</span></div>
      <div class="stat"><strong data-k="wheelchair">0</strong><span>Bezbariérových zastávek</span></div>
      <div class="stat"><strong data-k="displays">0</strong><span>S informačním displejem</span></div>
    </div>

    <section class="section">
      <div class="section-head">
        <div>
          <h2 class="section-title">
            <img src="/static/assets/TdA _ Icons/vector/vector-black/t-idea-black.svg" alt="">
            Vybrané zastávky
          </h2>
          <p class="section-subtitle">Důležité uzly a zastávky napříč celým kampusem.</p>
        </div>
        <a class="link-more" href="/stops" data-link>Zobrazit všechny zastávky &rsaquo;</a>
      </div>
      <div class="courses-grid" id="home-stops">
        ${'<div class="card skeleton sk-card"></div>'.repeat(3)}
      </div>
    </section>

    <section class="section">
      <h2 class="section-title">
        <img src="/static/assets/TdA _ Icons/vector/vector-black/t-play-black.svg" alt="">
        Jak se v kampusu zorientovat
      </h2>
      <p class="section-subtitle">Tři jednoduché kroky k vaší cílové zastávce.</p>
      <div class="courses-grid">
        <article class="card" style="padding:1.5rem;">
          <h3>1. Najděte zastávku</h3>
          <p style="margin-top:.5rem;color:var(--text-muted);">Zadejte název zastávky nebo vyberte vybavení, které potřebujete.</p>
        </article>
        <article class="card" style="padding:1.5rem;">
          <h3>2. Zkontrolujte vybavení</h3>
          <p style="margin-top:.5rem;color:var(--text-muted);">U každé zastávky hned vidíte bezbariérový přístup, přístřešek, lavičku i automat.</p>
        </article>
        <article class="card" style="padding:1.5rem;">
          <h3>3. Naplánujte cestu</h3>
          <p style="margin-top:.5rem;color:var(--text-muted);">Využijte přestupní uzly pro rychlý přesun mezi kolejemi, laboratořemi a eventovou halou.</p>
        </article>
      </div>
    </section>

    <section class="final-cta">
      <h2>Vyrážíte napříč kampusem?</h2>
      <p>Podívejte se na přehled všech zastávek a vyberte si tu nejbližší.</p>
      <div class="hero-actions">
        <a class="btn btn-primary" href="/stops" data-link>Otevřít seznam zastávek</a>
      </div>
    </section>`;

  $('#hero-search').addEventListener('submit', e => {
    e.preventDefault();
    const q = $('#hero-q').value.trim();
    go('/stops' + (q ? '?q=' + encodeURIComponent(q) : ''));
  });

  _loadHealthStatus();
  _loadHomeStops();
}

async function _loadHealthStatus() {
  const el = $('#api-health');
  const dot = $('#api-health-dot');
  if (!el) return;
  try {
    const res = await api('/api/v1/health');
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const data = await res.json();
    if (!$('#api-health')) return;
    const statusText = String(data.status || '').toUpperCase();
    el.textContent = `Status: ${statusText}`;
    if (dot) dot.style.background = statusText === 'OK' ? '#91F5AD' : '#f59e0b';
  } catch {
    if (!$('#api-health')) return;
    el.textContent = 'Status: ERROR';
    if (dot) dot.style.background = '#ef4444';
  }
}

async function _loadHomeStops() {
  let stops;
  try {
    const res = await api('/api/v1/stops');
    if (!res.ok) throw new Error('HTTP ' + res.status);
    stops = await res.json();
  } catch {
    const g = $('#home-stops');
    if (g) g.innerHTML = '<div class="empty" role="alert">Zastávky se momentálně nepodařilo načíst.</div>';
    const box = $('#spotlight');
    if (box) box.hidden = true;
    return;
  }

  if (!$('#home-stops')) return;

  const stats = {
    total: stops.length,
    transfer: stops.filter(s => s.is_transfer).length,
    wheelchair: stops.filter(s => s.wheelchair_accessible).length,
    displays: stops.filter(s => s.has_display).length,
  };
  document.querySelectorAll('#statbar [data-k]').forEach(el => countUp(el, stats[el.dataset.k]));

  const transfers = stops.filter(s => s.is_transfer);
  const picks = (transfers.length ? transfers : stops).slice(0, 4);
  _renderSpotlight(picks);

  const grid = $('#home-stops');
  if (!stops.length) {
    grid.innerHTML = '<div class="empty">Zatím nejsou k dispozici žádné zastávky.</div>';
    return;
  }
  const featured = [...transfers, ...stops.filter(s => !s.is_transfer)].slice(0, 6);
  grid.innerHTML = featured.map(stopCardHtml).join('');
}

function _renderSpotlight(picks) {
  const box = $('#spotlight');
  if (!box || !picks.length) { if (box) box.hidden = true; return; }
  let idx = 0;

  const show = i => {
    idx = (i + picks.length) % picks.length;
    const s = picks[idx];
    box.innerHTML = `
      <span class="spot-label">${s.is_transfer ? 'Přestupní uzel' : 'Vybraná zastávka'}</span>
      <div class="spot-body spot-fade" data-href="/stops/${esc(s.id)}">
        <div class="card-thumb${s.image_url ? '' : ' card-thumb-default'}">
          ${s.image_url
            ? `<img src="${esc(s.image_url)}" alt="${esc(s.name)}" loading="lazy"
                    style="width:100%;height:100%;object-fit:cover;display:block;">`
            : `<img class="card-thumb-icon"
                    src="/static/assets/TdA _ Logo/SVG/Think-different-Academy_LOGO_oficialni-bile.svg"
                    alt="${esc(s.name)}">`}
        </div>
        <h3>${esc(s.name)}</h3>
        <p>${s.wheelchair_accessible ? 'Bezbariérový přístup k dispozici.' : 'Standardní nástupiště.'}
           ${s.has_shelter ? ' Krytý přístřešek.' : ''}</p>
        <div class="meta-tags">
          ${s.has_display ? '<span class="badge">Informační displej</span>' : ''}
          ${s.has_ticket_machine ? '<span class="badge">Automat na jízdenky</span>' : ''}
        </div>
        <a class="btn btn-primary" href="/stops/${esc(s.id)}" data-link>Detail zastávky &rsaquo;</a>
      </div>
      ${picks.length > 1 ? `
        <div class="spot-dots">
          ${picks.map((_, k) => `<button type="button" class="${k === idx ? 'is-on' : ''}" data-i="${k}" aria-label="Zobrazit zastávku ${k + 1}"></button>`).join('')}
        </div>` : ''}`;
  };

  box.onclick = e => {
    const d = e.target.closest('.spot-dots button');
    if (d) show(Number(d.dataset.i));
  };

  show(0);

  if (picks.length > 1 && !prefersReducedMotion()) {
    let paused = false;
    box.addEventListener('mouseenter', () => { paused = true; });
    box.addEventListener('mouseleave', () => { paused = false; });
    box.addEventListener('focusin',    () => { paused = true; });
    box.addEventListener('focusout',   () => { paused = false; });
    _spotTimer = setInterval(() => {
      if (!document.body.contains(box)) { clearInterval(_spotTimer); return; }
      if (!paused) show(idx + 1);
    }, 5500);
  }
}
