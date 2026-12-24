/* ══════════════════════════════════════════
   views/home.js – domovská stránka (kurzy na prvním místě)
   ══════════════════════════════════════════ */

let _spotTimer = null;

function viewHome() {
  clearInterval(_spotTimer);
  $('#app').innerHTML = `
    <div class="scroll-progress" id="scroll-progress" aria-hidden="true"><i></i></div>
    <!-- Hero: hledání kurzů je hlavní akce -->
    <section class="hero hero-split">
      <div class="hero-bg" aria-hidden="true"><i></i><i></i><i></i></div>
      <div class="hero-text">
        <img class="hero-logo" src="/static/assets/TdA _ Logo/SVG/Think-different-Academy_LOGO_oficialni-bile.svg"
             alt="Think different Academy">
        <h1>Mysli jinak.<br>Uč se lépe.</h1>
        <p>Vzdělávací platforma Think different Academy – kurzy, kvízy a studijní materiály na jednom místě.</p>

        <form class="hero-search" id="hero-search" role="search">
          <input id="hero-q" type="search" placeholder="Co se chcete naučit?" autocomplete="off" aria-label="Hledat kurz">
          <button class="btn btn-primary" type="submit">
            <img src="/static/assets/TdA _ Icons/vector/vector-black/t-think-black.svg" alt="">
            Hledat kurz
          </button>
        </form>
        <div class="chip-row hero-chips" id="hero-chips" aria-label="Rychlý výběr"></div>
        <p id="api-health" aria-live="polite" style="margin-top:0.75rem;font-size:0.9rem;opacity:0.9;"></p>
      </div>

      <aside class="spotlight" id="spotlight" aria-live="polite" aria-label="Doporučený kurz">
        <div class="spot-skeleton skeleton"></div>
      </aside>
    </section>

    <!-- Čísla -->
    <div class="statbar" id="statbar">
      <div class="stat"><strong data-k="courses">0</strong><span>Kurzů v nabídce</span></div>
      <div class="stat"><strong data-k="open">0</strong><span>Otevřených kurzů</span></div>
      <div class="stat"><strong data-k="subjects">0</strong><span>Předmětů</span></div>
      <div class="stat"><strong data-k="langs">0</strong><span>Jazyků kurzů</span></div>
    </div>


    <!-- Jak to funguje: kroky se přepínají při scrollu -->
    <section class="section how" id="how">
      <div class="how-side">
        <h2 class="section-title">Jak to funguje</h2>
        <p class="section-subtitle">Čtyři kroky od zvědavosti ke znalosti.</p>
        <div class="how-track" aria-hidden="true"><i id="how-fill"></i></div>
      </div>
      <ol class="how-steps">
        <li class="how-step" data-n="1">
          <span class="how-num">1</span>
          <h3>Najděte kurz</h3>
          <p>Vyhledávejte podle názvu, předmětu, obtížnosti nebo jazyka. Registrovat se nemusíte.</p>
        </li>
        <li class="how-step" data-n="2">
          <span class="how-num">2</span>
          <h3>Učte se po svém</h3>
          <p>Studijní materiály, odkazy a soubory jsou u každého kurzu přehledně na jednom místě.</p>
        </li>
        <li class="how-step" data-n="3">
          <span class="how-num">3</span>
          <h3>Ověřte si znalosti</h3>
          <p>Kvízy s okamžitým vyhodnocením ukážou, co už umíte a co si ještě zopakovat.</p>
        </li>
        <li class="how-step" data-n="4">
          <span class="how-num">4</span>
          <h3>Sledujte novinky</h3>
          <p>Informační kanál kurzu se aktualizuje živě, takže vám nic neunikne.</p>
        </li>
      </ol>
    </section>

    <!-- Kurzy -->
    <div class="section">
      <div class="section-head">
        <div>
          <h2 class="section-title">
            <img src="/static/assets/TdA _ Icons/vector/vector-black/t-idea-black.svg" alt="">
            Nejnovější kurzy
          </h2>
          <p class="section-subtitle">Vyberte si kurz a začněte se učit ještě dnes.</p>
        </div>
        <a class="link-more" href="/courses" data-link>Zobrazit všechny kurzy &rsaquo;</a>
      </div>
      <div class="chip-row" id="home-subjects" role="group" aria-label="Předmět"></div>
      <div class="courses-grid" id="home-courses">
        ${'<div class="card skeleton sk-card"></div>'.repeat(3)}
      </div>
    </div>


    <!-- Úrovně -->
    <section class="section">
      <h2 class="section-title">
        <img src="/static/assets/TdA _ Icons/vector/vector-black/t-play-black.svg" alt="">
        Vyberte si svou úroveň
      </h2>
      <p class="section-subtitle">Od prvních krůčků po extrémní výzvy.</p>
      <div class="level-grid" id="levels"></div>
    </section>

    <!-- Předměty -->
    <section class="section subj-section">
      <h2 class="section-title">
        <img src="/static/assets/TdA _ Icons/vector/vector-black/t-think-black.svg" alt="">
        Procházet podle předmětu
      </h2>
      <p class="section-subtitle">Klikněte na téma a uvidíte všechny jeho kurzy.</p>
      <div class="subj-grid" id="subjects-grid"></div>
    </section>

    <!-- Brzy se uzavírají: vodorovný pás -->
    <section class="rail-section">
      <div class="section rail-head">
        <h2 class="section-title">
          <img src="/static/assets/TdA _ Icons/vector/vector-black/t-idea-black.svg" alt="">
          Brzy se uzavírají
        </h2>
        <p class="section-subtitle">Tyhle kurzy mají nejbližší termín. Posouvejte do strany.</p>
      </div>
      <div class="rail-wrap">
        <button type="button" class="rail-arrow prev" aria-label="Předchozí kurzy"><span aria-hidden="true">&lsaquo;</span></button>
        <div class="rail" id="rail" tabindex="0" aria-label="Brzy se uzavírají"></div>
        <button type="button" class="rail-arrow next" aria-label="Další kurzy"><span aria-hidden="true">&rsaquo;</span></button>
      </div>
    </section>

    <!-- O nás (text z brandmanuálu) -->
    <div class="about-band reveal">
      <p>Think different Academy je nezisková organizace zaměřená na rozvoj kritického
         a kreativního myšlení studentů i široké veřejnosti. Učení u nás probíhá bez úmorného
         pročítání odborných textů – moderně a interaktivně.</p>
    </div>

    <!-- Lektoři: nenápadný pruh až na konci -->
    <div class="lecturer-band reveal">
      <div>
        <strong>Jste lektor?</strong>
        <span>Vytvářejte kurzy, přidávejte materiály a kvízy a sdílejte novinky se studenty.</span>
      </div>
      <a class="btn btn-ghost" href="/login" data-link>Přihlášení pro lektory</a>
    </div>

    <!-- Závěrečná výzva -->
    <section class="final-cta reveal">
      <h2>Připraveni myslet jinak?</h2>
      <p>Vyberte si první kurz a začněte ještě dnes. Bez registrace, zdarma.</p>
      <div class="hero-actions">
        <a class="btn btn-primary" href="/courses" data-link>Prozkoumat kurzy</a>
        <a class="btn btn-outline" href="/faq" data-link>Časté dotazy</a>
      </div>
    </section>
    <button type="button" class="to-top" id="to-top" aria-label="Nahoru" hidden>↑</button>`;

  $('#hero-search').addEventListener('submit', e => {
    e.preventDefault();
    const q = $('#hero-q').value.trim();
    go('/courses' + (q ? '?q=' + encodeURIComponent(q) : ''));
  });
  observeReveal();
  _initHomeScroll();
  _loadHealthStatus();
  _loadHomeCourses();
}

