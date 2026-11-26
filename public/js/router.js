/* ══════════════════════════════════════════
   router.js – SPA router, navigace, render
   ══════════════════════════════════════════ */

/** Zkrácený querySelector */
const $ = s => document.querySelector(s);

/** Navigace na zadanou cestu bez přenačtení stránky */
function go(path) {
  history.pushState({}, '', path);
  render();
}

/* SPA navigace: kliknutí na [data-link] odkaz nebo na kartu s [data-href] */
document.addEventListener('click', e => {
  const a = e.target.closest('a[data-link]');
  if (a) { e.preventDefault(); go(a.getAttribute('href')); return; }
  const card = e.target.closest('[data-href]');
  if (card && !e.target.closest('a, button')) go(card.dataset.href);
});

/* Tlačítko Zpět/Vpřed v prohlížeči */
window.onpopstate = render;

/* ── Navigační lišta ────────────────────────────────────────── */
async function updateNav() {
  try {
    const me    = await (await api('/api/me')).json();
    const authEl = $('#nav-auth');
    if (!authEl) return;

    if (me.loggedIn) {
      authEl.innerHTML = `
        <a href="/dashboard" data-link class="nav-dashboard">Dashboard</a>
        <button class="btn-login" id="btn-logout" style="margin-left:.5rem">Odhlásit</button>`;
      $('#btn-logout').onclick = async () => {
        await api('/api/logout', { method: 'POST' });
        go('/');
      };
    } else {
      authEl.innerHTML = `
        <a class="btn-login" href="/login" data-link>Přihlásit se</a>`;
    }
  } catch { /* server nedostupný – necháme výchozí stav */ }
}

/* ── Hlavní render funkce ───────────────────────────────────── */
async function render() {
  stopFeed();          // zavře SSE spojení předchozí stránky
  updateNav();
  const p = location.pathname;

  if      (p === '/')               viewHome();
  else if (p === '/courses')        viewCourses();
  else if (p.startsWith('/courses/')) viewCourseDetail(p.split('/')[2]);
  else if (p === '/login')          viewLogin();
  else if (p === '/register')       viewRegister();
  else if (p === '/faq')            viewFaq();
  else if (p === '/dashboard')      viewDashboard();
  else if (p.startsWith('/dashboard/courses/')) viewDashboardCourse(p.split('/')[3]);
  else                              view404();
}

/* ── 404 ────────────────────────────────────────────────────── */
function view404() {
  $('#app').innerHTML = `
    <div class="section" style="text-align:center;padding:5rem 2rem">
      <img src="/static/assets/TdA _ Icons/vector/vector-black/x-black.svg"
           style="height:64px;opacity:.3;margin-bottom:1rem" alt="">
      <h2 style="font-size:2rem;margin-bottom:.5rem">404</h2>
      <p style="color:var(--text-muted);margin-bottom:1.5rem">Stránka nenalezena.</p>
      <a class="btn btn-primary" href="/" data-link
         style="background:var(--blue);color:#fff;border:none;display:inline-flex">
        Zpět domů
      </a>
    </div>`;
}

/* Změna jazyka → stránka se vykreslí znovu (formát dat, čísel, FAQ) */
document.addEventListener('i18n:change', render);

/* Spuštění při načtení stránky */
render();

