/* ══════════════════════════════════════════
   views/stops.js – seznam a vyhledávání zastávek (/stops)
   ══════════════════════════════════════════ */

function viewStops() {
  const params = new URLSearchParams(location.search);
  const initialQ = params.get('q') || '';
  const initialFilter = params.get('filter') || '';

  $('#app').innerHTML = `
    <section class="section">
      <div class="section-head">
        <div>
          <h1 class="section-title">
            <img src="/static/assets/TdA _ Icons/vector/vector-black/t-think-black.svg" alt="">
            Zastávky kampusu
          </h1>
          <p class="section-subtitle">Vyhledejte zastávku podle názvu nebo si ji vyfiltrujte podle vybavení.</p>
        </div>
      </div>

      <form class="catalog-toolbar" id="stops-search-form" role="search" style="display:flex;flex-wrap:wrap;gap:.75rem;align-items:center;margin-bottom:1rem;">
        <input id="stops-q" class="form-input" type="search" placeholder="Hledat zastávku podle názvu nebo vlastnosti…"
               value="${esc(initialQ)}" autocomplete="off" aria-label="Hledat zastávku" style="flex:1 1 260px;max-width:460px;">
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

  _loadStopsList(initialFilter);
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

async function _loadStopsList(initialFilter) {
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
    grid.innerHTML = `<div class="empty" role="alert">Seznam zastávek se nepodařilo načíst. Zkuste to prosím znovu.</div>`;
    return;
  }

  if (!$('#stops-grid')) return;

  if (!Array.isArray(stops) || stops.length === 0) {
    if (countEl) countEl.textContent = '0 zastávek';
    grid.innerHTML = `
      <div class="empty">
        <img src="/static/assets/TdA _ Icons/vector/vector-black/duck-black.svg" alt="">
        <p>V systému zatím nejsou žádné zastávky.</p>
      </div>`;
    return;
  }

  const activeFilters = new Set();
  if (initialFilter && STOP_FILTERS.some(f => f.key === initialFilter)) {
    activeFilters.add(initialFilter);
    const chip = filtersEl.querySelector(`.chip[data-filter="${initialFilter}"]`);
    if (chip) {
      chip.classList.add('is-on');
      chip.setAttribute('aria-pressed', 'true');
    }
  }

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

    grid.innerHTML = filtered.map(stopCardHtml).join('');
  };

  const resetAll = () => {
    input.value = '';
    activeFilters.clear();
    filtersEl.querySelectorAll('.chip').forEach(btn => {
      btn.classList.remove('is-on');
      btn.setAttribute('aria-pressed', 'false');
    });
    history.replaceState({}, '', '/stops');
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
