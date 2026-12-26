/* ══════════════════════════════════════════
   views/stops.js – seznam všech zastávek (/stops)
   ══════════════════════════════════════════ */

function viewStops() {
  $('#app').innerHTML = `
    <section class="section">
      <div class="section-head">
        <div>
          <h1 class="section-title">
            <img src="/static/assets/TdA _ Icons/vector/vector-black/t-think-black.svg" alt="">
            Zastávky kampusu
          </h1>
          <p class="section-subtitle">Přehled všech zastávek evidovaných v dopravní síti Think different Academy.</p>
        </div>
      </div>
      <div class="courses-grid" id="stops-grid">
        ${'<div class="card skeleton sk-card"></div>'.repeat(3)}
      </div>
    </section>`;

  _loadStopsList();
}

async function _loadStopsList() {
  const grid = $('#stops-grid');
  if (!grid) return;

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
    grid.innerHTML = `
      <div class="empty">
        <img src="/static/assets/TdA _ Icons/vector/vector-black/duck-black.svg" alt="">
        <p>V systému zatím nejsou evidované žádné zastávky.</p>
      </div>`;
    return;
  }

  grid.innerHTML = stops.map(stop => `
    <article class="card course-card" data-href="/stops/${esc(stop.id)}">
      <div class="cc-media">
        <div class="card-thumb">
          <img src="${esc(stop.image_url)}" alt="${esc(stop.name)}" loading="lazy"
               style="width:100%;height:100%;object-fit:cover;display:block;">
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
    </article>
  `).join('');
}
