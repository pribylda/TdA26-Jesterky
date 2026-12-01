/* ══════════════════════════════════════════
   views/reviews.js – recenze kurzu
   Kdokoli může kurz ohodnotit (1–5 hvězd) a volitelně napsat text.
   Recenze jsou anonymní, mazat je smí přihlášený autor kurzu.
   ══════════════════════════════════════════ */

const REVIEW_AUTHOR_MAX = 40;
const REVIEW_TEXT_MAX   = 1000;
const REVIEW_DONE_KEY   = 'tda_reviewed';   // kurzy, které už tento prohlížeč hodnotil

const RATING_WORDS = ['', 'Špatné', 'Slabé', 'Ujde to', 'Dobré', 'Výborné'];

function reviewedHas(uuid) {
  try { return (JSON.parse(localStorage.getItem(REVIEW_DONE_KEY) || '[]')).includes(uuid); } catch { return false; }
}
function reviewedAdd(uuid) {
  try {
    const l = JSON.parse(localStorage.getItem(REVIEW_DONE_KEY) || '[]');
    if (!l.includes(uuid)) l.push(uuid);
    localStorage.setItem(REVIEW_DONE_KEY, JSON.stringify(l));
  } catch { /* úložiště nedostupné – recenzi jde odeslat znovu, server to snese */ }
}

function reviewItemHtml(r, canDelete) {
  return `
    <li class="review" data-review="${esc(r.uuid)}">
      <div class="review-head">
        <strong class="review-author"${r.author === 'Anonym' ? '' : ' translate="no"'}>${esc(r.author)}</strong>
        ${starsHtml(r.rating)}
        <span class="review-date">${esc(formatDate(r.createdAt))}</span>
        ${canDelete ? '<button type="button" class="btn-danger review-del" data-del>Smazat</button>' : ''}
      </div>
      ${r.text ? `<p class="review-text" translate="no">${esc(r.text)}</p>` : ''}
    </li>`;
}

function reviewSummaryHtml(d) {
  if (!d.count) return '<p class="review-empty">Tento kurz zatím nikdo neohodnotil. Buďte první!</p>';
  const bars = [5, 4, 3, 2, 1].map(n => {
    const pct = Math.round(d.distribution[n] / d.count * 100);
    return `<div class="rev-bar"><span>${n} ★</span>
      <div class="rev-bar-track" aria-hidden="true"><div class="rev-bar-fill" style="width:${pct}%"></div></div>
      <span class="rev-bar-n">${d.distribution[n]}</span></div>`;
  }).join('');
  return `
    <div class="review-summary">
      <div class="review-avg">
        <div class="review-avg-num">${I18N.decimal(d.average)}</div>
        ${starsHtml(d.average)}
        <div class="review-avg-count">${d.count} ${plural(d.count, 'recenze', 'recenze', 'recenzí')}</div>
      </div>
      <div class="review-bars">${bars}</div>
    </div>`;
}

function reviewFormHtml(uuid) {
  if (reviewedHas(uuid))
    return '<p class="review-thanks" role="status">✅ Děkujeme, tento kurz jste z tohoto prohlížeče už ohodnotili.</p>';
  return `
    <form class="review-form" novalidate>
      <h4>Napište recenzi</h4>
      <fieldset class="rating-input">
        <legend>Vaše hodnocení</legend>
        <div class="rating-stars">
          ${[5, 4, 3, 2, 1].map(n => `
            <input type="radio" name="rating" id="rate-${n}" value="${n}">
            <label for="rate-${n}" title="${n} z 5 – ${RATING_WORDS[n]}"><span class="sr-only">${n} z 5 – ${RATING_WORDS[n]}</span>★</label>`).join('')}
        </div>
        <span class="rating-word" data-word aria-live="polite"></span>
      </fieldset>
      <label class="review-field">Jméno <span class="form-hint">(nepovinné, jinak „Anonym“)</span>
        <input class="form-input" name="author" maxlength="${REVIEW_AUTHOR_MAX}" autocomplete="nickname">
      </label>
      <label class="review-field">Vaše zkušenost <span class="form-hint">(nepovinné)</span>
        <textarea class="form-input" name="text" rows="4" maxlength="${REVIEW_TEXT_MAX}"
                  placeholder="Co se vám v kurzu líbilo a co by šlo zlepšit?"></textarea>
        <span class="form-hint" data-count>0 / ${REVIEW_TEXT_MAX}</span>
      </label>
      <p class="quiz-err" data-err role="alert"></p>
      <button class="btn-blue" type="submit">Odeslat recenzi</button>
    </form>`;
}

