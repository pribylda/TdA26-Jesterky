/* ══════════════════════════════════════════
   views/courseDetail.js – detail kurzu
   ══════════════════════════════════════════ */

/** Seznam studijních materiálů (od nejnovějšího). */
function renderMaterials(list) {
  if (!list.length) return '<div class="card"><p>K tomuto kurzu zatím nejsou žádné materiály.</p></div>';
  return '<ul class="materials-list">' + list.map(m => {
    const desc = m.description ? `<p>${esc(m.description)}</p>` : '';
    if (m.type === 'file') return `
      <li class="material">
        <span class="material-icon">${materialIcon(m)}</span>
        <div class="material-body">
          <strong>${esc(m.name)}</strong>
          <span class="tag">${esc(fileExt(m.fileName))} · ${formatSize(m.sizeBytes || 0)}</span>
          ${desc}
        </div>
        <a class="btn-blue" href="${esc(localPath(m.fileUrl))}" download>Stáhnout</a>
      </li>`;
    return `
      <li class="material">
        <span class="material-icon">${materialIcon(m)}</span>
        <div class="material-body">
          <a class="material-link" href="${esc(safeHref(m.url))}" target="_blank" rel="noopener noreferrer"><strong>${esc(m.name)}</strong></a>
          <span class="tag">Odkaz</span>
          ${desc}
        </div>
        <a class="btn-blue" href="${esc(safeHref(m.url))}" target="_blank" rel="noopener noreferrer">Otevřít</a>
      </li>`;
  }).join('') + '</ul>';
}

async function viewCourseDetail(uuid) {
  $('#app').innerHTML = `<div class="section"><div class="empty">Načítám kurz…</div></div>`;

  try {
    const r = await api('/api/courses/' + encodeURIComponent(uuid));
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
          ${esc(c.name)} ${diffBadge(c.difficulty)}
        </h2>
        <p class="section-subtitle">${esc(c.description) || 'Bez popisu.'}</p>

        <h3 class="materials-title">
          <img src="/static/assets/TdA _ Icons/vector/vector-black/activities-black.svg" alt="">
          Novinky v kurzu
        </h3>
        <div id="feed-section"></div>

        <h3 class="materials-title">
          <img src="/static/assets/TdA _ Icons/vector/vector-black/files-black.svg" alt="">
          Studijní materiály
        </h3>
        ${renderMaterials(c.materials || [])}

        <h3 class="materials-title">
          <img src="/static/assets/TdA _ Icons/vector/vector-black/t-play-black.svg" alt="">
          Kvízy
        </h3>
        <div id="quiz-section">${renderQuizzes(c.quizzes || [])}</div>
      </div>`;
    bindQuizzes($('#quiz-section'), c.quizzes || []);
    mountFeed($('#feed-section'), c.uuid);
  } catch {
    $('#app').innerHTML = `<div class="section"><h2>Chyba při načítání kurzu.</h2></div>`;
  }
}

