/* ══════════════════════════════════════════
   views/courses.js – seznam kurzů s filtry
   ══════════════════════════════════════════ */

/* Vrátí badge se stavem kurzu (Aktivní / Uzavřený). */
function statusBadge(closedAt) {
  if (!closedAt) return '<span class="tag-active">✅ Aktivní</span>';
  return isCourseClosed(closedAt)
    ? '<span class="tag-closed">🔒 Uzavřený</span>'
    : '<span class="tag-active">✅ Aktivní</span>';
}

function viewCourses() {
  $('#app').innerHTML = `
    <div class="section">
      <h2 class="section-title">
        <img src="/static/assets/TdA _ Icons/vector/vector-black/t-think-black.svg" alt="">
        Všechny kurzy
      </h2>
      <p class="section-subtitle">Filtrujte a hledejte kurzy podle předmětu, kantora nebo obtížnosti.</p>

      <div class="filter-panel">
        <div class="filter-row">
          <input id="q" type="search" class="filter-select filter-search"
                 placeholder="🔍  Hledat podle názvu…" autocomplete="off">
          <select id="f-subject" class="filter-select">
            <option value="">Všechny předměty</option>
          </select>
          <select id="f-teacher" class="filter-select">
            <option value="">Všichni kantoři</option>
          </select>
          <select id="f-difficulty" class="filter-select">
            <option value="">Jakákoliv obtížnost</option>
            <option value="beginner">Začátečník</option>
            <option value="easy">Lehká</option>
            <option value="medium">Střední</option>
            <option value="hard">Těžká</option>
            <option value="extreme">Extrémní</option>
          </select>
          <select id="f-status" class="filter-select">
            <option value="">Jakýkoli stav</option>
            <option value="active">Aktivní</option>
            <option value="closed">Uzavřené</option>
          </select>
          <button type="button" class="filter-select fav-filter" id="f-fav" aria-pressed="false">♡ Jen oblíbené</button>
          <select id="f-sort" class="filter-select">
            <option value="">Nejnovější</option>
            <option value="oldest">Nejstarší</option>
            <option value="closedAt">Datum uzavření</option>
          </select>
        </div>
      </div>

      <div class="courses-grid" id="course-list">
        <div class="empty">Načítám…</div>
      </div>
    </div>`;

  /* Naplní dropdown unikátními hodnotami z načtených kurzů */
  const fillDropdown = (id, values) => {
    const sel = $('#' + id);
    if (!sel) return;
    const current = sel.value;
    // zachovej prázdnou první možnost
    while (sel.options.length > 1) sel.remove(1);
    [...new Set(values.filter(Boolean))].sort().forEach(v => {
      const o = document.createElement('option');
      o.value = o.textContent = v;
      sel.appendChild(o);
    });
    sel.value = current;
  };

  const load = async () => {
    const q          = $('#q')?.value          || '';
    const subject    = $('#f-subject')?.value  || '';
    const teacher    = $('#f-teacher')?.value  || '';
    const difficulty = $('#f-difficulty')?.value || '';
    const status     = $('#f-status')?.value   || '';
    const sort       = $('#f-sort')?.value     || '';

    const params = new URLSearchParams();
    if (q)          params.set('q', q);
    if (subject)    params.set('subject', subject);
    if (teacher)    params.set('teacher', teacher);
    if (difficulty) params.set('difficulty', difficulty);
    if (sort)       params.set('sort', sort);

    let cs;
    try { cs = await (await api('/api/courses?' + params.toString())).json(); }
    catch {
      const e = $('#course-list');
      if (e) e.innerHTML = '<div class="empty">Nepodařilo se načíst kurzy.</div>';
      return;
    }

    /* Po prvním načtení naplníme dropdowny unikátními hodnotami */
    if (!subject && !teacher && !difficulty && !q && !sort) {
      fillDropdown('f-subject', cs.map(c => c.subject));
      fillDropdown('f-teacher', cs.map(c => c.teacher));
    }

    /* Filtr stavu (aktivní/uzavřený) se dělá na klientovi */
    let list = cs;
    if (status === 'active') {
      list = cs.filter(c => !isCourseClosed(c.closedAt));
    } else if (status === 'closed') {
      list = cs.filter(c => isCourseClosed(c.closedAt));
    }

    /* Filtr oblíbených (uložené v tomto prohlížeči) */
    const onlyFav = $('#f-fav')?.getAttribute('aria-pressed') === 'true';
    if (onlyFav) list = list.filter(c => favHas(c.uuid));

    const el = $('#course-list');
    if (!el) return;

    if (!list.length && onlyFav) {
      el.innerHTML = `
        <div class="empty">
          <img src="/static/assets/TdA _ Icons/vector/vector-black/duck-black.svg" alt="">
          ${favList().length ? 'Žádný z oblíbených kurzů nevyhovuje zvoleným filtrům.'
                             : 'Zatím nemáte žádné oblíbené kurzy. Klikněte na ♡ u kurzu a najdete ho tady.'}
        </div>`;
      return;
    }
    if (!list.length) {
      el.innerHTML = `
        <div class="empty">
          <img src="/static/assets/TdA _ Icons/vector/vector-black/x-black.svg" alt="">
          Žádné kurzy nevyhovují zvoleným filtrům.
        </div>`;
      return;
    }

    el.innerHTML = list.map(c => `
      <div class="card" data-href="/courses/${esc(c.uuid)}">
        ${courseThumbHtml(c)}
        <div class="card-header">
          <h3>${esc(c.name)}</h3>
          ${diffBadge(c.difficulty)}
        </div>
        <p>${esc(c.description) || 'Bez popisu.'}</p>
        <div class="meta-tags">
          ${c.subject  ? `<span class="tag-subject">📚 ${esc(c.subject)}</span>` : ''}
          ${c.teacher  ? `<span class="tag-teacher">👤 ${esc(c.teacher)}</span>` : ''}
          ${courseStatusBadge(c.closedAt)}
          ${ratingBadge(c)}
        </div>
        <div class="card-footer">
          <span>🕐 ${formatDate(c.createdAt)}</span>
          <a href="/courses/${esc(c.uuid)}" data-link>Otevřít &rsaquo;</a>
        </div>
      </div>`).join('');
  };

  /* Reaguj na změnu všech filtrů */
  ['q','f-subject','f-teacher','f-difficulty','f-status','f-sort'].forEach(id => {
    const el = $('#' + id);
    if (el) el.addEventListener(id === 'q' ? 'input' : 'change', load);
  });

  /* Přepínač oblíbených + reakce na změnu srdíčka (když je filtr zapnutý, odebraný kurz zmizí) */
  const favBtn = $('#f-fav');
  favBtn.addEventListener('click', () => {
    const on = favBtn.getAttribute('aria-pressed') !== 'true';
    favBtn.setAttribute('aria-pressed', on);
    favBtn.textContent = on ? '♥ Jen oblíbené' : '♡ Jen oblíbené';
    load();
  });
  const onFavChange = () => {
    if (!document.body.contains(favBtn)) { document.removeEventListener('favchange', onFavChange); return; }
    if (favBtn.getAttribute('aria-pressed') === 'true') load();
  };
  document.addEventListener('favchange', onFavChange);

  /* Nejdřív načti kurzy a naplň dropdowny */
  load();
}

