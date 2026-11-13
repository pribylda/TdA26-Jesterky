/* ══════════════════════════════════════════
   views/dashboard.js – správa kurzů (lektor)
   ══════════════════════════════════════════ */

async function viewDashboard() {
  // Ověř přihlášení
  let me;
  try { me = await (await api('/api/me')).json(); } catch { me = {}; }
  if (!me.loggedIn) { go('/login'); return; }

  $('#app').innerHTML = `
    <div class="section">
      <h2 class="section-title">
        <img src="/static/assets/TdA _ Icons/vector/vector-black/activities-black.svg" alt="">
        Dashboard – správa kurzů
      </h2>
      <p class="section-subtitle">Přidávejte, upravujte a mažte kurzy.</p>

      <!-- Formulář pro přidání kurzu -->
      <div class="card" style="margin-bottom:1.5rem;gap:.8rem">
        <h3 style="font-size:1rem">Přidat nový kurz</h3>
        <input id="new-name" class="form-input" placeholder="Název kurzu">
        <textarea id="new-desc" class="form-input" placeholder="Popis kurzu"
                  rows="3" style="resize:vertical"></textarea>
        <button class="btn-blue" id="btn-add" style="width:fit-content">
          + Přidat kurz
        </button>
      </div>

      <!-- Seznam existujících kurzů -->
      <div class="courses-grid" id="dash-list">
        <div class="empty">Načítám…</div>
      </div>
    </div>`;

  const load = async () => {
    const cs  = await (await api('/api/courses')).json();
    const el  = $('#dash-list');
    if (!el) return;

    if (!cs.length) {
      el.innerHTML = '<div class="empty">Zatím žádné kurzy.</div>';
      return;
    }

    el.innerHTML = cs.map(c => `
      <div class="card">
        <div class="card-header"><h3>${c.name}</h3></div>
        <p>${c.description || 'Bez popisu.'}</p>
        <div class="card-footer">
          <span>🕐 ${formatDate(c.updatedAt)}</span>
          <span style="display:flex;gap:.5rem">
            <button class="btn-blue"
                    onclick="_editCourse('${c.uuid}','${encodeURIComponent(c.name)}','${encodeURIComponent(c.description || '')}')">
              Upravit
            </button>
            <button class="btn-danger" onclick="_deleteCourse('${c.uuid}')">
              Smazat
            </button>
          </span>
        </div>
      </div>`).join('');
  };

  // Přidání kurzu
  $('#btn-add').onclick = async () => {
    const name = $('#new-name').value.trim();
    if (!name) return;
    await api('/api/courses', {
      method: 'POST',
      body: { name, description: $('#new-desc').value },
    });
    $('#new-name').value = $('#new-desc').value = '';
    load();
  };

  // Smazání (globální funkce – volaná z inline onclick)
  window._deleteCourse = async uuid => {
    if (!confirm('Opravdu smazat kurz?')) return;
    await api('/api/courses/' + uuid, { method: 'DELETE' });
    load();
  };

  // Úprava (globální funkce – volaná z inline onclick)
  window._editCourse = async (uuid, encName, encDesc) => {
    const name = prompt('Nový název:', decodeURIComponent(encName));
    if (!name) return;
    const description = prompt('Nový popis:', decodeURIComponent(encDesc)) || '';
    await api('/api/courses/' + uuid, { method: 'PUT', body: { name, description } });
    load();
  };

  load();
}

