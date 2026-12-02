/* ══════════════════════════════════════════
   views/dashboardCourse.js – okno úprav jednoho kurzu (lektor)
   Otevře se nad seznamem kurzů v dashboardu. Karty: Údaje o kurzu,
   Materiály, Kvízy (včetně přidání nového kvízu), Informační kanál.
   Adresa /dashboard/courses/:uuid otevře dashboard s tímto oknem.
   ══════════════════════════════════════════ */

/** Odkaz z routeru: dashboard + otevřené okno úprav. */
function viewDashboardCourse(uuid) { viewDashboard(uuid); }

/** Zavře okno úprav (jen DOM, bez navigace). */
function removeCourseModal() {
  if (typeof stopFeed === 'function') stopFeed();
  document.querySelectorAll('.modal-backdrop').forEach(m => m.remove());
  document.body.classList.remove('modal-open');
  document.removeEventListener('keydown', courseModalKey);
}
function courseModalKey(e) { if (e.key === 'Escape') closeCourseModal(); }

/** Zavře okno a vrátí adresu na seznam kurzů. */
function closeCourseModal() {
  removeCourseModal();
  if (location.pathname !== '/dashboard') {
    history.pushState({}, '', '/dashboard');
    if (typeof dashReload === 'function') dashReload();
  }
}

