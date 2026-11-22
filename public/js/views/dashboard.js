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
        <input id="f-name" class="form-input" placeholder="Název kurzu" maxlength="120" required>
        <textarea id="f-desc" class="form-input" placeholder="Krátký popisek kurzu"
                  rows="3" maxlength="1000" style="resize:vertical"></textarea>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:.5rem">
          <input id="f-subject" class="form-input" placeholder="Předmět (Informatika, Matematika…)" maxlength="80">
          <select id="f-difficulty" class="form-input">
            <option value="">Obtížnost (nevybráno)</option>
            <option value="beginner">Začátečník</option>
            <option value="easy">Lehká</option>
            <option value="medium">Střední</option>
            <option value="hard">Těžká</option>
            <option value="extreme">Extrémní</option>
          </select>
        </div>
        <div>
          <label style="font-size:.9rem;font-weight:600;display:flex;flex-direction:column;gap:.2rem">
            Datum uzavření kurzu
            <input id="f-closedAt" class="form-input" type="date">
          </label>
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

  const resetForm = () => {
    editing = null;
    $('#f-name').value = $('#f-desc').value = '';
    $('#f-subject').value = '';
    $('#f-difficulty').value = '';
    $('#f-closedAt').value = '';
    $('#form-title').textContent = 'Přidat nový kurz';
    $('#btn-save').textContent = '+ Přidat kurz';
    $('#btn-cancel').style.display = 'none';
    $('#form-err').textContent = '';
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
          <div class="card-header">
            <h3>${esc(c.name)}</h3>
            ${diffBadge(c.difficulty)}
          </div>
          <p>${esc(c.description) || 'Bez popisu.'}</p>
          <div class="meta-tags">
            ${mine ? '<span class="tag-active">⭐ Můj kurz</span>' : `<span class="tag-teacher">👤 ${esc(c.teacher || 'Neznámý lektor')}</span>`}
            ${c.subject  ? `<span class="tag-subject">📚 ${esc(c.subject)}</span>` : ''}
            ${c.closedAt ? `<span class="tag-closed">🔒 Uzavřen: ${esc(c.closedAt)}</span>` : ''}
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
      $('#f-name').value = c.name;
      $('#f-desc').value = c.description || '';
      $('#f-subject').value = c.subject || '';
      $('#f-difficulty').value = c.difficulty || '';
      $('#f-closedAt').value = c.closedAt || '';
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
    if (!name) { $('#form-err').textContent = 'Název kurzu je povinný.'; return; }
    const description = $('#f-desc').value.trim();
    if (!description) { $('#form-err').textContent = 'Krátký popisek kurzu je povinný.'; return; }
    const body = {
      name,
      description,
      subject:    $('#f-subject').value.trim(),
      difficulty: $('#f-difficulty').value,
      closedAt:   $('#f-closedAt').value,
    };
    const r = editing
      ? await api('/api/courses/' + encodeURIComponent(editing), { method: 'PUT', body })
      : await api('/api/courses', { method: 'POST', body });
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
  };

  load();
}
