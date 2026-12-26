/* ══════════════════════════════════════════
   views/stopDetail.js – detail zastávky (/stops/:id)
   ══════════════════════════════════════════ */

function viewStopDetail(id) {
  $('#app').innerHTML = `
    <section class="section">
      <p style="margin-bottom:1.25rem;">
        <a class="link-more" href="/stops" data-link>&larr; Zpět na seznam zastávek</a>
      </p>
      <div id="stop-detail">
        <div class="card skeleton sk-card"></div>
      </div>
    </section>`;

  _loadStopDetail(id);
}

async function _loadStopDetail(id) {
  const box = $('#stop-detail');
  if (!box) return;

  let stop;
  try {
    const res = await api('/api/v1/stops/' + encodeURIComponent(id));
    if (res.status === 404 || res.status === 400) {
      if (!$('#stop-detail')) return;
      box.innerHTML = `
        <div class="empty" role="alert">
          <h2>Zastávka nenalezena</h2>
          <p style="margin:.5rem 0 1.25rem;">Požadovaná zastávka není v nabídce.</p>
          <a class="btn btn-primary" href="/stops" data-link>Zobrazit všechny zastávky</a>
        </div>`;
      return;
    }
    if (!res.ok) throw new Error('HTTP ' + res.status);
    stop = await res.json();
  } catch {
    if (!$('#stop-detail')) return;
    box.innerHTML = `<div class="empty" role="alert">Detail zastávky se nepodařilo načíst. Zkuste to prosím znovu.</div>`;
    return;
  }

  if (!$('#stop-detail')) return;

  const features = [
    { label: 'Přestupní zastávka', value: stop.is_transfer },
    { label: 'Bezbariérový přístup', value: stop.wheelchair_accessible },
    { label: 'Přístřešek', value: stop.has_shelter },
    { label: 'Lavička', value: stop.has_bench },
    { label: 'Automat na jízdenky', value: stop.has_ticket_machine },
    { label: 'Informační displej', value: stop.has_display },
  ];

  box.innerHTML = `
    <article class="card" style="overflow:hidden;">
      <div class="${stop.image_url ? '' : 'card-thumb card-thumb-default'}" style="max-height:380px;min-height:220px;overflow:hidden;background:var(--blue-dark);display:flex;align-items:center;justify-content:center;">
        ${stop.image_url
          ? `<img src="${esc(stop.image_url)}" alt="${esc(stop.name)}"
                  style="width:100%;max-height:380px;object-fit:cover;display:block;">`
          : `<img src="/static/assets/TdA _ Logo/SVG/Think-different-Academy_LOGO_oficialni-bile.svg"
                  alt="${esc(stop.name)}" style="max-height:96px;opacity:.9;">`}
      </div>
      <div style="padding:2rem;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem;margin-bottom:1rem;">
          <div>
            <span class="cc-subject">${stop.is_transfer ? 'Přestupní zastávka' : 'Zastávka kampusu'}</span>
            <h1 style="font-size:2.1rem;margin-top:.25rem;">${esc(stop.name)}</h1>
          </div>
          ${stop.wheelchair_accessible ? '<span class="tag-active">Bezbariérový přístup</span>' : ''}
        </div>

        <p style="color:var(--text-muted);margin-bottom:1.5rem;">
          Poloha v mapě kampusu: <strong>X = ${esc(stop.x)}</strong>, <strong>Y = ${esc(stop.y)}</strong>
        </p>

        <h2 style="font-size:1.25rem;margin-bottom:.75rem;">Vybavení zastávky</h2>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:.75rem;">
          ${features.map(f => `
            <div style="display:flex;align-items:center;justify-content:space-between;gap:.75rem;padding:.8rem 1rem;border-radius:10px;border:1px solid var(--border, rgba(0,0,0,.1));background:var(--surface-2, rgba(0,112,187,.05));">
              <span>${esc(f.label)}</span>
              <strong style="color:${f.value ? 'var(--blue-dark, #0257A5)' : 'var(--text-muted)'};">${f.value ? 'Ano' : 'Ne'}</strong>
            </div>
          `).join('')}
        </div>
      </div>
    </article>`;
}
