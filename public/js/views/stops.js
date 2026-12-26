/* ══════════════════════════════════════════
   views/stops.js – seznam a vyhledávání zastávek (/stops)
   ══════════════════════════════════════════ */

const STOP_FILTERS = [
  { key: 'is_transfer', label: 'Přestupní' },
  { key: 'wheelchair_accessible', label: 'Bezbariérová' },
  { key: 'has_shelter', label: 'Přístřešek' },
  { key: 'has_bench', label: 'Lavička' },
  { key: 'has_ticket_machine', label: 'Automat na jízdenky' },
  { key: 'has_display', label: 'Informační displej' },
];

function viewStops() {
  $('#app').innerHTML = `
    <section class="section">
      <div class="section-head">
        <div>
          <h1 class="section-title">
            <img src="/static/assets/TdA _ Icons/vector/vector-black/t-think-black.svg" alt="">
            Zastávky kampusu
          </h1>
          <p class="section-subtitle">Vyhledejte zastávku podle názvu nebo filtrujte podle jejího vybavení.</p>
        </div>
      </div>

      <form class="catalog-toolbar" id="stops-search-form" role="search" style="display:flex;flex-wrap:wrap;gap:.75rem;align-items:center;margin-bottom:1rem;">
        <input id="stops-q" class="form-input" type="search" placeholder="Hledat zastávku podle názvu nebo vlastnosti…"
               autocomplete="off" aria-label="Hledat zastávku" style="flex:1 1 260px;max-width:460px;">
        <button type="button" class="btn btn-outline" id="stops-clear" hidden>Zrušit filtr</button>
        <span id="stops-count" style="color:var(--text-muted);font-size:.95rem;margin-left:auto;"></span>
      </form>

      <div class="chip-row" id="stops-filters" role="group" aria-label="Filtrovat podle vlastností" style="margin-bottom:1.5rem;">
        ${STOP_FILTERS.map(f => `<button type="button" class="chip" data-filter="${f.key}" aria-pressed="false">${esc(f.label)}</button>`).join('')}
      </div>

      <div class="courses-grid" id="stops-grid">
        ${'<div class="card skeleton sk-card"></div>'.repeat(3)}
      </div>
    </section>`;

  _loadStopsList();
}

function _normalizeText(str) {
  return String(str ?? '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

function _stopMatchesQuery(stop, rawQuery) {
  const q = _normalizeText(rawQuery).trim();
  if (!q) return true;
  const terms = q.split(/\s+/).filter(Boolean);

  const featureText = STOP_FILTERS
    .filter(f => Boolean(stop[f.key]))
    .map(f => f.label)
    .join(' ');
  const haystack = _normalizeText(`${stop.name} ${featureText}`);

  return terms.every(term => haystack.includes(term));
}

function _stopCardHtml(stop) {
  return `
    <article class="card course-card" data-href="/stops/${esc(stop.id)}">
      <div class="cc-media">
        <div class="card-thumb${stop.image_url ? '' : ' card-thumb-default'}">
          ${stop.image_url
      ? `<img src="${esc(stop.image_url)}" alt="${esc(stop.name)}" loading="lazy"
                    style="width:100%;height:100%;object-fit:cover;display:block;">`
      : `<img class="card-thumb-icon"
                    src="/static/assets/TdA _ Logo/SVG/Think-different-Academy_LOGO_oficialni-bile.svg"
                    alt="${esc(stop.name)}">`}
        </div>
      </div>
      <div class="cc-body">
        <div class="cc-eyebrow">
          <span class="cc-subject">${stop.is_transfer ? 'Přestupní uzel' : 'Zastávka'}</span>
          <span class="cc-lang">#${esc(stop.id)}</span>
        </div>
        <h3>${esc(stop.name)}</h3>
        <div class="cc-facts">
          ${stop.wheelchair_accessible ? '<span class="tag-active">Bezbariérová</span>' : ''}
          ${stop.has_display ? '<span class="badge">Informační displej</span>' : ''}
        </div>
        <div class="cc-foot">
          <span class="card-teacher">Souřadnice: <b>${esc(stop.x)}, ${esc(stop.y)}</b></span>
          <a class="cc-go" href="/stops/${esc(stop.id)}" data-link aria-label="Detail zastávky ${esc(stop.name)}">&rarr;</a>
        </div>
      </div>
    </article>`;
}

async function _loadStopsList() {
  const grid = $('#stops-grid');
  const input = $('#stops-q');
  const clearBtn = $('#stops-clear');
  const countEl = $('#stops-count');
  const filtersEl = $('#stops-filters');
  const form = $('#stops-search-form');
  if (!grid || !input || !filtersEl) return;

  let stops;
  try {
    const res = await api('/api/v1/stops');
    if (!res.ok) throw new Error('HTTP ' + res.status);
    stops = await res.json();
  } catch {
    if (!$('#stops-grid')) return;
    grid.innerHTML = `<div class="empty" role="alert">Nepodařilo se načíst seznam zastávek.</div>`;
    return;
  }

  if (!$('#stops-grid')) return;

  if (!Array.isArray(stops) || stops.length === 0) {
    if (countEl) countEl.textContent = '0 zastávek';
    grid.innerHTML = `
      <div class="empty">
        <img src="/static/assets/TdA _ Icons/vector/vector-black/duck-black.svg" alt="">
        <p>V systému zatím nejsou evidované žádné zastávky.</p>
      </div>`;
    return;
  }

  const activeFilters = new Set();

  const renderFiltered = () => {
    const q = input.value;
    const hasFilter = q.trim().length > 0 || activeFilters.size > 0;
    if (clearBtn) clearBtn.hidden = !hasFilter;

    const filtered = stops.filter(stop => {
      if (!_stopMatchesQuery(stop, q)) return false;
      for (const key of activeFilters) {
        if (!stop[key]) return false;
      }
      return true;
    });

    if (countEl) {
      countEl.textContent = hasFilter
        ? `Nalezeno: ${filtered.length} z ${stops.length}`
        : `Celkem zastávek: ${stops.length}`;
    }

    if (filtered.length === 0) {
      grid.innerHTML = `
        <div class="empty" role="status">
          <img src="/static/assets/TdA _ Icons/vector/vector-black/duck-black.svg" alt="">
          <p>Žádná zastávka neodpovídá zadanému vyhledávání.</p>
          <button type="button" class="btn btn-primary" id="stops-empty-reset" style="margin-top:1rem;">Zobrazit všechny zastávky</button>
        </div>`;
      const resetBtn = $('#stops-empty-reset');
      if (resetBtn) resetBtn.addEventListener('click', resetAll);
      return;
    }

    grid.innerHTML = filtered.map(_stopCardHtml).join('');
  };

  const resetAll = () => {
    input.value = '';
    activeFilters.clear();
    filtersEl.querySelectorAll('.chip').forEach(btn => {
      btn.classList.remove('is-on');
      btn.setAttribute('aria-pressed', 'false');
    });
    renderFiltered();
    input.focus();
  };

  form.addEventListener('submit', e => {
    e.preventDefault();
    renderFiltered();
  });
  input.addEventListener('input', renderFiltered);
  if (clearBtn) clearBtn.addEventListener('click', resetAll);

  filtersEl.addEventListener('click', e => {
    const btn = e.target.closest('.chip[data-filter]');
    if (!btn) return;
    const key = btn.dataset.filter;
    if (activeFilters.has(key)) activeFilters.delete(key);
    else activeFilters.add(key);
    const on = activeFilters.has(key);
    btn.classList.toggle('is-on', on);
    btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    renderFiltered();
  });

  renderFiltered();
}
