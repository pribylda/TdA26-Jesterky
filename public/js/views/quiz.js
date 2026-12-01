/* ══════════════════════════════════════════
   views/quiz.js – kvízy na stránce kurzu (studenti)
   Kvíz se spouští tlačítkem přímo na stránce kurzu,
   po odeslání se zobrazí skóre a správné odpovědi.
   ══════════════════════════════════════════ */

const QUIZ_AUTHOR_MAX = 40;

/** Seznam kvízů (API je vrací od nejnovějšího). */
function renderQuizzes(list, isClosed = false) {
  if (!list.length) return '<div class="quiz-empty">K tomuto kurzu zatím nejsou žádné kvízy.</div>';
  return '<ul class="quiz-list">' + list.map(q => {
    const n = q.questions.length;
    const actionBtn = isClosed
      ? '<span class="tag-closed" style="align-self:center;padding:.35rem .75rem">🔒 Kvíz uzavřen</span>'
      : `<button class="btn-blue" data-start ${n ? '' : 'disabled title="Kvíz zatím nemá žádné otázky"'}>Spustit kvíz</button>`;
    return `
      <li class="quiz" data-quiz="${esc(q.uuid)}">
        <div class="quiz-head">
          <div class="quiz-info">
            <strong translate="no">${esc(q.title)}</strong>
            <span class="tag">${n} ${plural(n, 'otázka', 'otázky', 'otázek')}</span>
            <span class="tag" data-attempts>Vyplněno ${q.attemptsCount}×</span>
          </div>
          ${actionBtn}
        </div>
        <div class="quiz-body"></div>
      </li>`;
  }).join('') + '</ul>';
}

/** Formulář s otázkami (radio = jedna správná, checkbox = více správných) a volitelným jménem. */
function quizFormHtml(quiz) {
  return `
    <form class="quiz-form" novalidate>
      <label class="review-field" style="margin-bottom:1.2rem">
        <span>Jméno <span class="form-hint">(nepovinné)</span></span>
        <input class="form-input" name="author" maxlength="${QUIZ_AUTHOR_MAX}"
               placeholder="Pokud nevyplníte, kvíz se uloží anonymně" autocomplete="name">
      </label>
      ${quiz.questions.map((q, i) => {
        const multi = q.type === 'multipleChoice';
        return `
          <fieldset class="quiz-question" data-q="${esc(q.uuid)}">
            <legend translate="no">${i + 1}. ${esc(q.question)}</legend>
            <p class="form-hint">${multi ? 'Vyberte všechny správné odpovědi.' : 'Vyberte jednu správnou odpověď.'}</p>
            ${q.options.map((o, j) => `
              <label class="quiz-option">
                <input type="${multi ? 'checkbox' : 'radio'}" name="${esc(quiz.uuid)}-${i}" value="${j}">
                <span translate="no">${esc(o)}</span>
              </label>`).join('')}
          </fieldset>`;
      }).join('')}
      <p class="quiz-err" data-err role="alert"></p>
      <div class="quiz-actions">
        <button class="btn-blue" type="submit">Odeslat kvíz</button>
        <button class="btn-blue btn-grey" type="button" data-close>Zavřít</button>
      </div>
    </form>`;
}

