/* ══════════════════════════════════════════
   views/dashboardQuizzes.js – správa kvízů kurzu (lektor)
   Přidání, úprava (včetně jednotlivých otázek), mazání
   a zobrazení anonymních výsledků.
   ══════════════════════════════════════════ */

const QUIZ_LIMITS = { optionsMin: 2, optionsMax: 10 };

const newOption = (text = '', correct = false) => ({ text, correct });
const newQuestion = () => ({ uuid: null, type: 'singleChoice', question: '', options: [newOption(), newOption()] });

/** Rozpracovaný kvíz ve formuláři (editor pracuje s touto kopií, na server jde až po uložení). */
function draftFrom(quiz) {
  if (!quiz) return { uuid: null, title: '', questions: [newQuestion()] };
  return {
    uuid: quiz.uuid, title: quiz.title,
    questions: quiz.questions.map(q => {
      const correct = q.type === 'singleChoice' ? [q.correctIndex] : (q.correctIndices || []);
      return {
        uuid: q.uuid, type: q.type, question: q.question,
        options: q.options.map((t, j) => newOption(t, correct.includes(j)))
      };
    }),
  };
}

/** Tělo požadavku pro API; otázky s uuid se upraví, bez uuid se přidají, chybějící se smažou. */
function draftToBody(d) {
  return {
    title: d.title.trim(),
    questions: d.questions.map(q => {
      const idx = q.options.map((o, j) => o.correct ? j : -1).filter(j => j >= 0);
      const out = { type: q.type, question: q.question.trim(), options: q.options.map(o => o.text.trim()) };
      if (q.uuid) out.uuid = q.uuid;
      if (q.type === 'singleChoice') out.correctIndex = idx[0]; else out.correctIndices = idx;
      return out;
    }),
  };
}

/** Vrací text chyby, nebo '' když je kvíz v pořádku. */
function validateDraft(d) {
  if (!d.title.trim()) return 'Název kvízu je povinný.';
  if (!d.questions.length) return 'Přidejte alespoň jednu otázku.';
  for (let i = 0; i < d.questions.length; i++) {
    const q = d.questions[i], at = `Otázka ${i + 1}: `;
    if (!q.question.trim()) return at + 'vyplňte text otázky.';
    if (q.options.some(o => !o.text.trim())) return at + 'vyplňte všechny možnosti (nebo prázdné odeberte).';
    if (!q.options.some(o => o.correct)) return at + 'označte správnou odpověď.';
  }
  return '';
}

function questionEditHtml(q, i) {
  const multi = q.type === 'multipleChoice';
  return `
    <fieldset class="quiz-q-edit">
      <div class="quiz-q-head">
        <strong>Otázka ${i + 1}</strong>
        <select class="form-input" data-qtype="${i}" aria-label="Typ otázky">
          <option value="singleChoice" ${multi ? '' : 'selected'}>Jedna správná odpověď</option>
          <option value="multipleChoice" ${multi ? 'selected' : ''}>Více správných odpovědí</option>
        </select>
        <button type="button" class="btn-danger" data-del-q="${i}">Odebrat otázku</button>
      </div>
      <textarea class="form-input" data-qtext="${i}" rows="2" maxlength="500"
                placeholder="Text otázky" style="resize:vertical">${esc(q.question)}</textarea>
      <p class="form-hint">${multi ? 'Zaškrtněte všechny správné možnosti.' : 'Označte jednu správnou možnost.'}</p>
      ${q.options.map((o, j) => `
        <div class="quiz-opt-edit">
          <input type="${multi ? 'checkbox' : 'radio'}" name="correct-${i}" data-correct="${i}:${j}"
                 ${o.correct ? 'checked' : ''} aria-label="Správná odpověď">
          <input class="form-input" data-opt="${i}:${j}" maxlength="200" placeholder="Možnost ${j + 1}" value="${esc(o.text)}">
          <button type="button" class="btn-danger" data-del-opt="${i}:${j}" aria-label="Odebrat možnost"
                  ${q.options.length <= QUIZ_LIMITS.optionsMin ? 'disabled' : ''}>✕</button>
        </div>`).join('')}
      <div>
        <button type="button" class="btn-blue btn-ghost" data-add-opt="${i}"
                ${q.options.length >= QUIZ_LIMITS.optionsMax ? 'disabled' : ''}>+ Přidat možnost</button>
      </div>
    </fieldset>`;
}

