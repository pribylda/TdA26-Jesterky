/* ══════════════════════════════════════════
   views/dashboard.js – správa kurzů (lektor)
   ══════════════════════════════════════════ */

async function viewDashboard() {
  // Ověř přihlášení (server nepřihlášeného přesměruje také, tohle hlídá SPA navigaci)
  let me;
  try { me = await (await api('/api/me')).json(); } catch { me = {}; }
  if (!me.loggedIn) { history.replaceState({}, '', '/login'); render(); return; }

  $('#app').innerHTML = `
    <div class="section">
      <h2 class="section-title">
        <img src="/static/assets/TdA _ Icons/vector/vector-black/activities-black.svg" alt="">
        Dashboard – správa kurzů
      </h2>
      <p class="section-subtitle">Přihlášen jako lektor <strong>${esc(me.username)}</strong>.
        Můžete spravovat a upravovat pouze kurzy, které jste sami vytvořili.</p>

      <form class="card" id="course-form" style="margin-bottom:1.5rem;gap:.8rem">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:.5rem">
          <h3 id="form-title" style="font-size:1rem;margin:0">Přidat nový kurz</h3>
          <span class="tag-teacher">Lektor: <strong>${esc(me.username)}</strong></span>
        </div>
        <input id="f-name" class="form-input" placeholder="Název kurzu *" maxlength="120" required>
        <textarea id="f-desc" class="form-input" placeholder="Krátký popisek kurzu *"
                  rows="3" maxlength="1000" style="resize:vertical" required></textarea>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:.5rem">
          <input id="f-subject" class="form-input" placeholder="Předmět (Informatika, Matematika…) *" maxlength="80" required>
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
                ${((typeof I18N !== 'undefined' && I18N.LANGS) || []).map(l => `<option value="${esc(l.code)}" translate="no">${esc(l.label)} – ${esc(l.name)}</option>`).join('')}
              </select>
            </label>
          </div>
          <div>
            <label style="font-size:.9rem;font-weight:600;display:flex;flex-direction:column;gap:.2rem">
              Datum uzavření kurzu *
              <input id="f-closedAt" class="form-input" type="date" required>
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
            <span id="f-img-preview-text" style="font-size:.85rem;color:#555;flex:1">Náhled obrázku</span>
            <button type="button" id="f-img-remove-btn" class="btn-danger" style="padding:.25rem .6rem;font-size:.8rem">Odebrat</button>
          </div>
        </div>
        <p id="form-err" style="color:#c0392b;font-size:.9rem;min-height:1.2em"></p>
        <div style="display:flex;gap:.5rem">
          <button class="btn-blue" id="btn-save" type="submit">+ Přidat kurz</button>
          <button class="btn-blue" id="btn-cancel" type="button"
                  style="display:none;background:#777">Zrušit úpravu</button>
        </div>
      </form>

      <div class="courses-grid" id="dash-list"><div class="empty">Načítám…</div></div>
    </div>`;

  let courses = [];
  let editing = null; // uuid upravovaného kurzu
  let currentImageUrl = ''; // stávající URL obrázku při editaci

  const showPreview = (src, label = 'Náhled obrázku') => {
    if (!src) {
      $('#f-img-preview').style.display = 'none';
      $('#f-img-preview-el').src = '';
      return;
    }
    $('#f-img-preview-el').onload = () => {
      $('#f-img-preview-text').textContent = label;
      $('#f-img-preview-text').style.color = '#555';
    };
    $('#f-img-preview-el').onerror = () => {
      $('#f-img-preview-text').textContent = '⚠️ Obrázek z této URL se nepodařilo načíst (zkontrolujte odkaz)';
      $('#f-img-preview-text').style.color = '#c0392b';
    };
    $('#f-img-preview-el').src = src;
    $('#f-img-preview-text').textContent = 'Načítám náhled…';
    $('#f-img-preview').style.display = 'flex';
  };

  const resetForm = () => {
    editing = null;
    currentImageUrl = '';
    $('#f-name').value = $('#f-desc').value = '';
    $('#f-subject').value = '';
    $('#f-difficulty').value = '';
    $('#f-language').value = '';
    $('#f-closedAt').value = '';
    $('#f-image-file').value = '';
    $('#f-image-url').value = '';
    showPreview('');
    $('#form-title').textContent = 'Přidat nový kurz';
    $('#btn-save').textContent = '+ Přidat kurz';
    $('#btn-cancel').style.display = 'none';
    $('#form-err').textContent = '';
  };

  // Reaguj na výběr souboru
  $('#f-image-file').onchange = e => {
    const file = e.target.files[0];
    if (file) {
      $('#f-image-url').value = '';
      showPreview(URL.createObjectURL(file), `Vybrán soubor: ${file.name}`);
    } else {
      showPreview(currentImageUrl || $('#f-image-url').value);
    }
  };

  // Reaguj na zadání URL
  $('#f-image-url').oninput = e => {
    const url = e.target.value.trim();
    if (url) {
      $('#f-image-file').value = '';
      showPreview(url, 'Obrázek z URL adresy');
    } else {
      showPreview(currentImageUrl);
    }
  };

  // Tlačítko odebrat obrázek
  $('#f-img-remove-btn').onclick = () => {
    currentImageUrl = '';
    $('#f-image-file').value = '';
    $('#f-image-url').value = '';
    showPreview('');
  };

  const isMyCourse = c => (c.authorId && c.authorId === me.uuid) || (c.teacher === me.username);

  const load = async () => {
    const r = await api('/api/courses');
    courses = await r.json();
    const el = $('#dash-list');
    if (!el) return;
    if (!courses.length) { el.innerHTML = '<div class="empty">Zatím žádné kurzy.</div>'; return; }

    el.innerHTML = courses.map(c => {
      const mine = isMyCourse(c);
      const actions = mine
        ? `<a class="btn-blue" href="/dashboard/courses/${esc(c.uuid)}" data-link>Materiály a kvízy</a>
           <button class="btn-blue" data-edit="${esc(c.uuid)}">Upravit</button>
           <button class="btn-danger" data-del="${esc(c.uuid)}">Smazat</button>`
        : `<a class="btn-blue" href="/courses/${esc(c.uuid)}" data-link>Zobrazit detail</a>
           <span style="font-size:.85rem;color:#888;align-self:center">Kurz jiného lektora</span>`;

      return `
        <div class="card" style="${mine ? '' : 'opacity:.85;border-style:dashed'}">
          ${courseThumbHtml(c)}
          <div class="card-header">
            <h3>${esc(c.name)}</h3>
            ${diffBadge(c.difficulty)}
          </div>
          <p>${esc(c.description) || 'Bez popisu.'}</p>
          <div class="meta-tags">
            ${mine ? '<span class="tag-active">⭐ Můj kurz</span>' : `<span class="tag-teacher">👤 ${esc(c.teacher || 'Neznámý lektor')}</span>`}
            ${c.subject  ? `<span class="tag-subject">📚 ${esc(c.subject)}</span>` : ''}
            ${courseLangBadge(c.language)}
            ${courseStatusBadge(c.closedAt)}
            ${ratingBadge(c)}
          </div>
          <div class="card-footer">
            <span>🕐 ${formatDate(c.updatedAt)}</span>
            <span class="card-actions">${actions}</span>
          </div>
        </div>`;
    }).join('');
  };

  // Delegované kliknutí na Upravit / Smazat
  $('#dash-list').addEventListener('click', async e => {
    const ed = e.target.closest('[data-edit]');
    const dl = e.target.closest('[data-del]');
    if (ed) {
      const c = courses.find(x => x.uuid === ed.dataset.edit);
      if (!c || !isMyCourse(c)) return;
      editing = c.uuid;
      currentImageUrl = c.imageUrl || '';
      $('#f-name').value = c.name;
      $('#f-desc').value = c.description || '';
      $('#f-subject').value = c.subject || '';
      $('#f-difficulty').value = c.difficulty || '';
      $('#f-language').value = c.language || 'cs';
      $('#f-closedAt').value = c.closedAt || '';
      $('#f-image-file').value = '';
      $('#f-image-url').value = currentImageUrl.startsWith('http') ? currentImageUrl : '';
      if (currentImageUrl) showPreview(currentImageUrl, 'Aktuální náhled kurzu');
      else showPreview('');
      $('#form-title').textContent = 'Upravit kurz';
      $('#btn-save').textContent = 'Uložit změny';
      $('#btn-cancel').style.display = '';
      $('#form-err').textContent = '';
      $('#course-form').scrollIntoView({ behavior: 'smooth' });
      $('#f-name').focus();
    } else if (dl) {
      const c = courses.find(x => x.uuid === dl.dataset.del);
      if (!c || !isMyCourse(c)) return;
      if (!confirm(`Opravdu smazat kurz "${c.name}"?`)) return;
      const r = await api('/api/courses/' + encodeURIComponent(dl.dataset.del), { method: 'DELETE' });
      if (r.status === 401) return go('/login');
      if (r.status === 403) {
        alert('Nemáte oprávnění smazat tento kurz.');
        return;
      }
      if (editing === dl.dataset.del) resetForm();
      load();
    }
  });

  $('#btn-cancel').onclick = resetForm;

  // Přidání / uložení úpravy
  $('#course-form').onsubmit = async e => {
    e.preventDefault();
    const name = $('#f-name').value.trim();
    const description = $('#f-desc').value.trim();
    const subject = $('#f-subject').value.trim();
    const difficulty = $('#f-difficulty').value;
    const language = $('#f-language').value;
    const closedAt = $('#f-closedAt').value;

    if (!name || !description || !subject || !difficulty || !language || !closedAt) {
      $('#form-err').textContent = 'Vyplňte prosím všechna povinná pole: název, popisek, předmět, obtížnost, jazyk a datum uzavření.';
      return;
    }

    const file = $('#f-image-file').files[0];
    const urlVal = $('#f-image-url').value.trim();
    const finalImageUrl = file ? '' : (urlVal || currentImageUrl);

    let body;
    if (file) {
      body = new FormData();
      body.append('name', name);
      body.append('description', description);
      body.append('subject', subject);
      body.append('difficulty', difficulty);
      body.append('language', language);
      body.append('closedAt', closedAt);
      body.append('file', file);
    } else {
      body = {
        name,
        description,
        subject,
        difficulty,
        language,
        closedAt,
        imageUrl: finalImageUrl,
      };
    }

    const endpoint = editing
      ? '/api/courses/' + encodeURIComponent(editing)
      : '/api/courses';
    const method = editing ? 'PUT' : 'POST';

    const btn = $('#btn-save'), label = btn.textContent;
    btn.disabled = true; btn.textContent = 'Ukládám…';

    try {
      const r = await api(endpoint, { method, body });
      if (r.status === 401) return go('/login');
      if (r.status === 403) {
        $('#form-err').textContent = 'Nemáte oprávnění upravovat tento kurz.';
        return;
      }
      if (!r.ok) {
        let msg = 'Uložení se nezdařilo.';
        try { msg = (await r.json()).message || msg; } catch {}
        $('#form-err').textContent = msg;
        return;
      }
      resetForm();
      load();
    } catch {
      $('#form-err').textContent = 'Chyba spojení se serverem.';
    } finally {
      btn.disabled = false;
      btn.textContent = label;
    }
  };

  load();
}
