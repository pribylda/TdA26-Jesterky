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
    const materialsList = c.materials || [];
    const quizzesList = c.quizzes || [];

    const metaRows = [
      metaItem('Lektor', teacherName),
      c.subject ? `<div class="course-meta-item"><span class="meta-label">Předmět</span><span class="meta-value">${esc(c.subject)}</span></div>` : '',
      c.difficulty ? `<div class="course-meta-item"><span class="meta-label">Obtížnost</span><span class="meta-value">${diffBadge(c.difficulty)}</span></div>` : '',
      c.language ? `<div class="course-meta-item"><span class="meta-label">Jazyk</span><span class="meta-value">${courseLangBadge(c.language)}</span></div>` : '',
      metaItem(isClosed ? 'Uzavřen dne' : 'Datum uzavření', formatDate(c.closedAt)),
      `<div class="course-meta-item"><span class="meta-label">Stav</span><span class="meta-value">${courseStatusBadge(c.closedAt)}</span></div>`,
    ].join('');

    const bannerHtml = c.imageUrl
      ? `<div class="course-detail-banner cd-cover ${isClosed ? 'is-closed' : ''}">
           <img src="${esc(c.imageUrl)}" alt="${esc(c.name)}"
                onerror="this.style.display='none'; this.parentElement.classList.add('card-thumb-default');">
           ${isClosed ? '<span class="thumb-closed-badge">🔒 Kurz je již uzavřen</span>' : ''}
         </div>`
      : `<div class="course-detail-banner cd-cover card-thumb-default ${isClosed ? 'is-closed' : ''}">
           <img class="card-thumb-icon"
                src="/static/assets/TdA _ Logo/SVG/Think-different-Academy_LOGO_oficialni-bile.svg"
                alt="Think different Academy">
           ${isClosed ? '<span class="thumb-closed-badge">🔒 Kurz je již uzavřen</span>' : ''}
         </div>`;

    $('#app').innerHTML = `
      <section class="hero course-hero${isClosed ? ' is-closed-hero' : ''}">
        <div class="hero-bg" aria-hidden="true"><i></i><i></i><i></i></div>
        <div class="cd-hero-inner">
          <a class="cd-back" href="/courses" data-link>&larr; Zpět na kurzy</a>
          <div class="cd-hero-grid">
            <div class="cd-hero-main">
              <div class="cd-badges">
                ${c.subject ? `<span class="cd-subject">${esc(c.subject)}</span>` : ''}
                ${c.difficulty ? diffBadge(c.difficulty) : ''}
                ${c.language ? courseLangBadge(c.language) : ''}
              </div>
              <h1 class="cd-title" translate="no">${esc(c.name)}</h1>
              <p class="cd-desc"${c.description ? ' translate="no"' : ''}>${esc(c.description) || 'Bez popisu.'}</p>
              <div class="detail-actions cd-hero-actions">
                ${favButtonHtml(c.uuid, true)}
                <a class="rating-link cd-rating-pill" href="#reviews-section" id="rating-link">${c.reviewsCount
                  ? `${starsHtml(c.ratingAverage)} <strong>${I18N.decimal(c.ratingAverage)}</strong> · ${c.reviewsCount} ${plural(c.reviewsCount, 'recenze', 'recenze', 'recenzí')}`
                  : 'Zatím bez recenzí – buďte první'}</a>
              </div>
            </div>
            <div class="cd-hero-media">
              ${bannerHtml}
            </div>
          </div>
        </div>
      </section>

      <div class="cd-facts-wrap">
        ${metaRows ? `<div class="course-meta-grid cd-facts-bar">${metaRows}</div>` : ''}
      </div>

      <div class="section cd-wrap">
        <div class="cd-jump" role="navigation" aria-label="Obsah kurzu">
          <button type="button" class="chip cd-jump-btn" data-jump="#materials-section">
            <img src="/static/assets/TdA _ Icons/vector/vector-black/files-black.svg" alt="">
            <span>Studijní materiály</span>
            <span class="cd-jump-count" translate="no">${materialsList.length}</span>
          </button>
          <button type="button" class="chip cd-jump-btn" data-jump="#quizzes-section">
            <img src="/static/assets/TdA _ Icons/vector/vector-black/t-play-black.svg" alt="">
            <span>Kvízy</span>
            <span class="cd-jump-count" translate="no">${quizzesList.length}</span>
          </button>
          <button type="button" class="chip cd-jump-btn" data-jump="#feed-wrap">
            <img src="/static/assets/TdA _ Icons/vector/vector-black/activities-black.svg" alt="">
            <span>Novinky v kurzu</span>
          </button>
          <button type="button" class="chip cd-jump-btn" data-jump="#reviews-section">
            <span class="cd-jump-star" aria-hidden="true">★</span>
            <span>Recenze kurzu</span>
          </button>
        </div>

        <div class="cd-layout">
          <div class="cd-main">
            <section class="cd-panel" id="materials-section" aria-labelledby="materials-heading">
              <div class="cd-panel-head">
                <h2 class="materials-title cd-sec-title" id="materials-heading">
                  <span class="cd-sec-icon"><img src="/static/assets/TdA _ Icons/vector/vector-black/files-black.svg" alt=""></span>
                  <span>Studijní materiály</span>
                </h2>
                <span class="cd-sec-count" translate="no">${materialsList.length}</span>
              </div>
              ${renderMaterials(materialsList, isClosed)}
            </section>

            <section class="cd-panel" id="quizzes-section" aria-labelledby="quizzes-heading">
              <div class="cd-panel-head">
                <h2 class="materials-title cd-sec-title" id="quizzes-heading">
                  <span class="cd-sec-icon"><img src="/static/assets/TdA _ Icons/vector/vector-black/t-play-black.svg" alt=""></span>
                  <span>Kvízy</span>
                </h2>
                <span class="cd-sec-count" translate="no">${quizzesList.length}</span>
              </div>
              <div id="quiz-section">${renderQuizzes(quizzesList, isClosed)}</div>
            </section>

            <section class="cd-panel" id="reviews-panel" aria-labelledby="reviews-section">
              <div class="cd-panel-head">
                <h2 class="materials-title cd-sec-title" id="reviews-section">
                  <span class="cd-sec-icon cd-sec-star" aria-hidden="true">★</span>
                  <span>Recenze kurzu</span>
                </h2>
              </div>
              <div id="review-section"></div>
            </section>
          </div>

          <aside class="cd-side">
            <div id="lecturer-section"></div>

            <section class="cd-panel cd-side-panel" id="feed-wrap" aria-labelledby="feed-heading">
              <div class="cd-panel-head">
                <h2 class="materials-title cd-sec-title" id="feed-heading">
                  <span class="cd-sec-icon"><img src="/static/assets/TdA _ Icons/vector/vector-black/activities-black.svg" alt=""></span>
                  <span>Novinky v kurzu</span>
                </h2>
              </div>
              <div id="feed-section"></div>
            </section>
          </aside>
        </div>
      </div>`;
    if (!isClosed) bindQuizzes($('#quiz-section'), quizzesList);
    mountLecturer($('#lecturer-section'), c.uuid, lecturer);
    mountFeed($('#feed-section'), c.uuid);
    mountReviews($('#review-section'), c);
    const scrollMotion = matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
    $('#rating-link').addEventListener('click', e => {
      e.preventDefault();
      $('#reviews-section').scrollIntoView({ behavior: scrollMotion });
    });
    document.querySelectorAll('.cd-jump-btn[data-jump]').forEach(btn => {
      btn.addEventListener('click', () => {
        const target = $(btn.dataset.jump);
        if (target) target.scrollIntoView({ behavior: scrollMotion });
      });
    });
  } catch {
    $('#app').innerHTML = `<div class="section"><h2>Chyba při načítání kurzu.</h2></div>`;
  }
}