async function _loadHealthStatus() {
  const el = $('#api-health');
  if (!el) return;
  try {
    const data = await (await api('/api/v1/health')).json();
    if (!$('#api-health')) return;
    el.textContent = `Status: ${String(data.status || '').toUpperCase()}`;
  } catch {
    if ($('#api-health')) $('#api-health').textContent = 'Status: ERROR';
  }
}

async function _loadHomeCourses() {
  let cs;
  try { cs = await (await api('/api/courses')).json(); }
  catch {
    const g = $('#home-courses');
    if (g) g.innerHTML = '<div class="empty">Nepodařilo se načíst kurzy.</div>';
    return;
  }
  if (!$('#home-courses')) return;   // uživatel mezitím odešel

  /* ── Čísla ── */
  const open     = cs.filter(c => !isCourseClosed(c.closedAt));
  const subjects = [...new Set(cs.map(c => c.subject).filter(Boolean))].sort((a, b) => subjectOrder(a) - subjectOrder(b));
  const langs    = new Set(cs.map(c => c.language).filter(Boolean));
  const stats = { courses: cs.length, open: open.length, subjects: subjects.length, langs: langs.size };
  document.querySelectorAll('#statbar [data-k]').forEach(el => countUp(el, stats[el.dataset.k]));

  /* ── Rychlý výběr předmětů v hero ── */
  $('#hero-chips').innerHTML = subjects.slice(0, 6).map(s =>
    `<a class="chip" href="/courses?subject=${encodeURIComponent(s)}" data-link>${esc(s)}</a>`).join('');

  /* ── Doporučený kurz (rotuje, pozastaví se při najetí myší) ── */
  const picks = (open.length ? open : cs).slice(0, 4);
  _renderSpotlight(picks);
  _renderHomeExtras(cs, open, subjects);

  /* ── Mřížka s filtrem předmětů ── */
  const grid = $('#home-courses');
  if (!cs.length) {
    grid.innerHTML = `
      <div class="empty">
        <img src="/static/assets/TdA _ Icons/vector/vector-black/duck-black.svg" alt="">
        Zatím žádné kurzy. Lektor je brzy přidá.
      </div>`;
    return;
  }
  let active = '';
  const draw = () => {
    const list = (active ? cs.filter(c => c.subject === active) : cs).slice(0, 6);
    grid.innerHTML = list.map(courseCardHtml).join('');
    observeReveal(grid);
  };
  const chips = $('#home-subjects');
  chips.innerHTML = `<button type="button" class="chip is-on" data-s="">Vše</button>` +
    subjects.map(s => `<button type="button" class="chip" data-s="${esc(s)}">${esc(s)}</button>`).join('');
  chips.addEventListener('click', e => {
    const b = e.target.closest('.chip'); if (!b) return;
    active = b.dataset.s;
    chips.querySelectorAll('.chip').forEach(x => x.classList.toggle('is-on', x === b));
    draw();
  });
  draw();
}