async function mountReviews(el, course) {
  if (!el) return;
  el.innerHTML = '<div class="empty">Načítám recenze…</div>';

  async function load() {
    let d, me = {};
    try {
      const [r, m] = await Promise.all([api(`/api/courses/${encodeURIComponent(course.uuid)}/reviews`), api('/api/me')]);
      if (!r.ok) throw 0;
      d = await r.json(); me = await m.json().catch(() => ({}));
    } catch { el.innerHTML = '<div class="empty">Recenze se nepodařilo načíst.</div>'; return; }

    // Mazat nabídneme jen autorovi kurzu (server to stejně hlídá)
    const canDelete = !!(me.loggedIn && me.username && me.username === course.teacher);
    el.innerHTML = `
      ${reviewSummaryHtml(d)}
      ${reviewFormHtml(course.uuid)}
      ${d.count ? `<ul class="review-list">${d.reviews.map(r => reviewItemHtml(r, canDelete)).join('')}</ul>` : ''}`;
    bind(canDelete);
  }

  function bind(canDelete) {
    const form = el.querySelector('.review-form');
    if (form) {
      const err = form.querySelector('[data-err]');
      form.querySelectorAll('input[name=rating]').forEach(i => i.addEventListener('change', () => {
        form.querySelector('[data-word]').textContent = RATING_WORDS[i.value];
      }));
      const ta = form.querySelector('textarea');
      ta.addEventListener('input', () => { form.querySelector('[data-count]').textContent = `${ta.value.length} / ${REVIEW_TEXT_MAX}`; });

      form.addEventListener('submit', async e => {
        e.preventDefault();
        err.textContent = '';
        const rating = Number((form.querySelector('input[name=rating]:checked') || {}).value);
        if (!rating) { err.textContent = 'Vyberte prosím počet hvězdiček.'; return; }
        const btn = form.querySelector('button[type=submit]');
        btn.disabled = true;
        try {
          const r = await api(`/api/courses/${encodeURIComponent(course.uuid)}/reviews`, {
            method: 'POST',
            body: { rating, author: form.author.value, text: form.text.value },
          });
          if (!r.ok) { err.textContent = await apiError(r, 'Recenzi se nepodařilo odeslat.'); btn.disabled = false; return; }
          reviewedAdd(course.uuid);
          await load();
          refreshRatingLink();
        } catch { err.textContent = 'Recenzi se nepodařilo odeslat. Zkontrolujte připojení.'; btn.disabled = false; }
      });
    }

    if (canDelete) el.querySelectorAll('[data-del]').forEach(b => b.addEventListener('click', async () => {
      if (!confirm('Opravdu smazat tuto recenzi?')) return;
      const id = b.closest('[data-review]').dataset.review;
      const r = await api(`/api/courses/${encodeURIComponent(course.uuid)}/reviews/${id}`, { method: 'DELETE' });
      if (!r.ok) { alert(await apiError(r, 'Recenzi se nepodařilo smazat.')); return; }
      await load();
      refreshRatingLink();
    }));
  }

  // Aktualizuje souhrn pod názvem kurzu po přidání/smazání recenze
  async function refreshRatingLink() {
    const a = $('#rating-link');
    if (!a) return;
    try {
      const d = await (await api(`/api/courses/${encodeURIComponent(course.uuid)}/reviews`)).json();
      a.innerHTML = d.count
        ? `${starsHtml(d.average)} <strong>${I18N.decimal(d.average)}</strong> · ${d.count} ${plural(d.count, 'recenze', 'recenze', 'recenzí')}`
        : 'Zatím bez recenzí – buďte první';
    } catch { /* necháme původní text */ }
  }

  load();
}