/** Výsledek: skóre + u každé otázky vaše odpověď a správné odpovědi (nejen barvou, i textem). */
function quizResultHtml(quiz, res) {
  const pct = res.maxScore ? Math.round(res.score / res.maxScore * 100) : 0;
  const byId = new Map(res.results.map(r => [r.questionUuid, r]));
  const savedNote = res.author
    ? `<p class="form-hint">Váš výsledek byl uložen pod jménem: <strong translate="no">${esc(res.author)}</strong></p>`
    : `<p class="form-hint">Váš výsledek byl uložen anonymně.</p>`;
  return `
    <div class="quiz-result" role="status">
      <div class="quiz-score"><strong>${res.score} / ${res.maxScore}</strong><span>${pct} %</span></div>
      ${savedNote}
      ${quiz.questions.map((q, i) => {
        const r = byId.get(q.uuid);
        if (!r) return '';
        return `
          <div class="quiz-question">
            <p class="quiz-qtext">
              <span class="quiz-verdict ${r.isCorrect ? 'ok' : 'bad'}">${r.isCorrect ? '✔ Správně' : '✘ Špatně'}</span>
              <span translate="no">${i + 1}. ${esc(q.question)}</span>
            </p>
            ${q.options.map((o, j) => {
              const picked = r.selectedIndices.includes(j), correct = r.correctIndices.includes(j);
              const cls = correct ? 'is-correct' : picked ? 'is-wrong' : '';
              const tag = picked ? (correct ? 'Vaše odpověď ✔' : 'Vaše odpověď ✘') : (correct ? 'Správná odpověď' : '');
              return `<div class="quiz-option ${cls}"><span translate="no">${esc(o)}</span>${tag ? `<span class="tag">${tag}</span>` : ''}</div>`;
            }).join('')}
          </div>`;
      }).join('')}
      <div class="quiz-actions">
        <button class="btn-blue" data-retry>Zkusit znovu</button>
        <button class="btn-blue btn-grey" data-close>Zavřít</button>
      </div>
    </div>`;
}

/** Ovládání kvízů uvnitř prvku root (listener se váže na prvek, který se při každém vykreslení nahrazuje). */
function bindQuizzes(root, quizzes) {
  const byId = new Map(quizzes.map(q => [q.uuid, q]));

  const open = li => {
    const quiz = byId.get(li.dataset.quiz);
    li.querySelector('.quiz-body').innerHTML = quizFormHtml(quiz);
    li.querySelector('[data-start]').hidden = true;
    li.querySelector('.quiz-body').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  };
  const close = li => {
    li.querySelector('.quiz-body').innerHTML = '';
    li.querySelector('[data-start]').hidden = false;
  };

  root.addEventListener('click', e => {
    const li = e.target.closest('.quiz');
    if (!li) return;
    if (e.target.closest('[data-start]') || e.target.closest('[data-retry]')) open(li);
    else if (e.target.closest('[data-close]')) close(li);
  });

  root.addEventListener('submit', async e => {
    e.preventDefault();
    const li = e.target.closest('.quiz');
    const quiz = byId.get(li.dataset.quiz);
    const err = msg => { li.querySelector('[data-err]').textContent = msg; };
    err('');

    // Sesbíráme výběr u každé otázky; chybí-li odpověď, kvíz se neodešle
    const answers = [];
    for (const fs of li.querySelectorAll('fieldset[data-q]')) {
      const selectedIndices = [...fs.querySelectorAll('input:checked')].map(i => Number(i.value));
      if (!selectedIndices.length) { err('Odpovězte prosím na všechny otázky.'); fs.scrollIntoView({ behavior: 'smooth', block: 'center' }); return; }
      answers.push({ questionUuid: fs.dataset.q, selectedIndices });
    }

    const author = (li.querySelector('input[name="author"]')?.value || '').trim();
    const btn = li.querySelector('button[type="submit"]');
    btn.disabled = true; btn.textContent = 'Odesílám…';
    try {
      const r = await api(`/api/quizzes/${encodeURIComponent(quiz.uuid)}/submit`, { method: 'POST', body: { author, answers } });
      if (!r.ok) { err(await apiError(r, 'Odeslání se nezdařilo.')); return; }
      const res = await r.json();
      li.querySelector('[data-attempts]').textContent = `Vyplněno ${res.attemptsCount}×`;
      li.querySelector('.quiz-body').innerHTML = quizResultHtml(quiz, res);
      li.querySelector('.quiz-body').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    } catch {
      err('Server není dostupný, zkuste to znovu.');
    } finally {
      if (btn.isConnected) { btn.disabled = false; btn.textContent = 'Odeslat kvíz'; }
    }
  });
}
