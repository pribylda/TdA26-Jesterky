/* ══════════════════════════════════════════
   views/courses.js – katalog kurzů (filtry v postranním panelu s počty a přehledem aktivních filtrů)
   ══════════════════════════════════════════ */

/* Víc hodnot jednoho filtru se v adrese i v dotazu na server zapisuje oddělené čárkou */
function splitList(v) { return v ? v.split(',').filter(Boolean) : []; }

function viewCourses() {
  const url = new URLSearchParams(location.search);
  const st = {
    q:          url.get('q') || '',
    subject:    splitList(url.get('subject')),
    difficulty: splitList(url.get('difficulty')),
    language:   splitList(url.get('language')),
    teacher:    splitList(url.get('teacher')),
    sort:       url.get('sort') || '',
    open: false, fav: false,
  };
  const DIFFS = ['beginner', 'easy', 'medium', 'hard', 'extreme'];

  $('#app').innerHTML = `
    <div class="section section-wide">
      <div class="section-head">
        <div>
          <h2 class="section-title">
            <img src="/static/assets/TdA _ Icons/vector/vector-black/t-think-black.svg" alt="">
            Všechny kurzy
          </h2>
          <p class="section-subtitle">Najděte kurz podle tématu, obtížnosti nebo jazyka.</p>
        </div>
        <div class="head-tools">
          <span class="result-count" id="result-count" role="status"></span>
          <button type="button" class="filter-toggle" id="f-toggle" aria-expanded="false" aria-controls="filter-panel">
            <span class="filter-toggle-icon" aria-hidden="true"><i></i><i></i><i></i></span>
            <span>Filtr</span>
            <span class="filter-badge" id="f-badge" hidden>0</span>
          </button>
          <select id="f-sort" class="filter-select sort-select" aria-label="Řazení">
            <option value="">Nejnovější</option>
            <option value="oldest">Nejstarší</option>
            <option value="rating">Od nejlépe hodnoceného</option>
            <option value="closedAt">Datum uzavření</option>
          </select>
          <div class="view-toggle" role="group" aria-label="Zobrazení">
            <button type="button" id="v-grid" aria-label="Mřížka" title="Mřížka">▦</button>
            <button type="button" id="v-list" aria-label="Seznam" title="Seznam">☰</button>
          </div>
        </div>
      </div>

      <div class="catalog-search" role="search">
        <input id="q" type="search" class="filter-search" value="${esc(st.q)}"
               placeholder="Hledat podle názvu…" aria-label="Hledat podle názvu" autocomplete="off">
      </div>

      <div class="catalog">
      <aside class="filter-panel" id="filter-panel" aria-label="Filtry">
        <div class="filter-head">
          <h3>Filtry</h3>
          <div class="filter-head-actions">
            <button type="button" class="filter-clear" id="f-reset" hidden>Vymazat vše</button>
            <button type="button" class="filter-close" id="f-close" aria-label="Zavřít filtry">✕</button>
          </div>
        </div>

        <div class="filter-quick opt-list">
          <button type="button" class="opt toggle open-filter" id="f-open" aria-pressed="false">
            <span class="opt-box" aria-hidden="true"></span><span class="opt-label">Jen otevřené kurzy</span>
          </button>
          <button type="button" class="opt toggle fav-filter" id="f-fav" aria-pressed="false">
            <span class="opt-box" aria-hidden="true"></span><span class="opt-label">Jen oblíbené</span>
          </button>
        </div>

        <details class="filter-section" open>
          <summary>Předmět</summary>
          <div class="opt-list" id="chips-subject" role="group" aria-label="Předmět"></div>
        </details>

        <details class="filter-section" open>
          <summary>Obtížnost</summary>
          <div class="opt-list" id="chips-diff" role="group" aria-label="Obtížnost"></div>
        </details>

        <details class="filter-section" open>
          <summary>Jazyk</summary>
          <div class="opt-list" id="chips-lang" role="group" aria-label="Jazyk"></div>
        </details>

        <details class="filter-section" open>
          <summary>Kantor</summary>
          <div class="opt-list" id="chips-teacher" role="group" aria-label="Kantor"></div>
        </details>

      </aside>

      <div class="catalog-main">
      <div class="active-filters" id="active-filters" aria-live="polite" hidden></div>
      <div class="courses-grid" id="course-list">
        ${'<div class="card skeleton sk-card"></div>'.repeat(3)}
      </div>
      </div>
      </div>
    </div>`;

  /* Přepínač mřížka / seznam (pamatuje si volbu) */
  const setView = v => {
    $('#course-list').classList.toggle('is-list', v === 'list');
    $('#v-grid').setAttribute('aria-pressed', v !== 'list');
    $('#v-list').setAttribute('aria-pressed', v === 'list');
    try { localStorage.setItem('tda_view', v); } catch {}
  };
  $('#v-grid').onclick = () => setView('grid');
  $('#v-list').onclick = () => setView('list');
  let saved = 'grid'; try { saved = localStorage.getItem('tda_view') || 'grid'; } catch {}
  setView(saved);

  $('#f-sort').value = st.sort;

  /* Přepíše adresu (sdílitelný odkaz), aniž by se stránka načetla znovu */
  const syncUrl = () => {
    const p = new URLSearchParams();
    ['q', 'subject', 'difficulty', 'language', 'teacher', 'sort'].forEach(k => { const v = [].concat(st[k]).join(','); if (v) p.set(k, v); });
    history.replaceState({}, '', location.pathname + (p.toString() ? '?' + p : ''));
  };

  const LANGS = (typeof I18N !== 'undefined' && I18N.LANGS) || [];
  const langName = c => { const l = LANGS.find(x => x.code === c); return l ? `${l.label} – ${l.name}` : c; };

  /* Přehled právě zapnutých filtrů nad výpisem – každý lze jedním klikem odebrat */
  const paintActive = () => {
    const items = [];   // [klíč, hodnota, popisek, nepřekládat?]
    if (st.q)    items.push(['q', '', `„${st.q}“`, true]);
    st.subject.forEach(v => items.push(['subject', v, v]));
    st.difficulty.forEach(v => items.push(['difficulty', v, DIFF_LABEL[v] || v]));
    st.language.forEach(v => items.push(['language', v, langName(v), true]));
    st.teacher.forEach(v => items.push(['teacher', v, v, true]));
    if (st.open) items.push(['open', '', 'Jen otevřené kurzy']);
    if (st.fav)  items.push(['fav', '', 'Jen oblíbené']);
    const box = $('#active-filters');
    box.hidden = !items.length;
    box.innerHTML = items.length
      ? '<span class="active-label">Aktivní filtry:</span>' + items.map(([k, v, label, raw]) =>
          `<button type="button" class="active-tag" data-k="${k}" data-v="${esc(v)}" aria-label="Odebrat filtr: ${esc(label)}"` + (raw ? ' translate="no"' : '') + `><span>${esc(label)}</span><span aria-hidden="true">✕</span></button>`).join('')
      : '';
  };

  const paintChips = () => {
    /* Prázdný výběr = zapnuta možnost „Všechny“; jinak jsou zapnuté všechny zaškrtnuté hodnoty */
    const mark = (sel, attr, arr) => document.querySelectorAll(sel + ' .opt').forEach(b => {
      const on = b.dataset[attr] === '' ? !arr.length : arr.includes(b.dataset[attr]);
      b.classList.toggle('is-on', on); b.setAttribute('aria-pressed', on);
    });
    mark('#chips-subject', 's', st.subject);
    mark('#chips-diff', 'd', st.difficulty);
    mark('#chips-lang', 'l', st.language);
    mark('#chips-teacher', 't', st.teacher);
    const any = st.q || st.subject.length || st.difficulty.length || st.language.length || st.teacher.length || st.sort || st.open || st.fav;
    $('#f-reset').hidden = !any;
    const activeCount = st.subject.length + st.difficulty.length + st.language.length + st.teacher.length + (st.open ? 1 : 0) + (st.fav ? 1 : 0);
    const badge = $('#f-badge');
    if (badge) { badge.hidden = !activeCount; badge.textContent = activeCount; }
    paintActive();
  };

  let seeded = false;
  const load = async () => {
    syncUrl(); paintChips();
    const params = new URLSearchParams();
    ['q', 'subject', 'teacher', 'difficulty', 'language', 'sort'].forEach(k => { const v = [].concat(st[k]).join(','); if (v) params.set(k, v); });

    let cs;
    try { cs = await (await api('/api/courses?' + params.toString())).json(); }
    catch {
      const e = $('#course-list');
      if (e) e.innerHTML = '<div class="empty">Nepodařilo se načíst kurzy.</div>';
      return;
    }
    if (!$('#course-list')) return;

    /* Možnosti filtrů s počty kurzů se naplní jednou z úplného seznamu */
    if (!seeded) {
      seeded = true;
      let all = cs;
      if (st.q || st.subject.length || st.difficulty.length || st.language.length || st.teacher.length) {
        try { all = await (await api('/api/courses')).json(); } catch { all = cs; }
      }
      const count = (key, v) => all.filter(c => c[key] === v).length;
      const opt = (attr, val, label, n, icon, raw) =>
        `<button type="button" class="opt${val === '' ? ' opt-all' : ''}" data-${attr}="${esc(val)}" aria-pressed="false">
           <span class="opt-box" aria-hidden="true"></span>${icon ? `<img src="${icon}" alt="">` : ''}<span class="opt-label"${raw ? ' translate="no"' : ''}>${esc(label)}</span><span class="opt-count">${n}</span>
         </button>`;

      const subs = [...new Set(all.map(c => c.subject).filter(Boolean))].sort((a, b) => subjectOrder(a) - subjectOrder(b));
      $('#chips-subject').innerHTML = opt('s', '', 'Všechny předměty', all.length) +
        subs.map(x => opt('s', x, x, count('subject', x))).join('');

      $('#chips-diff').innerHTML = opt('d', '', 'Jakákoliv obtížnost', all.length) +
        DIFFS.filter(d => count('difficulty', d)).map(d => opt('d', d, DIFF_LABEL[d], count('difficulty', d), DIFF_ICONS[d])).join('');

      const langs = LANGS.filter(l => count('language', l.code));
      $('#chips-lang').innerHTML = opt('l', '', 'Všechny jazyky', all.length) +
        langs.map(l => opt('l', l.code, langName(l.code), count('language', l.code), '', true)).join('');

      const teachers = [...new Set(all.map(c => c.teacher).filter(Boolean))].sort();
      $('#chips-teacher').innerHTML = opt('t', '', 'Všichni kantoři', all.length) +
        teachers.map(x => opt('t', x, x, count('teacher', x), '', true)).join('');
      paintChips();
    }

    let list = cs;
    if (st.open) list = list.filter(c => !isCourseClosed(c.closedAt));
    if (st.fav)  list = list.filter(c => favHas(c.uuid));

    const el = $('#course-list');
    $('#result-count').textContent = `Nalezeno kurzů: ${list.length}`;

    if (!list.length && st.fav) {
      el.innerHTML = `
        <div class="empty">
          <img src="/static/assets/TdA _ Icons/vector/vector-black/duck-black.svg" alt="">
          ${favList().length ? 'Žádný z oblíbených kurzů nevyhovuje zvoleným filtrům.'
                             : 'Zatím nemáte žádné oblíbené kurzy. Klikněte na ♡ u kurzu a najdete ho tady.'}
        </div>`;
      return;
    }
    if (!list.length) {
      el.innerHTML = `
        <div class="empty">
          <img src="/static/assets/TdA _ Icons/vector/vector-black/x-black.svg" alt="">
          Žádné kurzy nevyhovují zvoleným filtrům.
        </div>`;
      return;
    }
    el.innerHTML = list.map(courseCardHtml).join('');
    observeReveal(el);
  };

  /* Vyhledávání s krátkou prodlevou (méně dotazů při psaní) */
  let t;
  $('#q').addEventListener('input', e => { st.q = e.target.value.trim(); clearTimeout(t); t = setTimeout(load, 180); });
  /* Možnosti lze zaškrtnout víc najednou; „Všechny“ výběr té skupiny zruší */
  const pick = (box, attr, key) => $(box).addEventListener('click', e => {
    const b = e.target.closest('.opt'); if (!b) return;
    const v = b.dataset[attr];
    st[key] = v === '' ? [] : st[key].includes(v) ? st[key].filter(x => x !== v) : [...st[key], v];
    load();
  });
  pick('#chips-subject', 's', 'subject');
  pick('#chips-diff', 'd', 'difficulty');
  pick('#chips-lang', 'l', 'language');
  pick('#chips-teacher', 't', 'teacher');
  $('#f-sort').addEventListener('change', e => { st.sort = e.target.value; load(); });

  const openBtn = $('#f-open');
  openBtn.addEventListener('click', () => {
    st.open = !st.open; openBtn.setAttribute('aria-pressed', st.open); load();
  });
  const favBtn = $('#f-fav');
  favBtn.addEventListener('click', () => {
    st.fav = !st.fav; favBtn.setAttribute('aria-pressed', st.fav);
    load();
  });
  $('#f-reset').addEventListener('click', () => {
    Object.assign(st, { q: '', subject: [], difficulty: [], language: [], teacher: [], sort: '', open: false, fav: false });
    $('#q').value = ''; $('#f-sort').value = '';
    openBtn.setAttribute('aria-pressed', 'false');
    favBtn.setAttribute('aria-pressed', 'false');
    load();
  });

  /* Odebrání jednoho filtru z přehledu aktivních filtrů */
  $('#active-filters').addEventListener('click', e => {
    const b = e.target.closest('.active-tag'); if (!b) return;
    const k = b.dataset.k, v = b.dataset.v;
    if (k === 'q') { st.q = ''; $('#q').value = ''; }
    else if (k === 'open') { st.open = false; openBtn.setAttribute('aria-pressed', 'false'); }
    else if (k === 'fav') { st.fav = false; favBtn.setAttribute('aria-pressed', 'false'); }
    else st[k] = st[k].filter(x => x !== v);
    load();
  });

  /* Odebrání srdíčka při zapnutém filtru oblíbených */
  const onFavChange = () => {
    if (!document.body.contains(favBtn)) { document.removeEventListener('favchange', onFavChange); return; }
    if (st.fav) load();
  };
  document.addEventListener('favchange', onFavChange);

  const setFilterOpen = on => {
    $('#filter-panel').classList.toggle('is-open', on);
    $('#f-toggle').setAttribute('aria-expanded', on);
  };
  $('#f-toggle').addEventListener('click', () => {
    setFilterOpen($('#f-toggle').getAttribute('aria-expanded') !== 'true');
  });
  $('#f-close').addEventListener('click', () => setFilterOpen(false));

  load();
}
