/* ══════════════════════════════════════════
   views/courseDetail.js – detail kurzu
   ══════════════════════════════════════════ */

/** Seznam studijních materiálů (od nejnovějšího). */
function renderMaterials(list, isClosed = false) {
  if (!list.length) return '<div class="card"><p>K tomuto kurzu zatím nejsou žádné materiály.</p></div>';
  return '<ul class="materials-list">' + list.map(m => {
    const desc = m.description ? `<p translate="no">${esc(m.description)}</p>` : '';
    if (m.type === 'file') {
      const downloadBtn = isClosed
        ? `<span class="tag-closed" style="align-self:center;padding:.35rem .75rem" title="Kurz je již uzavřen, soubory nelze stahovat">🔒 Stahování uzavřeno</span>`
        : `<a class="btn-blue" href="${esc(localPath(m.fileUrl))}" download>Stáhnout</a>`;
      return `
        <li class="material">
          <span class="material-icon">${materialIcon(m)}</span>
          <div class="material-body">
            <strong translate="no">${esc(m.name)}</strong>
            <span class="tag">${esc(fileExt(m.fileName))} · ${formatSize(m.sizeBytes || 0)}</span>
            ${desc}
          </div>
          ${downloadBtn}
        </li>`;
    }
    return `
      <li class="material">
        <span class="material-icon">${materialIcon(m)}</span>
        <div class="material-body">
          <a class="material-link" href="${esc(safeHref(m.url))}" target="_blank" rel="noopener noreferrer"><strong translate="no">${esc(m.name)}</strong></a>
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
    const encodedId = encodeURIComponent(uuid);
    const [r, lr] = await Promise.all([
      api('/api/courses/' + encodedId),
      api('/api/courses/' + encodedId + '/lecturer').catch(() => null),
    ]);
    if (!r.ok) {
      $('#app').innerHTML = `
        <div class="section">
          <a href="/courses" data-link style="color:var(--blue-text);font-weight:600">&larr; Zpět na kurzy</a>
          <h2 style="margin-top:1rem">Kurz nenalezen</h2>
        </div>`;
      return;
    }

    const [c, lecturer] = await Promise.all([
      r.json(),
      lr && lr.ok ? lr.json().catch(() => null) : null,
    ]);

    /* Pomocná funkce pro řádek metadat */
    const metaItem = (label, value) => value ? `
      <div class="course-meta-item">
        <span class="meta-label">${label}</span>
        <span class="meta-value" translate="no">${esc(value)}</span>
      </div>` : '';

    const isClosed = isCourseClosed(c.closedAt);
    const teacherName = (lecturer && lecturer.displayName) || c.teacher;

    const metaRows = [
      c.subject ? `<div class="course-meta-item"><span class="meta-label">Předmět</span><span class="meta-value">${esc(c.subject)}</span></div>` : '',
      metaItem('Lektor', teacherName),
      c.difficulty ? `<div class="course-meta-item"><span class="meta-label">Obtížnost</span><span class="meta-value">${diffBadge(c.difficulty)}</span></div>` : '',
      c.language ? `<div class="course-meta-item"><span class="meta-label">Jazyk</span><span class="meta-value">${courseLangBadge(c.language)}</span></div>` : '',
      metaItem(isClosed ? 'Uzavřen dne' : 'Datum uzavření', formatDate(c.closedAt)),
      `<div class="course-meta-item"><span class="meta-label">Stav</span><span class="meta-value">${courseStatusBadge(c.closedAt)}</span></div>`,
    ].join('');

    const bannerHtml = c.imageUrl
      ? `<div class="course-detail-banner ${isClosed ? 'is-closed' : ''}">
           <img src="${esc(c.imageUrl)}" alt="${esc(c.name)}"
                onerror="this.style.display='none'; this.parentElement.classList.add('card-thumb-default');">
           ${isClosed ? '<span class="thumb-closed-badge">🔒 Kurz je již uzavřen</span>' : ''}
         </div>`
      : `<div class="course-detail-banner card-thumb-default ${isClosed ? 'is-closed' : ''}">
           <img class="card-thumb-icon"
                src="/static/assets/TdA _ Logo/SVG/Think-different-Academy_LOGO_oficialni-bile.svg"
                alt="Think different Academy">
           ${isClosed ? '<span class="thumb-closed-badge">🔒 Kurz je již uzavřen</span>' : ''}
         </div>`;

    $('#app').innerHTML = `
      <div class="section">
        <a href="/courses" data-link style="color:var(--blue-text);font-weight:600">&larr; Zpět na kurzy</a>
        ${bannerHtml}
        <h2 class="section-title" style="margin-top:1rem" translate="no">
          ${esc(c.name)}
        </h2>
        <div class="detail-actions">
          ${favButtonHtml(c.uuid, true)}
          <a class="rating-link" href="#reviews-section" id="rating-link">${c.reviewsCount
        ? `${starsHtml(c.ratingAverage)} <strong>${I18N.decimal(c.ratingAverage)}</strong> · ${c.reviewsCount} ${plural(c.reviewsCount, 'recenze', 'recenze', 'recenzí')}`
        : 'Zatím bez recenzí – buďte první'}</a>
        </div>
        <p class="section-subtitle"${c.description ? ' translate="no"' : ''}>${esc(c.description) || 'Bez popisu.'}</p>
        ${metaRows ? `<div class="course-meta-grid">${metaRows}</div>` : ''}

        <div id="lecturer-section"></div>

        <h3 class="materials-title">
          <img src="/static/assets/TdA _ Icons/vector/vector-black/activities-black.svg" alt="">
          Novinky v kurzu
        </h3>
        <div id="feed-section"></div>

        <h3 class="materials-title">
          <img src="/static/assets/TdA _ Icons/vector/vector-black/files-black.svg" alt="">
          Studijní materiály
        </h3>
        ${renderMaterials(c.materials || [], isClosed)}

        <h3 class="materials-title">
          <img src="/static/assets/TdA _ Icons/vector/vector-black/t-play-black.svg" alt="">
          Kvízy
        </h3>
        <div id="quiz-section">${renderQuizzes(c.quizzes || [], isClosed)}</div>

        <h3 class="materials-title" id="reviews-section">
          <span class="reviews-title-icon" aria-hidden="true">★</span>
          Recenze kurzu
        </h3>
        <div id="review-section"></div>
      </div>`;
    if (!isClosed) bindQuizzes($('#quiz-section'), c.quizzes || []);
    mountLecturer($('#lecturer-section'), c.uuid, lecturer);
    mountFeed($('#feed-section'), c.uuid);
    mountReviews($('#review-section'), c);
    $('#rating-link').addEventListener('click', e => {
      e.preventDefault();
      $('#reviews-section').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    });
  } catch {
    $('#app').innerHTML = `<div class="section"><h2>Chyba při načítání kurzu.</h2></div>`;
  }
}

