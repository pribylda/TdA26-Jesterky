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
      <p class="section-subtitle">Přidávejte, upravujte a mažte kurzy a jejich studijní materiály.</p>

      <form class="card" id="course-form" style="margin-bottom:1.5rem;gap:.8rem">
        <h3 id="form-title" style="font-size:1rem">Přidat nový kurz</h3>
        <input id="f-name" class="form-input" placeholder="Název kurzu" maxlength="120" required>
        <textarea id="f-desc" class="form-input" placeholder="Krátký popisek kurzu"
                  rows="3" maxlength="1000" style="resize:vertical"></textarea>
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
    $('#form-title').textContent = 'Přidat nový kurz';
    $('#btn-save').textContent = '+ Přidat kurz';
    $('#btn-cancel').style.display = 'none';
    $('#form-err').textContent = '';
  };

  const load = async () => {
    const r = await api('/api/courses');
    courses = await r.json();
    const el = $('#dash-list');
    if (!el) return;
    if (!courses.length) { el.innerHTML = '<div class="empty">Zatím žádné kurzy.</div>'; return; }

    el.innerHTML = courses.map(c => `
      <div class="card">
        <div class="card-header"><h3>${esc(c.name)}</h3></div>
        <p>${esc(c.description) || 'Bez popisu.'}</p>
        <div class="card-footer">
          <span>🕐 ${formatDate(c.updatedAt)}</span>
          <span class="card-actions">
            <a class="btn-blue" href="/dashboard/courses/${esc(c.uuid)}" data-link>Materiály a kvízy</a>
            <button class="btn-blue" data-edit="${esc(c.uuid)}">Upravit</button>
            <button class="btn-danger" data-del="${esc(c.uuid)}">Smazat</button>
          </span>
        </div>
      </div>`).join('');
  };

  // Delegované kliknutí na Upravit / Smazat
  $('#dash-list').addEventListener('click', async e => {
    const ed = e.target.closest('[data-edit]');
    const dl = e.target.closest('[data-del]');
    if (ed) {
      const c = courses.find(x => x.uuid === ed.dataset.edit);
      if (!c) return;
      editing = c.uuid;
      $('#f-name').value = c.name;
      $('#f-desc').value = c.description || '';
      $('#form-title').textContent = 'Upravit kurz';
      $('#btn-save').textContent = 'Uložit změny';
      $('#btn-cancel').style.display = '';
      $('#form-err').textContent = '';
      $('#course-form').scrollIntoView({ behavior: 'smooth' });
      $('#f-name').focus();
    } else if (dl) {
      if (!confirm('Opravdu smazat kurz?')) return;
      const r = await api('/api/courses/' + encodeURIComponent(dl.dataset.del), { method: 'DELETE' });
      if (r.status === 401) return go('/login');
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
    const body = { name, description };
    const r = editing
      ? await api('/api/courses/' + encodeURIComponent(editing), { method: 'PUT', body })
      : await api('/api/courses', { method: 'POST', body });
    if (r.status === 401) return go('/login');
    if (!r.ok) { $('#form-err').textContent = 'Uložení se nezdařilo.'; return; }
    resetForm();
    load();
  };

  load();
}
