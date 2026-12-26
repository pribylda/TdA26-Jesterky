/* ══════════════════════════════════════════
   views/home.js – hlavní stránka kampusu Think different Academy
   ══════════════════════════════════════════ */

function viewHome() {
  $('#app').innerHTML = `
    <section class="hero hero-split">
      <div class="hero-bg" aria-hidden="true"><i></i><i></i><i></i></div>
      <div class="hero-text">
        <img class="hero-logo" src="/static/assets/TdA _ Logo/SVG/Think-different-Academy_LOGO_oficialni-bile.svg"
             alt="Think different Academy">
        <h1>Think different Academy</h1>
        <p>Dopravní systém kampusu pro rychlé vyhledání cesty mezi budovami, kolejemi, laboratořemi a eventovými prostory.</p>
        <div style="margin-top:1.5rem;display:flex;flex-wrap:wrap;align-items:center;gap:.85rem;">
          <a class="btn btn-primary" href="/stops" data-link>Prohlédnout zastávky &rsaquo;</a>
          <div style="display:inline-flex;align-items:center;gap:.65rem;padding:.65rem 1.1rem;border-radius:999px;background:rgba(255,255,255,.14);border:1px solid rgba(255,255,255,.28);backdrop-filter:blur(8px);font-weight:700;letter-spacing:.01em;">
            <span id="api-health-dot" aria-hidden="true" style="width:10px;height:10px;border-radius:50%;background:#f59e0b;display:inline-block;"></span>
            <span id="api-health" aria-live="polite">Status: načítání…</span>
          </div>
        </div>
      </div>

      <aside class="spotlight" aria-label="Stav systému">
        <span class="spot-label">Přehled systému</span>
        <div class="spot-body">
          <h3>Dopravní síť kampusu</h3>
          <p>Základ aplikace, REST API a databázové připojení jsou připravené pro další moduly podle zadání.</p>
          <div class="meta-tags">
            <span class="badge">REST API v1</span>
            <span class="badge">SQLite</span>
          </div>
        </div>
      </aside>
    </section>

    <section class="section">
      <h2 class="section-title">
        <img src="/static/assets/TdA _ Icons/vector/vector-black/t-idea-black.svg" alt="">
        Připravované části systému
      </h2>
      <p class="section-subtitle">Jednotlivé moduly budeme postupně doplňovat podle dalších kroků zadání.</p>
      <div class="courses-grid">
        <article class="card" style="padding:1.5rem;">
          <h3>Vyhledání trasy</h3>
          <p style="margin-top:.5rem;color:var(--text-muted);">Rychlé spojení mezi budovami, kolejemi, laboratořemi a eventovými prostory v kampusu.</p>
        </article>
        <article class="card" style="padding:1.5rem;">
          <h3>Dopravní síť</h3>
          <p style="margin-top:.5rem;color:var(--text-muted);">Přehled zastávek, spojů a aktuálního stavu provozu přes REST API a databázi.</p>
        </article>
        <article class="card" style="padding:1.5rem;">
          <h3>Administrace akademie</h3>
          <p style="margin-top:.5rem;color:var(--text-muted);">Přehled o fungování kampusu a správa dat pro tým správy akademie.</p>
        </article>
      </div>
    </section>`;

  _loadHealthStatus();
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