async function openCourseModal(uuid, me) {
  removeCourseModal();
  const modal = document.createElement('div');
  modal.className = 'modal-backdrop';
  modal.innerHTML = `
    <div class="modal-window" role="dialog" aria-modal="true" aria-labelledby="modal-title">
      <div class="modal-top">
        <h2 id="modal-title" class="modal-title">Načítám kurz…</h2>
        <button type="button" class="modal-close" data-close aria-label="Zavřít">✕</button>
      </div>
      <div class="modal-body"><div class="empty">Načítám kurz…</div></div>
    </div>`;
  document.body.appendChild(modal);
  document.body.classList.add('modal-open');
  document.addEventListener('keydown', courseModalKey);
  modal.addEventListener('mousedown', e => { if (e.target === modal) closeCourseModal(); });
  modal.querySelector('[data-close]').onclick = closeCourseModal;

  const base = '/api/courses/' + encodeURIComponent(uuid);
  let course;
  try {
    const r = await api(base);
    if (!r.ok) throw new Error();
    course = await r.json();
  } catch {
    modal.querySelector('#modal-title').textContent = 'Kurz nenalezen';
    modal.querySelector('.modal-body').innerHTML = '<div class="empty">Kurz nenalezen.</div>';
    return;
  }

  const isAuthor = (course.authorId && course.authorId === me.uuid) || (course.teacher === me.username);

  const authorBanner = isAuthor ? '' : `
    <div class="card" style="margin-bottom:1rem;background:var(--blue-tint);border:1px solid var(--blue-line)">
      <p style="margin:0;color:var(--blue-text)">
        ⚠️ <strong>Tento kurz vytvořil lektor ${esc(course.teacher || 'jiný lektor')}.</strong>
        Materiály, kvízy a příspěvky může přidávat, upravovat a mazat pouze autor kurzu.
      </p>
    </div>`;

  const formHtml = isAuthor ? `
      <form class="card" id="mat-form" style="margin-bottom:1.5rem;gap:.8rem" novalidate>
        <h3 id="mat-title" style="font-size:1rem">Přidat materiál</h3>

        <div class="radio-row" id="type-row">
          <label><input type="radio" name="mtype" value="file" checked> Soubor</label>
          <label><input type="radio" name="mtype" value="url"> Odkaz</label>
        </div>

        <input id="m-name" class="form-input" placeholder="Název" maxlength="120">
        <textarea id="m-desc" class="form-input" placeholder="Krátký popis"
                  rows="2" maxlength="1000" style="resize:vertical"></textarea>

        <div id="row-file">
          ${filePickerHtml('m-file', '.pdf,.docx,.txt,.png,.jpg,.jpeg,.gif,.mp4,.mp3')}
          <p class="form-hint" id="file-hint">Povolené: PDF, DOCX, TXT, PNG, JPG, GIF, MP4, MP3 (max. 30 MB).</p>
        </div>
        <div id="row-url" style="display:none">
          <input id="m-url" class="form-input" type="url" placeholder="https://…" maxlength="2048">
        </div>

        <p id="mat-err" style="color:var(--danger-text);font-size:.9rem;min-height:1.2em"></p>
        <div style="display:flex;gap:.5rem">
          <button class="btn-blue" id="mat-save" type="submit">+ Přidat materiál</button>
          <button class="btn-blue" id="mat-cancel" type="button"
                  style="display:none;background:var(--text-muted)">Zrušit úpravu</button>
        </div>
      </form>` : '';

  const mt = modal.querySelector('#modal-title');
  mt.textContent = course.name;
  mt.setAttribute('translate', 'no');   // název kurzu se nepřekládá
  modal.querySelector('.modal-body').innerHTML = `
    ${authorBanner}
    <div class="modal-tabs" role="tablist">
      <button type="button" class="modal-tab active" role="tab" data-tab="info">Údaje o kurzu</button>
      <button type="button" class="modal-tab" role="tab" data-tab="mat">Materiály</button>
      <button type="button" class="modal-tab" role="tab" data-tab="quiz">Kvízy</button>
      <button type="button" class="modal-tab" role="tab" data-tab="feed">Informační kanál</button>
    </div>

    <div class="modal-pane" data-pane="info">
      ${isAuthor ? courseFormHtml(me, course)
      : '<p class="section-subtitle">Údaje o kurzu může upravovat jen jeho autor.</p>'}
    </div>
    <div class="modal-pane" data-pane="mat" hidden>
      ${formHtml}
      <div id="mat-list"><div class="empty">Načítám…</div></div>
      ${isAuthor ? '<div class="modal-pane-foot"><button type="button" class="btn-blue" data-modal-done>Uložit změny</button></div>' : ''}
    </div>
    <div class="modal-pane" data-pane="quiz" hidden>
      <div id="quiz-admin"></div>
      ${isAuthor ? '<div class="modal-pane-foot"><button type="button" class="btn-blue" data-modal-done>Uložit změny</button></div>' : ''}
    </div>
    <div class="modal-pane" data-pane="feed" hidden>
      <p class="section-subtitle">Příspěvky vidí účastníci okamžitě. Nový materiál a kvíz se do kanálu přidají automaticky.</p>
      <div id="feed-admin"></div>
      ${isAuthor ? '<div class="modal-pane-foot"><button type="button" class="btn-blue" data-modal-done>Uložit změny</button></div>' : ''}
    </div>`;

  // Přepínání karet
  const showTab = name => {
    modal.querySelectorAll('.modal-tab').forEach(t => t.classList.toggle('active', t.dataset.tab === name));
    modal.querySelectorAll('.modal-pane').forEach(p => { p.hidden = p.dataset.pane !== name; });
  };
  modal.querySelector('.modal-tabs').onclick = e => {
    const t = e.target.closest('[data-tab]');
    if (t) showTab(t.dataset.tab);
  };

  // Údaje o kurzu: po uložení se okno úprav zavře a obnoví se seznam kurzů.
  const finishAndClose = () => {
    const wasDash = location.pathname === '/dashboard';
    closeCourseModal();
    if (wasDash && typeof dashReload === 'function') dashReload();
  };
  const courseCtrl = isAuthor ? bindCourseForm(course, finishAndClose) : null;

  let materials = [];
  let editing = null; // upravovaný materiál

  const typeOf = () => {
    const el = document.querySelector('input[name="mtype"]:checked');
    return el ? el.value : 'file';
  };
  const showType = t => {
    if ($('#row-file')) $('#row-file').style.display = t === 'file' ? '' : 'none';
    if ($('#row-url')) $('#row-url').style.display = t === 'url' ? '' : 'none';
  };
  if (isAuthor) {
    document.querySelectorAll('input[name="mtype"]').forEach(r => r.onchange = () => showType(typeOf()));
  }

  const resetForm = () => {
    editing = null;
    if ($('#m-name')) $('#m-name').value = '';
    if ($('#m-desc')) $('#m-desc').value = '';
    if ($('#m-file')) { $('#m-file').value = ''; syncFilePicker($('#m-file')); }
    if ($('#m-url')) $('#m-url').value = '';
    const defRadio = document.querySelector('input[name="mtype"][value="file"]');
    if (defRadio) defRadio.checked = true;
    document.querySelectorAll('input[name="mtype"]').forEach(r => r.disabled = false);
    showType('file');
    if ($('#mat-title')) $('#mat-title').textContent = 'Přidat materiál';
    if ($('#mat-save')) $('#mat-save').textContent = '+ Přidat materiál';
    if ($('#mat-cancel')) $('#mat-cancel').style.display = 'none';
    if ($('#file-hint')) $('#file-hint').textContent = 'Povolené: PDF, DOCX, TXT, PNG, JPG, GIF, MP4, MP3 (max. 30 MB).';
    if ($('#mat-err')) $('#mat-err').textContent = '';
  };

  const load = async () => {
    const r = await api(base + '/materials');
    materials = r.ok ? await r.json() : [];
    const el = $('#mat-list');
    if (!el) return;
    if (!materials.length) { el.innerHTML = '<div class="empty">Zatím žádné materiály.</div>'; return; }

    el.innerHTML = '<ul class="materials-list">' + materials.map(m => {
      const meta = m.type === 'file'
        ? `<span class="tag">${esc(fileExt(m.fileName))} · ${formatSize(m.sizeBytes || 0)}</span><p translate="no">${esc(m.fileName)}</p>`
        : `<span class="tag">Odkaz</span><p translate="no">${esc(m.url)}</p>`;
      const open = m.type === 'file'
        ? `<a class="btn-blue" href="${esc(localPath(m.fileUrl))}" download>Stáhnout</a>`
        : `<a class="btn-blue" href="${esc(safeHref(m.url))}" target="_blank" rel="noopener noreferrer">Otevřít</a>`;
      const editButtons = isAuthor ? `
            <button class="btn-blue" data-edit="${esc(m.uuid)}">Upravit</button>
            <button class="btn-danger" data-del="${esc(m.uuid)}">Smazat</button>` : '';
      return `
        <li class="material">
          <span class="material-icon">${materialIcon(m)}</span>
          <div class="material-body">
            <strong translate="no">${esc(m.name)}</strong> ${meta}
            ${m.description ? `<p translate="no">${esc(m.description)}</p>` : ''}
          </div>
          <span class="actions">
            ${open}
            ${editButtons}
          </span>
        </li>`;
    }).join('') + '</ul>';
  };

  // Delegované kliknutí na Upravit / Smazat
  $('#mat-list').addEventListener('click', async e => {
    const ed = e.target.closest('[data-edit]');
    const dl = e.target.closest('[data-del]');
    if (ed) {
      const m = materials.find(x => x.uuid === ed.dataset.edit);
      if (!m) return;
      editing = m;
      document.querySelector(`input[name="mtype"][value="${m.type}"]`).checked = true;
      document.querySelectorAll('input[name="mtype"]').forEach(r => r.disabled = true); // typ nelze měnit
      showType(m.type);
      $('#m-name').value = m.name;
      $('#m-desc').value = m.description || '';
      $('#m-url').value = m.type === 'url' ? m.url : '';
      $('#m-file').value = '';
      syncFilePicker($('#m-file'));
      $('#file-hint').textContent = `Aktuální soubor: ${m.fileName || ''}. Vyberte nový jen pokud ho chcete nahradit.`;
      $('#mat-title').textContent = 'Upravit materiál';
      $('#mat-save').textContent = 'Uložit změny';
      $('#mat-cancel').style.display = '';
      $('#mat-err').textContent = '';
      $('#mat-form').scrollIntoView({ behavior: 'smooth' });
      $('#m-name').focus();
    } else if (dl) {
      if (!confirm('Opravdu smazat materiál?')) return;
      const r = await api(`${base}/materials/${encodeURIComponent(dl.dataset.del)}`, { method: 'DELETE' });
      if (r.status === 401) return go('/login');
      if (editing && editing.uuid === dl.dataset.del) resetForm();
      load();
    }
  });

  if (isAuthor && $('#mat-cancel')) $('#mat-cancel').onclick = resetForm;

  // Přidání / uložení úpravy
  const hasPendingMaterial = () => !!(isAuthor && $('#mat-form') && (
    editing !== null || $('#m-name').value.trim() || $('#m-desc').value.trim() ||
    $('#m-url').value.trim() || ($('#m-file').files && $('#m-file').files[0])
  ));

  async function saveMaterial() {
    if (!isAuthor || !$('#mat-form')) return true;
    const err = msg => { $('#mat-err').textContent = msg; };
    err('');

    const type = editing ? editing.type : typeOf();
    const name = $('#m-name').value.trim();
    const description = $('#m-desc').value.trim();
    const file = $('#m-file').files[0];
    const url = $('#m-url').value.trim();

    if (!name) { err('Název je povinný.'); return false; }
    if (!description) { err('Krátký popis je povinný.'); return false; }

    if (type === 'file') {
      if (!editing && !file) { err('Vyberte soubor k nahrání.'); return false; }
      if (file) {
        const ext = (file.name.split('.').pop() || '').toLowerCase();
        if (!UPLOAD_EXT.includes(ext)) { err('Nepodporovaný formát souboru.'); return false; }
        if (file.size > UPLOAD_MAX) { err('Soubor je příliš velký (max. 30 MB).'); return false; }
        if (!file.size) { err('Soubor je prázdný.'); return false; }
      }
    } else {
      if (!url) { err('Adresa (URL) je povinná.'); return false; }
      try { if (!/^https?:$/.test(new URL(url).protocol)) throw 0; }
      catch { err('Zadejte platnou adresu začínající http:// nebo https://.'); return false; }
    }

    // Soubor jde jako multipart, odkaz (nebo úprava bez nového souboru) jako JSON
    let body, method = editing ? 'PUT' : 'POST';
    const endpoint = editing ? `${base}/materials/${encodeURIComponent(editing.uuid)}` : `${base}/materials`;
    if (type === 'file' && file) {
      body = new FormData();
      if (!editing) body.append('type', 'file');
      body.append('name', name);
      body.append('description', description);
      body.append('file', file);
    } else if (type === 'file') {
      body = { name, description };
    } else {
      body = editing ? { name, description, url } : { type: 'url', name, description, url };
    }

    const btn = $('#mat-save');
    btn.disabled = true; btn.textContent = 'Ukládám…';
    try {
      const r = await api(endpoint, { method, body });
      if (r.status === 401) { go('/login'); return false; }
      if (r.status === 403) { err('Nemáte oprávnění spravovat materiály tohoto kurzu.'); return false; }
      if (!r.ok) {
        let msg = 'Uložení se nezdařilo.';
        try { msg = (await r.json()).message || msg; } catch { /* necháme výchozí */ }
        err(msg);
        return false;
      }
      resetForm();
      load();
      return true;
    } catch {
      err('Server není dostupný, zkuste to znovu.');
      return false;
    } finally {
      btn.disabled = false;
      if (btn.textContent === I18N.t('Ukládám…')) btn.textContent = editing ? 'Uložit změny' : '+ Přidat materiál';
    }
  }

  if (isAuthor && $('#mat-form')) {
    $('#mat-form').onsubmit = e => { e.preventDefault(); saveMaterial(); };
  }

  load();
  const quizCtrl = mountQuizAdmin($('#quiz-admin'), uuid, isAuthor);
  const feedEl = $('#feed-admin');
  mountFeed(feedEl, uuid, { admin: isAuthor });

  if (isAuthor) {
    modal.querySelectorAll('[data-modal-done]').forEach(doneBtn => {
      doneBtn.onclick = async () => {
        doneBtn.disabled = true;
        doneBtn.textContent = 'Ukládám…';
        try {
          if (hasPendingMaterial()) {
            if (!(await saveMaterial())) { showTab('mat'); return; }
          }
          if (quizCtrl.hasPending()) {
            if (!(await quizCtrl.savePending())) { showTab('quiz'); return; }
          }
          if (feedEl._feedCtrl && feedEl._feedCtrl.hasPending()) {
            if (!(await feedEl._feedCtrl.savePending())) { showTab('feed'); return; }
          }

          if (courseCtrl && courseCtrl.isDirty()) {
            const ok = await courseCtrl.save();
            if (!ok) showTab('info');
          } else {
            finishAndClose();
          }
        } finally {
          if (doneBtn.isConnected) {
            doneBtn.disabled = false;
            doneBtn.textContent = 'Uložit změny';
          }
        }
      };
    });
  }
}
