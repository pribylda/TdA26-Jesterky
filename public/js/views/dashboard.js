/* ══════════════════════════════════════════
   views/dashboard.js – přehled kurzů lektora
   (úprava kurzu se otevře v okně nad seznamem, viz dashboardCourse.js)
   ══════════════════════════════════════════ */

/** Znovu načte seznam kurzů v dashboardu (volá okno úprav po uložení). */
let dashReload = null;

/** openUuid = kurz, jehož okno úprav se má otevřít nad seznamem (adresa /dashboard/courses/:uuid). */
async function viewDashboard(openUuid) {
  removeCourseModal();
  dashReload = null;
  // Ověř přihlášení (server nepřihlášeného přesměruje také, tohle hlídá SPA navigaci)
  let me;
  try { me = await (await api('/api/me')).json(); } catch { me = {}; }
  if (!me.loggedIn) { history.replaceState({}, '', '/login'); render(); return; }

  $('#app').innerHTML = `
    <div class="section">
      <div class="dash-head">
        <h2 class="section-title">
          <img src="/static/assets/TdA _ Icons/vector/vector-black/activities-black.svg" alt="">
          Dashboard – správa kurzů
        </h2>
        <a class="btn-blue" href="/dashboard/new" data-link>+ Přidat kurz</a>
      </div>
      <p class="section-subtitle">Přihlášen jako lektor <strong translate="no">${esc(me.username)}</strong>.
        Můžete spravovat a upravovat pouze kurzy, které jste sami vytvořili.</p>

      <div class="dash-list" id="dash-list"><div class="empty">Načítám…</div></div>
    </div>`;

  let courses = [];
  const isMyCourse = c => (c.authorId && c.authorId === me.uuid) || (c.teacher === me.username);

  const load = async () => {
    const r = await api('/api/courses');
    courses = (await r.json()).filter(isMyCourse);   // lektor vidí jen své kurzy
    const el = $('#dash-list');
    if (!el) return;
    if (!courses.length) { el.innerHTML = '<div class="empty">Zatím nemáte žádné vlastní kurzy.</div>'; return; }

    el.innerHTML = courses.map(c => {
      const mine = isMyCourse(c);
      const actions = mine
        ? `<a class="btn-blue" href="/dashboard/courses/${esc(c.uuid)}" data-link>Upravit</a>
           <button class="btn-danger" data-del="${esc(c.uuid)}">Smazat</button>`
        : `<a class="btn-blue" href="/courses/${esc(c.uuid)}" data-link>Zobrazit detail</a>`;

      return `
        <div class="dash-row${mine ? '' : ' dash-row-other'}">
          <div class="dash-row-main">
            <h3 translate="no">${esc(c.name)}</h3>
            <div class="meta-tags">
              ${mine ? '<span class="tag-active">⭐ Můj kurz</span>' : `<span class="tag-teacher">👤 ${c.teacher ? `<span translate="no">${esc(c.teacher)}</span>` : 'Neznámý lektor'}</span>`}
              ${diffBadge(c.difficulty)}
              ${c.subject ? `<span class="tag-subject">📚 ${esc(c.subject)}</span>` : ''}
              ${courseLangBadge(c.language)}
              ${courseStatusBadge(c.closedAt)}
            </div>
          </div>
          <span class="dash-row-actions">${actions}</span>
        </div>`;
    }).join('');
  };

  dashReload = load;

  // Smazání kurzu
  $('#dash-list').addEventListener('click', async e => {
    const dl = e.target.closest('[data-del]');
    if (!dl) return;
    const c = courses.find(x => x.uuid === dl.dataset.del);
    if (!c || !isMyCourse(c)) return;
    if (!confirm(`Opravdu smazat kurz "${c.name}"?`)) return;
    const r = await api('/api/courses/' + encodeURIComponent(c.uuid), { method: 'DELETE' });
    if (r.status === 401) return go('/login');
    if (r.status === 403) { alert('Nemáte oprávnění smazat tento kurz.'); return; }
    load();
  });

  load();
  if (openUuid) openCourseModal(openUuid, me);
}

/** Stránka pro vytvoření nového kurzu; po uložení se otevře jeho stránka úprav (materiály, kvízy…). */
async function viewDashboardNew() {
  let me;
  try { me = await (await api('/api/me')).json(); } catch { me = {}; }
  if (!me.loggedIn) { history.replaceState({}, '', '/login'); render(); return; }

  $('#app').innerHTML = `
    <div class="section">
      <a class="back-link" href="/dashboard" data-link>&larr; Zpět na správu kurzů</a>
      <h2 class="section-title" style="margin-top:1rem">Přidat nový kurz</h2>
      <p class="section-subtitle">Po vytvoření kurzu do něj můžete přidat materiály a kvízy.</p>
      ${courseFormHtml(me, null)}
    </div>`;
  bindCourseForm(null, c => go('/dashboard/courses/' + encodeURIComponent(c.uuid)));
  $('#f-name').focus();
}
