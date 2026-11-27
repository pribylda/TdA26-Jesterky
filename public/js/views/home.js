/* ══════════════════════════════════════════
   views/home.js – domovská stránka
   ══════════════════════════════════════════ */

function viewHome() {
  $('#app').innerHTML = `
    <!-- Hero -->
    <section class="hero">
      <img class="hero-logo"
           src="/static/assets/TdA _ Logo/SVG/Think-different-Academy_LOGO_oficialni-bile.svg"
           alt="Think different Academy">
      <h1>Mysli jinak.<br>Uč se lépe.</h1>
      <p>Vzdělávací platforma Think different Academy – kurzy, kvízy a studijní materiály na jednom místě.</p>
      <div class="hero-actions">
        <a class="btn btn-primary" href="/courses" data-link>
          <img src="/static/assets/TdA _ Icons/vector/vector-black/t-think-black.svg"
               style="height:18px" alt="">
          Prozkoumat kurzy
        </a>
        <a class="btn btn-outline" href="/login" data-link>Přihlásit se jako lektor</a>
      </div>
    </section>

    <!-- O nás (text z brandmanuálu) -->
    <div class="stats about">
      <p>Think different Academy je nezisková organizace zaměřená na rozvoj kritického
         a kreativního myšlení studentů i široké veřejnosti. Učení u nás probíhá bez úmorného
         pročítání odborných textů – moderně a interaktivně.</p>
    </div>

    <!-- Výběr kurzů -->
    <div class="section">
      <h2 class="section-title">
        <img src="/static/assets/TdA _ Icons/vector/vector-black/t-idea-black.svg" alt="">
        Nejnovější kurzy
      </h2>
      <p class="section-subtitle">Vyberte si kurz a začněte se učit ještě dnes.</p>
      <div class="courses-grid" id="home-courses">
        <div class="empty">
          <img src="/static/assets/TdA _ Icons/vector/vector-black/t-think-black.svg" alt="">
          Načítám kurzy…
        </div>
      </div>
    </div>`;

  _loadHomeCourses();
}

async function _loadHomeCourses() {
  try {
    const cs   = await (await api('/api/courses')).json();
    const grid = $('#home-courses');
    if (!grid) return;

    if (!cs.length) {
      grid.innerHTML = `
        <div class="empty">
          <img src="/static/assets/TdA _ Icons/vector/vector-black/duck-black.svg" alt="">
          Zatím žádné kurzy. Lektor je brzy přidá.
        </div>`;
      return;
    }

    grid.innerHTML = cs.slice(0, 6).map(c => `
      <div class="card" data-href="/courses/${esc(c.uuid)}">
        ${courseThumbHtml(c)}
        <div class="card-header">
          <h3>${esc(c.name)}</h3>
          ${diffBadge(c.difficulty)}
        </div>
        <p>${esc(c.description) || 'Bez popisu.'}</p>
        <div class="meta-tags">
          ${c.subject  ? `<span class="tag-subject">📚 ${esc(c.subject)}</span>` : ''}
          ${c.teacher  ? `<span class="tag-teacher">👤 ${esc(c.teacher)}</span>` : ''}
          ${courseLangBadge(c.language)}
          ${courseStatusBadge(c.closedAt)}
          ${ratingBadge(c)}
        </div>
        <div class="card-footer">
          <span>🕐 ${formatDate(c.createdAt)}</span>
          <a href="/courses/${esc(c.uuid)}" data-link>Detail &rsaquo;</a>
        </div>
      </div>`).join('');
  } catch {
    const grid = $('#home-courses');
    if (grid) grid.innerHTML = '<div class="empty">Nepodařilo se načíst kurzy.</div>';
  }
}

