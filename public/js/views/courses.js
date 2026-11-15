/* ══════════════════════════════════════════
   views/courses.js – seznam kurzů
   ══════════════════════════════════════════ */

function viewCourses() {
  $('#app').innerHTML = `
    <div class="section">
      <h2 class="section-title">
        <img src="/static/assets/TdA _ Icons/vector/vector-black/t-think-black.svg" alt="">
        Všechny kurzy
      </h2>
      <p class="section-subtitle">Prohledávejte nabídku kurzů podle názvu.</p>
      <div class="search-row">
        <input id="q" type="search" placeholder="🔍  Hledat kurz…" autocomplete="off">
      </div>
      <div class="courses-grid" id="course-list">
        <div class="empty">Načítám…</div>
      </div>
    </div>`;

  const load = async () => {
    const q  = $('#q')?.value || '';
    let cs;
    try { cs = await (await api('/api/courses?q=' + encodeURIComponent(q))).json(); }
    catch { const e = $('#course-list'); if (e) e.innerHTML = '<div class="empty">Nepodařilo se načíst kurzy.</div>'; return; }
    const el = $('#course-list');
    if (!el) return;

    if (!cs.length) {
      el.innerHTML = `
        <div class="empty">
          <img src="/static/assets/TdA _ Icons/vector/vector-black/x-black.svg" alt="">
          Žádné kurzy nenalezeny.
        </div>`;
      return;
    }

    el.innerHTML = cs.map(c => `
      <div class="card" data-href="/courses/${esc(c.uuid)}">
        <div class="card-header">
          <h3>${esc(c.name)}</h3>
          ${diffBadge(c.difficulty)}
        </div>
        <p>${esc(c.description) || 'Bez popisu.'}</p>
        <div class="card-footer">
          <span>🕐 ${formatDate(c.createdAt)}</span>
          <a href="/courses/${esc(c.uuid)}" data-link>Otevřít &rsaquo;</a>
        </div>
      </div>`).join('');
  };

  $('#q').addEventListener('input', load);
  load();
}

