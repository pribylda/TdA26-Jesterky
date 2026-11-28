/* ══════════════════════════════════════════
   views/courseForm.js – formulář kurzu (sdílený)
   Používá ho stránka „Přidat kurz“ (/dashboard/new) i stránka
   úpravy kurzu (/dashboard/courses/:uuid).
   ══════════════════════════════════════════ */

// Zpráva, která se ukáže po znovuvykreslení stránky (po uložení úpravy kurzu).
let courseFormFlash = '';

/** HTML formuláře. course = existující kurz (úprava) nebo null (nový kurz). */
function courseFormHtml(me, course) {
  const c = course || {};
  const v = k => esc(c[k] != null ? c[k] : '');
  const langs = ((typeof I18N !== 'undefined' && I18N.LANGS) || [])
    .map(l => `<option value="${esc(l.code)}" translate="no">${esc(l.label)} – ${esc(l.name)}</option>`).join('');
  return `
    <form class="card course-form" id="course-form" style="margin-bottom:1.5rem;gap:.8rem">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:.5rem">
        <h3 id="form-title" style="font-size:1rem;margin:0">${course ? 'Upravit kurz' : 'Údaje o kurzu'}</h3>
        <span class="tag-teacher">Lektor: <strong>${esc(me.username)}</strong></span>
      </div>
      <input id="f-name" class="form-input" placeholder="Název kurzu *" maxlength="120" value="${v('name')}" required>
      <textarea id="f-desc" class="form-input" placeholder="Krátký popisek kurzu *"
                rows="3" maxlength="1000" style="resize:vertical" required>${v('description')}</textarea>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:.5rem">
        <select id="f-subject" class="form-input" required>
          <option value="" disabled selected>Zvolte předmět *</option>
          ${SUBJECTS.map(s => `<option value="${esc(s)}">${esc(s)}</option>`).join('')}
        </select>
        <select id="f-difficulty" class="form-input" required>
          <option value="" disabled selected>Zvolte obtížnost kurzu *</option>
          <option value="beginner">Začátečník</option>
          <option value="easy">Lehká</option>
          <option value="medium">Střední</option>
          <option value="hard">Těžká</option>
          <option value="extreme">Extrémní</option>
        </select>
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:.5rem;align-items:start">
        <div>
          <label style="font-size:.9rem;font-weight:600;display:flex;flex-direction:column;gap:.2rem">
            Jazyk kurzu *
            <select id="f-language" class="form-input" required>
              <option value="" disabled selected>Zvolte jazyk kurzu *</option>
              ${langs}
            </select>
          </label>
        </div>
        <div>
          <label style="font-size:.9rem;font-weight:600;display:flex;flex-direction:column;gap:.2rem">
            Datum uzavření kurzu *
            <input id="f-closedAt" class="form-input" type="date" value="${v('closedAt')}" required>
          </label>
          <p class="form-hint" style="margin:.25rem 0 0">Po 30 dnech od uzavření bude kurz automaticky smazán z databáze.</p>
        </div>
      </div>
      <div style="display:flex;flex-direction:column;gap:.3rem">
        <label style="font-size:.9rem;font-weight:600">Náhledový obrázek kurzu (nepovinné)</label>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:.5rem;align-items:center">
          <input id="f-image-file" class="form-input" type="file" accept="image/png,image/jpeg,image/webp,image/gif,image/svg+xml">
          <input id="f-image-url" class="form-input" type="url" placeholder="Nebo vložte URL adresu obrázku">
        </div>
        <div id="f-img-preview" class="img-preview-box" style="display:none">
          <img id="f-img-preview-el" class="img-preview-thumb" src="" alt="Náhled">
          <span id="f-img-preview-text" style="font-size:.85rem;color:var(--text-muted);flex:1">Náhled obrázku</span>
          <button type="button" id="f-img-remove-btn" class="btn-danger" style="padding:.25rem .6rem;font-size:.8rem">Odebrat</button>
        </div>
      </div>
      <p id="form-err" role="status" style="color:var(--danger);font-size:.9rem;min-height:1.2em"></p>
      <div style="display:flex;gap:.5rem">
        <button class="btn-blue" id="btn-save" type="submit">${course ? 'Uložit změny' : '+ Přidat kurz'}</button>
      </div>
    </form>`;
}

