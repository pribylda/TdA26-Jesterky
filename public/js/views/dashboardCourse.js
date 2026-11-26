/* ══════════════════════════════════════════
   views/dashboardCourse.js – správa studijních
   materiálů jednoho kurzu (lektor)
   ══════════════════════════════════════════ */

async function viewDashboardCourse(uuid) {
  // Ověř přihlášení (server nepřihlášeného přesměruje také, tohle hlídá SPA navigaci)
  let me;
  try { me = await (await api('/api/me')).json(); } catch { me = {}; }
  if (!me.loggedIn) { history.replaceState({}, '', '/login'); render(); return; }

  $('#app').innerHTML = `<div class="section"><div class="empty">Načítám kurz…</div></div>`;

  const base = '/api/courses/' + encodeURIComponent(uuid);
  let course;
  try {
    const r = await api(base);
    if (!r.ok) throw new Error();
    course = await r.json();
  } catch {
    $('#app').innerHTML = `
      <div class="section">
        <a class="back-link" href="/dashboard" data-link>&larr; Zpět na správu kurzů</a>
        <h2 style="margin-top:1rem">Kurz nenalezen</h2>
      </div>`;
    return;
  }

  const isAuthor = (course.authorId && course.authorId === me.uuid) || (course.teacher === me.username);

  const authorBanner = isAuthor ? '' : `
    <div class="card" style="margin-bottom:1.5rem;background:#fff8e1;border:1px solid #ffe082">
      <p style="margin:0;color:#f57f17">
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
          <input id="m-file" class="form-input" type="file"
                 accept=".pdf,.docx,.txt,.png,.jpg,.jpeg,.gif,.mp4,.mp3">
          <p class="form-hint" id="file-hint">Povolené: PDF, DOCX, TXT, PNG, JPG, GIF, MP4, MP3 (max. 30 MB).</p>
        </div>
        <div id="row-url" style="display:none">
          <input id="m-url" class="form-input" type="url" placeholder="https://…" maxlength="2048">
        </div>

        <p id="mat-err" style="color:#c0392b;font-size:.9rem;min-height:1.2em"></p>
        <div style="display:flex;gap:.5rem">
          <button class="btn-blue" id="mat-save" type="submit">+ Přidat materiál</button>
          <button class="btn-blue" id="mat-cancel" type="button"
                  style="display:none;background:#777">Zrušit úpravu</button>
        </div>
      </form>` : '';

  $('#app').innerHTML = `
    <div class="section">
      <a class="back-link" href="/dashboard" data-link>&larr; Zpět na správu kurzů</a>
      <h2 class="section-title" style="margin-top:1rem">
        <img src="/static/assets/TdA _ Icons/vector/vector-black/files-black.svg" alt="">
        ${esc(course.name)} – materiály a kvízy
      </h2>
      <p class="section-subtitle">${isAuthor ? 'Přidávejte soubory, odkazy a kvízy, upravujte je nebo mažte.' : 'Prohlížení materiálů a kvízů kurzu.'}
        Studenti je uvidí v detailu kurzu (nejnovější nahoře).</p>

      ${authorBanner}
      ${formHtml}

      <div id="mat-list"><div class="empty">Načítám…</div></div>

      <div id="quiz-admin" style="margin-top:2.5rem"></div>

      <h3 class="materials-title">
        <img src="/static/assets/TdA _ Icons/vector/vector-black/activities-black.svg" alt="">
        Informační kanál kurzu
      </h3>
      <p class="section-subtitle">Příspěvky vidí účastníci okamžitě. Nový materiál a kvíz se do kanálu přidají automaticky.</p>
      <div id="feed-admin"></div>
    </div>`;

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
    if ($('#m-file')) $('#m-file').value = '';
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
        ? `<span class="tag">${esc(fileExt(m.fileName))} · ${formatSize(m.sizeBytes || 0)}</span><p>${esc(m.fileName)}</p>`
        : `<span class="tag">Odkaz</span><p>${esc(m.url)}</p>`;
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
            <strong>${esc(m.name)}</strong> ${meta}
            ${m.description ? `<p>${esc(m.description)}</p>` : ''}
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
  if (isAuthor && $('#mat-form')) {
    $('#mat-form').onsubmit = async e => {
      e.preventDefault();
      const err = msg => { $('#mat-err').textContent = msg; };
      err('');

      const type = editing ? editing.type : typeOf();
      const name = $('#m-name').value.trim();
      const description = $('#m-desc').value.trim();
      const file = $('#m-file').files[0];
      const url = $('#m-url').value.trim();

      if (!name) return err('Název je povinný.');
      if (!description) return err('Krátký popis je povinný.');

      if (type === 'file') {
        if (!editing && !file) return err('Vyberte soubor k nahrání.');
        if (file) {
          const ext = (file.name.split('.').pop() || '').toLowerCase();
          if (!UPLOAD_EXT.includes(ext)) return err('Nepodporovaný formát souboru.');
          if (file.size > UPLOAD_MAX) return err('Soubor je příliš velký (max. 30 MB).');
          if (!file.size) return err('Soubor je prázdný.');
        }
      } else {
        if (!url) return err('Adresa (URL) je povinná.');
        try { if (!/^https?:$/.test(new URL(url).protocol)) throw 0; }
        catch { return err('Zadejte platnou adresu začínající http:// nebo https://.'); }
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

      const btn = $('#mat-save'), label = btn.textContent;
      btn.disabled = true; btn.textContent = 'Ukládám…';
      try {
        const r = await api(endpoint, { method, body });
        if (r.status === 401) return go('/login');
        if (r.status === 403) return err('Nemáte oprávnění spravovat materiály tohoto kurzu.');
        if (!r.ok) {
          let msg = 'Uložení se nezdařilo.';
          try { msg = (await r.json()).message || msg; } catch { /* necháme výchozí */ }
          return err(msg);
        }
        resetForm();
        load();
      } catch {
        err('Server není dostupný, zkuste to znovu.');
      } finally {
        btn.disabled = false;
        if (btn.textContent === I18N.t('Ukládám…')) btn.textContent = label;
      }
    };
  }

  load();
  mountQuizAdmin($('#quiz-admin'), uuid, isAuthor);
  mountFeed($('#feed-admin'), uuid, { admin: isAuthor });
}
