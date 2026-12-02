/* ══════════════════════════════════════════
   views/courseForm.js – formulář kurzu (sdílený)
   Používá ho stránka „Přidat kurz“ (/dashboard/new) i stránka
   úpravy kurzu (/dashboard/courses/:uuid).
   ══════════════════════════════════════════ */

// Zpráva, která se ukáže po znovuvykreslení stránky (po uložení úpravy kurzu).
let courseFormFlash = '';

/** Převede ISO datum (RRRR-MM-DD) na zápis v aktuálním jazyce stránky. */
function formatIsoDate(iso) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(iso || ''));
  if (!m) return '';
  const dt = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
  return dt.toLocaleDateString(I18N.locale, { day: '2-digit', month: '2-digit', year: 'numeric' });
}

/** Převede datum zapsané uživatelem (dd.mm.rrrr, dd/mm/yyyy, rrrr-mm-dd) na RRRR-MM-DD, '' při prázdném poli nebo null při chybě. */
function parseDateInput(raw) {
  const s = String(raw || '').trim();
  if (!s) return '';
  let y, mo, d;
  let m = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(s);
  if (m) { y = Number(m[1]); mo = Number(m[2]); d = Number(m[3]); }
  else {
    m = /^(\d{1,2})\s*[./-]\s*(\d{1,2})\s*[./-]\s*(\d{4})$/.exec(s);
    if (!m) return null;
    d = Number(m[1]); mo = Number(m[2]); y = Number(m[3]);
  }
  if (y < 1900 || y > 9999 || mo < 1 || mo > 12 || d < 1 || d > 31) return null;
  const dt = new Date(y, mo - 1, d);
  if (dt.getFullYear() !== y || dt.getMonth() !== mo - 1 || dt.getDate() !== d) return null;
  return `${y}-${String(mo).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
}

/** HTML formuláře. course = existující kurz (úprava) nebo null (nový kurz). */
function courseFormHtml(me, course) {
  const c = course || {};
  const v = k => esc(c[k] != null ? c[k] : '');
  const langs = ((typeof I18N !== 'undefined' && I18N.LANGS) || [])
    .map(l => `<option value="${esc(l.code)}" translate="no">${esc(l.label)} – ${esc(l.name)}</option>`).join('');
  return `
    <form class="card course-form" id="course-form" style="margin-bottom:1.5rem;gap:.8rem" novalidate>
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:.5rem">
        <h3 id="form-title" style="font-size:1rem;margin:0">${course ? 'Upravit kurz' : 'Údaje o kurzu'}</h3>
        <span class="tag-teacher">Lektor: <strong translate="no">${esc(me.displayName || me.username)}</strong></span>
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
          <div style="display:flex;flex-direction:column;gap:.2rem">
            <label for="f-closedAt-view" style="font-size:.9rem;font-weight:600">Datum uzavření kurzu *</label>
            <div class="date-picker">
              <input id="f-closedAt" type="hidden" value="${v('closedAt')}">
              <input id="f-closedAt-view" class="form-input date-picker-view" type="text" inputmode="numeric"
                     value="${esc(formatIsoDate(c.closedAt))}" placeholder="dd. mm. rrrr" autocomplete="off" required>
              <span class="date-picker-trigger" title="Vybrat datum">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>
                </svg>
                <input id="f-closedAt-native" class="date-picker-native" type="date" value="${v('closedAt')}" aria-label="Vybrat datum">
              </span>
            </div>
          </div>
          <p class="form-hint" style="margin:.25rem 0 0">Po 30 dnech od uzavření bude kurz automaticky smazán z databáze.</p>
        </div>
      </div>
      <div style="display:flex;flex-direction:column;gap:.3rem">
        <label style="font-size:.9rem;font-weight:600">Náhledový obrázek kurzu (nepovinné)</label>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:.5rem;align-items:center">
          ${filePickerHtml('f-image-file', 'image/png,image/jpeg,image/webp,image/gif,image/svg+xml')}
          <input id="f-image-url" class="form-input" type="url" placeholder="Nebo vložte URL adresu obrázku">
        </div>
        <div id="f-img-preview" class="img-preview-box" style="display:none">
          <img id="f-img-preview-el" class="img-preview-thumb" src="" alt="Náhled">
          <span id="f-img-preview-text" style="font-size:.85rem;color:var(--text-muted);flex:1">Náhled obrázku</span>
          <button type="button" id="f-img-remove-btn" class="btn-danger" style="padding:.25rem .6rem;font-size:.8rem">Odebrat</button>
        </div>
      </div>
      <p id="form-err" role="status" style="color:var(--danger-text);font-size:.9rem;min-height:1.2em"></p>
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
  let dirty = false;
  const markDirty = () => { dirty = true; };

  $('#f-subject').value = course ? (course.subject || '') : '';
  $('#f-difficulty').value = course ? (course.difficulty || '') : '';
  $('#f-language').value = course ? (course.language || 'cs') : '';
  $('#f-image-url').value = currentImageUrl.startsWith('http') ? currentImageUrl : '';

  const msg = (text, ok = false) => {
    const el = $('#form-err');
    el.textContent = text;
    el.style.color = ok ? 'var(--blue-dark-text)' : 'var(--danger-text)';
  };
  if (courseFormFlash) { msg(courseFormFlash, true); courseFormFlash = ''; }

  const showPreview = (src, label = 'Náhled obrázku') => {
    const box = $('#f-img-preview'), img = $('#f-img-preview-el'), txt = $('#f-img-preview-text');
    if (!src) { box.style.display = 'none'; img.removeAttribute('src'); return; }
    img.onload = () => { txt.textContent = label; txt.style.color = 'var(--text-muted)'; };
    img.onerror = () => {
      txt.textContent = '⚠️ Obrázek z této URL se nepodařilo načíst (zkontrolujte odkaz)';
      txt.style.color = 'var(--danger-text)';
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
    if (url) { $('#f-image-file').value = ''; syncFilePicker($('#f-image-file')); showPreview(url, 'Obrázek z URL adresy'); }
    else showPreview(currentImageUrl);
  };

  $('#f-img-remove-btn').onclick = () => {
    currentImageUrl = '';
    $('#f-image-file').value = '';
    syncFilePicker($('#f-image-file'));
    $('#f-image-url').value = '';
    markDirty();
    showPreview('');
  };

  // Synchronizace lokalizovaného pole data s nativním kalendářem
  const closedHidden = $('#f-closedAt'), closedView = $('#f-closedAt-view'), closedNative = $('#f-closedAt-native');
  const setClosedIso = iso => {
    closedHidden.value = iso;
    closedNative.value = iso;
    if (iso) closedView.value = formatIsoDate(iso);
  };
  closedNative.addEventListener('change', () => setClosedIso(closedNative.value || ''));
  closedNative.addEventListener('click', () => { try { if (closedNative.showPicker) closedNative.showPicker(); } catch { } });
  closedView.addEventListener('input', () => {
    const iso = parseDateInput(closedView.value);
    closedHidden.value = iso || '';
    closedNative.value = iso || '';
  });
  closedView.addEventListener('blur', () => {
    const iso = parseDateInput(closedView.value);
    if (iso) closedView.value = formatIsoDate(iso);
  });

  $('#course-form').addEventListener('input', markDirty);
  $('#course-form').addEventListener('change', markDirty);

  async function submit() {
    const name = $('#f-name').value.trim();
    const description = $('#f-desc').value.trim();
    const subject = $('#f-subject').value.trim();
    const difficulty = $('#f-difficulty').value;
    const language = $('#f-language').value;
    const closedRaw = closedView.value.trim();
    const closedAt = parseDateInput(closedRaw);

    if (!name || !description || !subject || !difficulty || !language || !closedRaw) {
      msg('Vyplňte prosím všechna povinná pole: název, popisek, předmět, obtížnost, jazyk a datum uzavření.');
      return false;
    }
    if (!closedAt) {
      msg('Zadejte prosím platné datum uzavření kurzu.');
      return false;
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
    const btn = $('#btn-save');
    btn.disabled = true; btn.textContent = 'Ukládám…';
    msg('');
    try {
      const r = await api(endpoint, { method: editing ? 'PUT' : 'POST', body });
      if (r.status === 401) { go('/login'); return false; }
      if (r.status === 403) { msg('Nemáte oprávnění upravovat tento kurz.'); return false; }
      if (!r.ok) { msg(await apiError(r, 'Uložení se nezdařilo.')); return false; }
      dirty = false;
      onSaved(await r.json());
      return true;
    } catch {
      msg('Chyba spojení se serverem.');
      return false;
    } finally {
      btn.disabled = false;
      if ($('#btn-save') === btn) btn.textContent = editing ? 'Uložit změny' : '+ Přidat kurz';
    }
  }

  $('#course-form').onsubmit = e => { e.preventDefault(); submit(); };
  return { save: submit, isDirty: () => dirty };
}