function _renderSpotlight(picks) {
  const box = $('#spotlight');
  if (!box || !picks.length) { if (box) box.hidden = true; return; }
  let idx = 0;
  const show = i => {
    idx = (i + picks.length) % picks.length;
    const c = picks[idx];
    box.innerHTML = `
      <span class="spot-label">Doporučený kurz</span>
      <div class="spot-body spot-fade" data-href="/courses/${esc(c.uuid)}">
        ${courseThumbHtml(c)}
        <h3 translate="no">${esc(c.name)}</h3>
        <p${c.description ? ' translate="no"' : ''}>${esc(c.description) || 'Bez popisu.'}</p>
        <div class="meta-tags">${diffBadge(c.difficulty)}${ratingBadge(c)}</div>
        <a class="btn btn-primary" href="/courses/${esc(c.uuid)}" data-link>Otevřít kurz &rsaquo;</a>
      </div>
      <div class="spot-dots">
        ${picks.map((_, k) => `<button type="button" class="${k === idx ? 'is-on' : ''}" data-i="${k}" aria-label="Zobrazit kurz ${k + 1}"></button>`).join('')}
      </div>`;
  };
  box.addEventListener('click', e => {
    const d = e.target.closest('.spot-dots button'); if (d) show(Number(d.dataset.i));
  });
  show(0);
  if (picks.length > 1 && !prefersReducedMotion()) {
    let paused = false;
    box.addEventListener('mouseenter', () => { paused = true; });
    box.addEventListener('mouseleave', () => { paused = false; });
    box.addEventListener('focusin',    () => { paused = true; });
    box.addEventListener('focusout',   () => { paused = false; });
    _spotTimer = setInterval(() => {
      if (!document.body.contains(box)) { clearInterval(_spotTimer); return; }
      if (!paused) show(idx + 1);
    }, 5500);
  }
}

/* ── Efekty při scrollu: ukazatel, paralaxa, kroky, tlačítko nahoru ── */
function _initHomeScroll() {
  const bar = $('#scroll-progress i'), bg = document.querySelector('.hero-bg'), top = $('#to-top');
  const reduce = prefersReducedMotion();
  let ticking = false;
  const onScroll = () => {
    if (ticking) return; ticking = true;
    requestAnimationFrame(() => {
      ticking = false;
      if (!document.body.contains(bar)) { window.removeEventListener('scroll', onScroll); return; }
      const y = window.scrollY, max = document.documentElement.scrollHeight - innerHeight;
      bar.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
      if (bg && !reduce) bg.style.transform = `translateY(${y * .25}px)`;
      if (top) top.hidden = y < 700;
    });
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  top.addEventListener('click', () => window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }));

  /* Kroky „Jak to funguje“ – aktivní podle pozice při scrollu */
  const steps = [...document.querySelectorAll('.how-step')], fill = $('#how-fill');
  const setActive = n => {
    steps.forEach((s, k) => { s.classList.toggle('is-active', k === n); s.classList.toggle('is-done', k < n); });
    if (fill) fill.style.transform = `scaleY(${(n + 1) / steps.length})`;
  };
  setActive(0);
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) setActive(steps.indexOf(e.target));
    }), { rootMargin: '-45% 0px -45% 0px' });
    steps.forEach(s => io.observe(s));
  }
}