function editorHtml(d) {
  return `
    <form class="card quiz-editor" novalidate>
      <h3 style="font-size:1rem">${d.uuid ? 'Upravit kvíz' : 'Nový kvíz'}</h3>
      <input class="form-input" data-title placeholder="Název kvízu" maxlength="120" value="${esc(d.title)}">
      ${d.questions.map(questionEditHtml).join('')}
      <div><button type="button" class="btn-blue btn-ghost" data-add-q>+ Přidat otázku</button></div>
      <p class="quiz-err" data-err role="alert"></p>
      <div class="quiz-actions">
        <button class="btn-blue" type="submit">${d.uuid ? 'Uložit změny' : 'Uložit kvíz'}</button>
        <button class="btn-blue btn-grey" type="button" data-cancel>Zrušit</button>
      </div>
    </form>`;
}

function resultsHtml(r) {
  if (!r.attemptsCount) return '<p class="form-hint">Kvíz zatím nikdo nevyplnil.</p>';
  return `
    <p><strong>Vyplněno ${r.attemptsCount}×</strong>${r.averagePercent == null ? '' : ` · průměrná úspěšnost ${r.averagePercent} %`}</p>
    <p class="form-hint">Jméno se zobrazuje jen tehdy, pokud jej uživatel při odevzdání vyplnil.</p>

    <h4 class="quiz-subtitle">Úspěšnost otázek</h4>
    <div class="quiz-scroll"><table class="quiz-table">
      <thead><tr><th>Otázka</th><th>Správně</th></tr></thead>
      <tbody>${r.questions.map((q, i) => `
        <tr><td translate="no">${i + 1}. ${esc(q.question)}</td>
            <td>${q.correctCount} / ${q.attemptsCount}${q.attemptsCount ? ` (${Math.round(q.correctCount / q.attemptsCount * 100)} %)` : ''}</td></tr>`).join('')}
      </tbody>
    </table></div>

    <h4 class="quiz-subtitle">Jednotlivá odevzdání (od nejnovějšího)</h4>
    <div class="quiz-scroll"><table class="quiz-table">
      <thead><tr><th>Jméno</th><th>Odevzdáno</th><th>Skóre</th></tr></thead>
      <tbody>${r.submissions.map(s => `
        <tr><td>${s.author ? `<strong translate="no">${esc(s.author)}</strong>` : '<span class="form-hint">—</span>'}</td>
            <td>${esc(formatDateTime(s.submittedAt))}</td>
            <td>${s.score} / ${s.maxScore}${s.maxScore ? ` (${Math.round(s.score / s.maxScore * 100)} %)` : ''}</td></tr>`).join('')}
      </tbody>
    </table></div>`;
}

