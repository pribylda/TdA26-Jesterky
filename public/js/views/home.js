/* ══════════════════════════════════════════
   views/home.js – domovská stránka
   ══════════════════════════════════════════ */

function viewHome() {
  $('#app').innerHTML = `
    <!-- Hero -->
    <section class="hero">
      <img class="hero-logo"
           src="/static/assets/TdA _ Logo/SVG/Think-different-Academy_LOGO_oficialni.svg"
           onerror="this.style.display='none'"
           alt="TdA logo">
      <h1>Mysli jinak.<br>Uč se lépe.</h1>
      <p>Výukový portál Think different Academy – kurzy, kvízy a studijní materiály na jednom místě.</p>
      <div class="hero-actions">
        <a class="btn btn-primary" href="/courses" data-link>
          <img src="/static/assets/TdA _ Icons/vector/vector-black/t-think-black.svg"
               style="height:18px" alt="">
          Prozkoumat kurzy
        </a>
        <a class="btn btn-outline" href="/login" data-link>Přihlásit se jako lektor</a>
      </div>
    </section>

    <!-- Statistiky -->
    <div class="stats">
      <div class="stat"><strong id="stat-courses">…</strong><span>Kurzů</span></div>
      <div class="stat"><strong>∞</strong><span>Možností</span></div>
      <div class="stat"><strong>1</strong><span>Lektor</span></div>
    </div>

    <!-- Výběr kurzů -->
    <div class="section">
      <h2 class="section-title">
        <img src="/static/assets/TdA _ Icons/vector/vector-black/t-idea-black.svg" alt="">
        Nejnovější kurzy
      </h2>
      <p class="section-subtitle">Vyberte si kurz a začněte se učit ještě dnes.</p>
      <div class="courses-grid" id="home-courses">
        <div class="empty">
          <img src="/static/assets/TdA _ Icons/vector/vector-black/t-think-black.svg" alt="">
          Načítám kurzy…
        </div>
      </div>
    </div>`;

  _loadHomeStats();
  _loadHomeCourses();
}

async function _loadHomeStats() {
  try {
    const cs = await (await api('/api/courses')).json();
    const el = $('#stat-courses');
    if (el) el.textContent = Array.isArray(cs) ? cs.length : '?';
  } catch { /* nezdařilo se – necháme "…" */ }
}

async function _loadHomeCourses() {
  try {
    const cs   = await (await api('/api/courses')).json();
    const grid = $('#home-courses');
    if (!grid) return;

    if (!cs.length) {
      grid.innerHTML = `
        <div class="empty">
          <img src="/static/assets/TdA _ Icons/vector/vector-black/duck-black.svg" alt="">
          Zatím žádné kurzy. Lektor je brzy přidá.
        </div>`;
      return;
    }

    grid.innerHTML = cs.slice(0, 6).map(c => `
      <div class="card" onclick="go('/courses/${c.uuid}')">
        <div class="card-header">
          <h3>${c.name}</h3>
          ${diffBadge(c.difficulty)}
        </div>
        <p>${c.description || 'Bez popisu.'}</p>
        <div class="card-footer">
          <span>🕐 ${formatDate(c.createdAt)}</span>
          <a href="/courses/${c.uuid}" data-link>Detail &rsaquo;</a>
        </div>
      </div>`).join('');
  } catch {
    const grid = $('#home-courses');
    if (grid) grid.innerHTML = '<div class="empty">Nepodařilo se načíst kurzy.</div>';
  }
}