/* ── Úrovně, předměty a pás „brzy se uzavírají“ ── */
function _renderHomeExtras(cs, open, subjects) {
  const lv = $('#levels');
  if (lv) {
    const order = ['beginner', 'easy', 'medium', 'hard', 'extreme'];
    lv.innerHTML = order.map((d, i) => {
      const n = cs.filter(c => c.difficulty === d).length;
      return `<a class="level-tile reveal" style="--i:${i}" href="/courses?difficulty=${d}" data-link>
        ${DIFF_ICONS[d] ? `<img src="${DIFF_ICONS[d]}" alt="">` : ''}
        <strong>${DIFF_LABEL[d]}</strong>
        <span>Kurzů: ${n}</span>
      </a>`;
    }).join('');
  }
  const sg = $('#subjects-grid');
  if (sg) {
    sg.innerHTML = subjects.map((s, i) => {
      const n = cs.filter(c => c.subject === s).length;
      return `<a class="subj-tile reveal" style="--i:${Math.min(i, 8)}" href="/courses?subject=${encodeURIComponent(s)}" data-link>
        <strong>${esc(s)}</strong><span>Kurzů: ${n}</span><b aria-hidden="true">&rarr;</b>
      </a>`;
    }).join('');
  }
  const rail = $('#rail');
  if (rail) {
    const soon = open.filter(c => c.closedAt).sort((a, b) => String(a.closedAt).localeCompare(String(b.closedAt))).slice(0, 8);
    rail.innerHTML = (soon.length ? soon : open.slice(0, 8)).map(courseCardHtml).join('');
    rail.querySelectorAll('.reveal').forEach(el => el.classList.add('in'));
    mountLoopRail(rail);
  }
  observeReveal();
}

/* Nekonečný vodorovný pás: kurzy se opakují dokola, šipky vlevo/vpravo posouvají o jednu kartu.
   Princip: seznam kurzů se zkopíruje před i za původní sadu; jakmile se pás dostane mimo
   prostřední sadu, nepozorovaně se přesune o šířku jedné sady zpět (obsah je stejný). */
function mountLoopRail(rail) {
  const wrap = rail.parentElement;
  const prev = wrap.querySelector('.rail-arrow.prev'), next = wrap.querySelector('.rail-arrow.next');
  const cards = [...rail.children];
  const n = cards.length;
  const reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  const smooth = reduce ? 'auto' : 'smooth';
  const step = () => (cards[1] ? cards[1].offsetLeft - cards[0].offsetLeft : cards[0].offsetWidth);

  if (!n || rail.scrollWidth <= rail.clientWidth + 1) { prev.hidden = next.hidden = true; return; }

  let loop = n >= 2 && step() * n > rail.clientWidth;
  let W = step() * n, moving = false, timer;

  if (loop) {
    const copy = () => cards.map(c => {
      const k = c.cloneNode(true);
      k.setAttribute('aria-hidden', 'true');
      k.querySelectorAll('a, button').forEach(x => { x.tabIndex = -1; });
      return k;
    });
    rail.prepend(...copy());
    rail.append(...copy());
    rail.scrollTo({ left: W, behavior: 'instant' });
  }

  /* Udržuje pás v prostřední sadě – posun o šířku sady není vidět */
  const wrapNow = () => {
    if (!loop) return;
    const sl = rail.scrollLeft;
    if (sl < W) rail.scrollTo({ left: sl + W, behavior: 'instant' });
    else if (sl >= 2 * W) rail.scrollTo({ left: sl - W, behavior: 'instant' });
  };
  rail.addEventListener('scroll', () => { if (!moving) wrapNow(); }, { passive: true });

  const move = dir => {
    if (loop) { wrapNow(); moving = true; }
    rail.scrollBy({ left: dir * step(), behavior: smooth });
    clearTimeout(timer);
    timer = setTimeout(() => { moving = false; wrapNow(); }, reduce ? 50 : 500);
  };
  prev.addEventListener('click', () => move(-1));
  next.addEventListener('click', () => move(1));

  const onResize = () => {
    if (!rail.isConnected) { window.removeEventListener('resize', onResize); return; }
    if (loop) {
      const rel = rail.scrollLeft - W;
      W = step() * n;
      rail.scrollTo({ left: W + rel, behavior: 'instant' });
    }
  };
  window.addEventListener('resize', onResize);
}
