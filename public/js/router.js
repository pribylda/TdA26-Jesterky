/* ══════════════════════════════════════════
   router.js – SPA router, navigace, render
   ══════════════════════════════════════════ */

/** Zkrácený querySelector */
const $ = s => document.querySelector(s);

/** Navigace na zadanou cestu bez přenačtení stránky */
function go(path) {
  history.pushState({}, '', path);
  scrollTopNow();
  render();
  scrollTopNow();   // po vykreslení znovu (html má smooth scroll, proto „instant“)
}

/** Okamžitě skočí na začátek stránky (bez animace) */
function scrollTopNow() {
  window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
}

/* SPA navigace: kliknutí na [data-link] odkaz nebo na kartu s [data-href] */
document.addEventListener('click', e => {
  const a = e.target.closest('a[data-link]');
  if (a) { e.preventDefault(); go(a.getAttribute('href')); return; }
  const card = e.target.closest('[data-href]');
  if (card && !e.target.closest('a, button')) go(card.dataset.href);
});

/* ── Mobilní menu (hamburger) ───────────────────────────────── */
function setNavOpen(open) {
  const nav = document.querySelector('nav'), btn = $('#nav-toggle');
  if (!nav || !btn) return;
  nav.classList.toggle('nav-open', open);
  btn.setAttribute('aria-expanded', open ? 'true' : 'false');
}
document.addEventListener('click', e => {
  const nav = document.querySelector('nav');
  if (!nav) return;
  if (e.target.closest('#nav-toggle')) { setNavOpen(!nav.classList.contains('nav-open')); return; }
  // kliknutí na odkaz / tlačítko v menu nebo mimo menu ho zavře (přepínač motivu menu nezavře)
  if (!nav.contains(e.target) || e.target.closest('.nav-links a, .nav-links button:not(#theme-toggle)')) setNavOpen(false);
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') setNavOpen(false); });
window.addEventListener('resize', () => { if (window.innerWidth > 768) setNavOpen(false); });

/* Tlačítko Zpět/Vpřed v prohlížeči */
window.onpopstate = () => { scrollTopNow(); render(); };

/* ── Navigační lišta ────────────────────────────────────────── */
async function updateNav() {
  try {
    const me    = await (await api('/api/me')).json();
    const authEl = $('#nav-auth');
    if (!authEl) return;

    if (me.loggedIn) {
      authEl.innerHTML = `
        <a href="/dashboard" data-link class="nav-dashboard">Dashboard</a>
        <button class="btn-login" id="btn-logout" style="margin-left:.5rem">Odhlásit</button>
        <a href="/profile" data-link class="nav-profile" title="Můj profil" aria-label="Můj profil">
          ${avatarHtml(me, 'sm')}<span class="nav-profile-name" translate="no">${esc(me.displayName || me.username)}</span>
        </a>`;
      $('#btn-logout').onclick = async () => {
        await api('/api/logout', { method: 'POST' });
        go('/');
      };
    } else {
      authEl.innerHTML = `
        <a class="btn-login" href="/login" data-link>Přihlásit se jako lektor</a>`;
    }
  } catch { /* server nedostupný – necháme výchozí stav */ }
}

/* ── Hlavní render funkce ───────────────────────────────────── */
async function render() {
  stopFeed();          // zavře SSE spojení předchozí stránky
  setNavOpen(false);   // zavře mobilní menu
  removeCourseModal(); // zavře okno úprav kurzu (pokud je otevřené)
  updateNav();
  const p = location.pathname;
  document.querySelectorAll('.nav-links a[data-link]').forEach(a => {
    const h = a.getAttribute('href');
    const on = h === '/' ? p === '/' : p === h || p.startsWith(h + '/');
    if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
  });

  if      (p === '/')               viewHome();
  else if (p === '/courses')        viewCourses();
  else if (p.startsWith('/courses/')) viewCourseDetail(p.split('/')[2]);
  else if (p === '/login')          viewLogin();
  else if (p === '/register')       viewRegister();
  else if (p === '/faq')            viewFaq();
  else if (p === '/dashboard')      viewDashboard();
  else if (p === '/dashboard/new')  viewDashboardNew();
  else if (p === '/profile')        viewProfile();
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