/** Vykreslí správu kvízů kurzu courseId do prvku el. */
function mountQuizAdmin(el, courseId, isAuthor = true) {
  const base = `/api/courses/${encodeURIComponent(courseId)}/quizzes`;
  const q = s => el.querySelector(s);

  el.innerHTML = `
    <div class="quiz-admin-head">
      <h3 class="materials-title" style="margin:0">
        <img src="/static/assets/TdA _ Icons/vector/vector-black/t-play-black.svg" alt="">
        Kvízy
      </h3>
      ${isAuthor ? '<button class="btn-blue" data-new>+ Nový kvíz</button>' : ''}
    </div>
    <p class="section-subtitle" style="margin:.4rem 0 1rem">Kvízy se studentům zobrazují v detailu kurzu, nejnovější nahoře.
      Kvíz obsahuje otázky s jednou nebo více správnými odpověďmi.</p>
    <div data-editor></div>
    <div data-list><div class="empty">Načítám…</div></div>`;

  let quizzes = [];
  let draft = null;        // rozpracovaný kvíz, null = editor je zavřený
  let focusSel = null;     // co zaostřit po překreslení editoru

  // ── Editor ──
  const renderEditor = () => {
    const box = q('[data-editor]');
    if (!draft) { box.innerHTML = ''; q('[data-new]').hidden = false; return; }
    q('[data-new]').hidden = true;
    box.innerHTML = editorHtml(draft);
    if (focusSel) { box.querySelector(focusSel)?.focus(); focusSel = null; }
  };
  const openEditor = quiz => {
    draft = draftFrom(quiz);
    renderEditor();
    q('[data-editor]').scrollIntoView({ behavior: 'smooth', block: 'start' });
    if (!quiz) q('[data-title]').focus();
  };
  const closeEditor = () => { draft = null; renderEditor(); };

  const pair = v => v.split(':').map(Number);

  // Text se průběžně přepisuje do draft (bez překreslení, aby se neztrácel kurzor)
  q('[data-editor]').addEventListener('input', e => {
    const t = e.target;
    if (!draft) return;
    if (t.dataset.title !== undefined) draft.title = t.value;
    else if (t.dataset.qtext !== undefined) draft.questions[+t.dataset.qtext].question = t.value;
    else if (t.dataset.opt !== undefined) { const [i, j] = pair(t.dataset.opt); draft.questions[i].options[j].text = t.value; }
  });

  q('[data-editor]').addEventListener('change', e => {
    const t = e.target;
    if (!draft) return;
    if (t.dataset.correct !== undefined) {
      const [i, j] = pair(t.dataset.correct), qu = draft.questions[i];
      if (qu.type === 'singleChoice') qu.options.forEach((o, k) => { o.correct = k === j; });
      else qu.options[j].correct = t.checked;
    } else if (t.dataset.qtype !== undefined) {
      const qu = draft.questions[+t.dataset.qtype];
      qu.type = t.value;
      if (qu.type === 'singleChoice') {          // zůstane jen první správná možnost
        const first = qu.options.findIndex(o => o.correct);
        qu.options.forEach((o, k) => { o.correct = k === first; });
      }
      renderEditor();
    }
  });

  q('[data-editor]').addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b || !draft) return;
    if (b.dataset.addQ !== undefined) {
      draft.questions.push(newQuestion());
      focusSel = `[data-qtext="${draft.questions.length - 1}"]`;
      renderEditor();
    } else if (b.dataset.delQ !== undefined) {
      const i = +b.dataset.delQ;
      if (draft.questions[i].question.trim() && !confirm('Opravdu odebrat tuto otázku?')) return;
      draft.questions.splice(i, 1);
      renderEditor();
    } else if (b.dataset.addOpt !== undefined) {
      const i = +b.dataset.addOpt, opts = draft.questions[i].options;
      if (opts.length >= QUIZ_LIMITS.optionsMax) return;
      opts.push(newOption());
      focusSel = `[data-opt="${i}:${opts.length - 1}"]`;
      renderEditor();
    } else if (b.dataset.delOpt !== undefined) {
      const [i, j] = pair(b.dataset.delOpt), opts = draft.questions[i].options;
      if (opts.length <= QUIZ_LIMITS.optionsMin) return;
      opts.splice(j, 1);
      renderEditor();
    } else if (b.dataset.cancel !== undefined) {
      closeEditor();
    }
  });

  async function saveDraft() {
    if (!draft) return true;
    const err = msg => { q('[data-err]').textContent = msg; };
    const problem = validateDraft(draft);
    if (problem) { err(problem); return false; }

    const btn = q('.quiz-editor button[type="submit"]'), doneLabel = draft.uuid ? 'Uložit změny' : 'Uložit kvíz';
    btn.disabled = true; btn.textContent = 'Ukládám…';
    try {
      const r = await api(draft.uuid ? `/api/quizzes/${encodeURIComponent(draft.uuid)}` : base,
        { method: draft.uuid ? 'PUT' : 'POST', body: draftToBody(draft) });
      if (r.status === 401) { go('/login'); return false; }
      if (!r.ok) { err(await apiError(r, 'Uložení se nezdařilo.')); return false; }
      closeEditor();
      load();
      return true;
    } catch {
      err('Server není dostupný, zkuste to znovu.');
      return false;
    } finally {
      if (btn.isConnected) { btn.disabled = false; btn.textContent = doneLabel; }
    }
  }

  q('[data-editor]').addEventListener('submit', e => { e.preventDefault(); saveDraft(); });

  if (isAuthor && q('[data-new]')) q('[data-new]').onclick = () => openEditor(null);

  // ── Seznam kvízů ──
  const load = async () => {
    const r = await api(base);
    quizzes = r.ok ? await r.json() : [];
    const box = q('[data-list]');
    if (!box) return;
    if (!quizzes.length) { box.innerHTML = '<div class="empty">K tomuto kurzu zatím nejsou žádné kvízy.</div>'; return; }
    box.innerHTML = '<ul class="quiz-list">' + quizzes.map(z => {
      const n = z.questions.length;
      const actions = isAuthor ? `
            <span class="actions">
              <button class="btn-blue" data-results="${esc(z.uuid)}">Výsledky</button>
              <button class="btn-blue" data-edit="${esc(z.uuid)}">Upravit</button>
              <button class="btn-danger" data-del="${esc(z.uuid)}">Smazat</button>
            </span>` : '';
      return `
        <li class="quiz" data-quiz="${esc(z.uuid)}">
          <div class="quiz-head">
            <div class="quiz-info">
              <strong translate="no">${esc(z.title)}</strong>
              <span class="tag">${n} ${plural(n, 'otázka', 'otázky', 'otázek')}</span>
              <span class="tag">Vyplněno ${z.attemptsCount}×</span>
            </div>
            ${actions}
          </div>
          <div class="quiz-results" data-results-box hidden></div>
        </li>`;
    }).join('') + '</ul>';
  };

  q('[data-list]').addEventListener('click', async e => {
    const ed = e.target.closest('[data-edit]');
    const dl = e.target.closest('[data-del]');
    const rs = e.target.closest('[data-results]');
    if (ed) {
      const quiz = quizzes.find(x => x.uuid === ed.dataset.edit);
      if (quiz) openEditor(quiz);
    } else if (dl) {
      if (!confirm('Opravdu smazat kvíz? Smažou se i všechny jeho výsledky.')) return;
      const r = await api(`/api/quizzes/${encodeURIComponent(dl.dataset.del)}`, { method: 'DELETE' });
      if (r.status === 401) return go('/login');
      if (draft && draft.uuid === dl.dataset.del) closeEditor();
      load();
    } else if (rs) {
      const box = rs.closest('.quiz').querySelector('[data-results-box]');
      if (!box.hidden) { box.hidden = true; rs.textContent = 'Výsledky'; return; }   // druhé kliknutí sbalí
      box.hidden = false; rs.textContent = 'Skrýt výsledky';
      box.innerHTML = '<p class="form-hint">Načítám výsledky…</p>';
      try {
        const r = await api(`/api/quizzes/${encodeURIComponent(rs.dataset.results)}/results`);
        if (r.status === 401) return go('/login');
        box.innerHTML = r.ok ? resultsHtml(await r.json()) : `<p class="quiz-err">${esc(await apiError(r, 'Výsledky se nepodařilo načíst.'))}</p>`;
      } catch {
        box.innerHTML = '<p class="quiz-err">Server není dostupný.</p>';
      }
    }
  });

  load();
  return {
    hasPending: () => !!(draft && (draft.uuid || draft.title.trim() ||
      draft.questions.some(qu => qu.question.trim() || qu.options.some(o => o.text.trim() || o.correct)))),
    savePending: saveDraft,
  };
}
