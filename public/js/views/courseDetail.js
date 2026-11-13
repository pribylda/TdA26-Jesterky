/* ══════════════════════════════════════════
   views/courseDetail.js – detail kurzu
   ══════════════════════════════════════════ */

async function viewCourseDetail(uuid) {
  $('#app').innerHTML = `<div class="section"><div class="empty">Načítám kurz…</div></div>`;

  try {
    const r = await api('/api/courses/' + uuid);
    if (!r.ok) {
      $('#app').innerHTML = `
        <div class="section">
          <a href="/courses" data-link style="color:var(--blue);font-weight:600">&larr; Zpět na kurzy</a>
          <h2 style="margin-top:1rem">Kurz nenalezen</h2>
        </div>`;
      return;
    }

    const c = await r.json();
    $('#app').innerHTML = `
      <div class="section">
        <a href="/courses" data-link style="color:var(--blue);font-weight:600">&larr; Zpět na kurzy</a>
        <h2 class="section-title" style="margin-top:1rem">
          ${c.name} ${diffBadge(c.difficulty)}
        </h2>
        <p class="section-subtitle">${c.description || 'Bez popisu.'}</p>

        <div style="display:flex;gap:1rem;flex-wrap:wrap;margin-top:2rem">
          <div class="card" style="flex:1;min-width:220px">
            <h3>
              <img src="/static/assets/TdA _ Icons/vector/vector-black/files-black.svg"
                   style="height:18px;vertical-align:middle" alt="">
              Studijní materiály
            </h3>
            <p>Podklady pro tento kurz budou dostupné v další fázi.</p>
          </div>
          <div class="card" style="flex:1;min-width:220px">
            <h3>
              <img src="/static/assets/TdA _ Icons/vector/vector-black/t-play-black.svg"
                   style="height:18px;vertical-align:middle" alt="">
              Kvízy
            </h3>
            <p>Kvízy a testování znalostí přijdou ve fázi 3.</p>
          </div>
        </div>
      </div>`;
  } catch {
    $('#app').innerHTML = `<div class="section"><h2>Chyba při načítání kurzu.</h2></div>`;
  }
}