/**
 * Propojí formulář vykreslený funkcí courseFormHtml.
 * course = upravovaný kurz (PUT) nebo null (POST); onSaved(uloženýKurz) se zavolá po úspěchu.
 */
function bindCourseForm(course, onSaved) {
  const editing = !!course;
  let currentImageUrl = course ? (course.imageUrl || '') : '';

  $('#f-subject').value    = course ? (course.subject || '') : '';
  $('#f-difficulty').value = course ? (course.difficulty || '') : '';
  $('#f-language').value   = course ? (course.language || 'cs') : '';
  $('#f-image-url').value  = currentImageUrl.startsWith('http') ? currentImageUrl : '';

  const msg = (text, ok = false) => {
    const el = $('#form-err');
    el.textContent = text;
    el.style.color = ok ? 'var(--blue-dark)' : 'var(--danger)';
  };
  if (courseFormFlash) { msg(courseFormFlash, true); courseFormFlash = ''; }

  const showPreview = (src, label = 'Náhled obrázku') => {
    const box = $('#f-img-preview'), img = $('#f-img-preview-el'), txt = $('#f-img-preview-text');
    if (!src) { box.style.display = 'none'; img.removeAttribute('src'); return; }
    img.onload = () => { txt.textContent = label; txt.style.color = 'var(--text-muted)'; };
    img.onerror = () => {
      txt.textContent = '⚠️ Obrázek z této URL se nepodařilo načíst (zkontrolujte odkaz)';
      txt.style.color = 'var(--danger)';
    };
    img.src = src;
    txt.textContent = 'Načítám náhled…';
    box.style.display = 'flex';
  };
  if (currentImageUrl) showPreview(currentImageUrl, 'Aktuální náhled kurzu');

  // Výběr souboru: náhled přes data: URL (blob: adresy zakazuje CSP stránky)
  $('#f-image-file').onchange = e => {
    const file = e.target.files[0];
    if (!file) { showPreview(currentImageUrl || $('#f-image-url').value); return; }
    $('#f-image-url').value = '';
    const reader = new FileReader();
    reader.onload = () => showPreview(reader.result, `Vybrán soubor: ${file.name}`);
    reader.readAsDataURL(file);
  };

  $('#f-image-url').oninput = e => {
    const url = e.target.value.trim();
    if (url) { $('#f-image-file').value = ''; showPreview(url, 'Obrázek z URL adresy'); }
    else showPreview(currentImageUrl);
  };

  $('#f-img-remove-btn').onclick = () => {
    currentImageUrl = '';
    $('#f-image-file').value = '';
    $('#f-image-url').value = '';
    showPreview('');
  };

  $('#course-form').onsubmit = async e => {
    e.preventDefault();
    const name = $('#f-name').value.trim();
    const description = $('#f-desc').value.trim();
    const subject = $('#f-subject').value.trim();
    const difficulty = $('#f-difficulty').value;
    const language = $('#f-language').value;
    const closedAt = $('#f-closedAt').value;

    if (!name || !description || !subject || !difficulty || !language || !closedAt) {
      msg('Vyplňte prosím všechna povinná pole: název, popisek, předmět, obtížnost, jazyk a datum uzavření.');
      return;
    }

    const file = $('#f-image-file').files[0];
    const urlVal = $('#f-image-url').value.trim();

    let body;
    if (file) {
      body = new FormData();
      Object.entries({ name, description, subject, difficulty, language, closedAt })
        .forEach(([k, val]) => body.append(k, val));
      body.append('file', file);
    } else {
      body = { name, description, subject, difficulty, language, closedAt, imageUrl: urlVal || currentImageUrl };
    }

    const endpoint = editing ? '/api/courses/' + encodeURIComponent(course.uuid) : '/api/courses';
    const btn = $('#btn-save'), label = btn.textContent;
    btn.disabled = true; btn.textContent = 'Ukládám…';
    msg('');
    try {
      const r = await api(endpoint, { method: editing ? 'PUT' : 'POST', body });
      if (r.status === 401) return go('/login');
      if (r.status === 403) return msg('Nemáte oprávnění upravovat tento kurz.');
      if (!r.ok) return msg(await apiError(r, 'Uložení se nezdařilo.'));
      onSaved(await r.json());
    } catch {
      msg('Chyba spojení se serverem.');
    } finally {
      btn.disabled = false;
      if ($('#btn-save') === btn) btn.textContent = label;
    }
  };
}
