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
  scrollTopNow();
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
  if (!nav.contains(e.target) || e.target.closest('.nav-links a, .nav-links button:not(#theme-toggle)')) setNavOpen(false);
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') setNavOpen(false); });
window.addEventListener('resize', () => { if (window.innerWidth > 768) setNavOpen(false); });

/* Tlačítko Zpět/Vpřed v prohlížeči */
window.onpopstate = () => { scrollTopNow(); render(); };

/* ── Hlavní render funkce ───────────────────────────────────── */
function render() {
  if (typeof _spotTimer !== 'undefined') clearInterval(_spotTimer);
  setNavOpen(false);
  const p = location.pathname;
  document.querySelectorAll('.nav-links a[data-link]').forEach(a => {
    const h = a.getAttribute('href');
    const on = h === '/' ? p === '/' : p === h || p.startsWith(h + '/');
    if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
  });

  if (p === '/') viewHome();
  else if (p === '/stops') viewStops();
  else if (p.startsWith('/stops/')) viewStopDetail(p.split('/')[2]);
  else           view404();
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

/* Načtení názvu týmu a členů z databáze do patičky */
async function loadTeamFooter() {
  const el = $('#team-info');
  if (!el) return;
  try {
    const res = await api('/api/v1/team');
    if (!res.ok) return;
    const data = await res.json();
    const members = Array.isArray(data.members) ? data.members.join(', ') : '';
    el.textContent = members
      ? `Tým ${data.teamName}: ${members}`
      : `Tým ${data.teamName}`;
  } catch { /* server nedostupný */ }
}

/* Spuštění při načtení stránky */
render();
loadTeamFooter();
