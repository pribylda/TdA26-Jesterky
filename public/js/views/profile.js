/* ══════════════════════════════════════════
   views/profile.js – profil přihlášeného lektora
   (profilová fotka, jméno a krátké představení „o mně“)
   ══════════════════════════════════════════ */

async function viewProfile() {
  // Ověř přihlášení (server nepřihlášeného přesměruje také, tohle hlídá SPA navigaci)
  let me;
  try { me = await (await api('/api/me')).json(); } catch { me = {}; }
  if (!me.loggedIn) { history.replaceState({}, '', '/login'); render(); return; }

  let profile;
  try {
    const r = await api('/api/me/profile');
    if (r.status === 401) { history.replaceState({}, '', '/login'); render(); return; }
    if (!r.ok) throw new Error();
    profile = await r.json();
  } catch {
    $('#app').innerHTML = `<div class="section"><div class="empty">Chyba spojení se serverem.</div></div>`;
    return;
  }
  showProfile(profile);
}

/** Zobrazení profilu (flash = krátká zpráva po uložení). */
function showProfile(p, flash = '') {
  $('#app').innerHTML = `
    <div class="section profile-page">
      <h2 class="section-title">Můj profil</h2>
      ${flash ? `<p class="profile-flash" role="status">${esc(flash)}</p>` : ''}
      <div class="card profile-card">
        ${avatarHtml(p, 'xl')}
        <div class="profile-info">
          <span class="profile-kicker">Jméno</span>
          <h3 class="profile-name" translate="no">${esc(p.displayName)}</h3>
          <p class="profile-username">Přihlašovací jméno: <strong translate="no">${esc(p.username)}</strong></p>
          ${p.bio
      ? `<p class="profile-bio" translate="no">${esc(p.bio)}</p>`
      : `<p class="profile-bio profile-bio-empty">Zatím jste o sobě nic nenapsali.</p>`}
          <div class="card-actions">
            <button type="button" class="btn-blue" id="btn-edit-profile">Upravit profil</button>
            <a class="btn-blue" href="/dashboard" data-link>Dashboard</a>
          </div>
        </div>
      </div>
    </div>`;
  $('#btn-edit-profile').onclick = () => editProfile(p);
}

/** Formulář pro úpravu profilu. */
function editProfile(p) {
  const NAME_MAX = 80, BIO_MAX = 1000, IMG_MAX = 5 * 1024 * 1024;
  const IMG_EXT = ['png', 'jpg', 'jpeg', 'gif', 'webp'];

  $('#app').innerHTML = `
    <div class="section profile-page">
      <h2 class="section-title">Upravit profil</h2>
      <form class="card profile-form" id="profile-form">
        <div class="profile-photo-row">
          <span id="pf-avatar">${avatarHtml(p, 'xl')}</span>
          <div class="profile-photo-controls">
            <label for="pf-file" class="profile-label">Profilová fotka (nepovinné)</label>
            ${filePickerHtml('pf-file', 'image/png,image/jpeg,image/webp,image/gif')}
            <p class="form-hint">PNG, JPG, GIF nebo WebP, max. 5 MB.</p>
            ${p.avatarUrl ? `<label class="profile-remove"><input type="checkbox" id="pf-remove"> Odebrat současnou fotku</label>` : ''}
          </div>
        </div>
        <label for="pf-username" class="profile-label">Přihlašovací jméno</label>
        <input id="pf-username" class="form-input" value="${esc(p.username)}" disabled translate="no">
        <label for="pf-name" class="profile-label">Jméno</label>
        <input id="pf-name" class="form-input" maxlength="${NAME_MAX}" value="${esc(p.displayName)}" translate="no">
        <label for="pf-bio" class="profile-label">O mně</label>
        <textarea id="pf-bio" class="form-input" rows="6" maxlength="${BIO_MAX}" style="resize:vertical"
                  placeholder="Napište pár vět o sobě, svém oboru a výuce…">${esc(p.bio)}</textarea>
        <p class="form-hint profile-count" translate="no"><span id="pf-count">0</span> / ${BIO_MAX}</p>
        <p id="pf-err" style="color:var(--danger-text);font-size:.9rem;min-height:1.2em"></p>
        <div class="card-actions">
          <button class="btn-blue" id="pf-save" type="submit">Uložit profil</button>
          <button class="btn-blue" id="pf-cancel" type="button" style="background:var(--text-muted)">Zrušit</button>
        </div>
      </form>
    </div>`;

  const err = msg => { $('#pf-err').textContent = msg; };
  const count = () => { $('#pf-count').textContent = $('#pf-bio').value.length; };
  count();
  $('#pf-bio').oninput = count;
  $('#pf-cancel').onclick = () => showProfile(p);

  // Živý náhled vybrané fotky (data: URL – povoluje ji CSP, na rozdíl od blob:)
  $('#pf-file').onchange = () => {
    err('');
    const file = $('#pf-file').files[0];
    if (!file) { $('#pf-avatar').innerHTML = avatarHtml(p, 'xl'); return; }
    const ext = (file.name.split('.').pop() || '').toLowerCase();
    if (!IMG_EXT.includes(ext)) { $('#pf-file').value = ''; syncFilePicker($('#pf-file')); err('Soubor musí být obrázek PNG, JPG, GIF nebo WebP.'); return; }
    if (file.size > IMG_MAX) { $('#pf-file').value = ''; syncFilePicker($('#pf-file')); err('Fotka je příliš velká (max. 5 MB).'); return; }
    const reader = new FileReader();
    reader.onload = () => {
      $('#pf-avatar').innerHTML = avatarHtml({ avatarUrl: reader.result, displayName: p.displayName }, 'xl');
    };
    reader.readAsDataURL(file);
  };

  $('#profile-form').onsubmit = async e => {
    e.preventDefault();
    err('');
    const displayName = $('#pf-name').value.trim();
    const bio = $('#pf-bio').value.trim();
    const file = $('#pf-file').files[0];
    const remove = !!($('#pf-remove') && $('#pf-remove').checked);

    let body;
    if (file) {
      body = new FormData();
      body.append('displayName', displayName);
      body.append('bio', bio);
      body.append('avatar', file);
    } else {
      body = { displayName, bio, removeAvatar: remove ? '1' : undefined };
    }

    const btn = $('#pf-save');
    btn.disabled = true; btn.textContent = 'Ukládám…';
    try {
      const r = await api('/api/me/profile', { method: 'PUT', body });
      if (r.status === 401) return go('/login');
      if (!r.ok) return err(await apiError(r, 'Uložení se nezdařilo.'));
      const saved = await r.json();
      updateNav();                       // změněné jméno/fotka v navigaci
      showProfile(saved, 'Profil byl uložen.');
    } catch {
      err('Chyba spojení se serverem.');
    } finally {
      btn.disabled = false;
      if ($('#pf-save') === btn) btn.textContent = 'Uložit profil';
    }
  };
  $('#pf-name').focus();
}


/** Okénko „O lektorovi“ v detailu kurzu (fotka, jméno, popis). Když lektora nelze načíst, nic se nezobrazí. */
async function mountLecturer(el, courseId, preloaded) {
  try {
    let p = preloaded;
    if (p === undefined) {
      const r = await api('/api/courses/' + encodeURIComponent(courseId) + '/lecturer');
      if (!r.ok) return;
      p = await r.json();
    }
    if (!p || !el || !el.isConnected) return;               // uživatel mezitím odešel na jinou stránku
    el.innerHTML = `
      <h3 class="materials-title">
        <img src="/static/assets/TdA _ Icons/vector/vector-black/duck-black.svg" alt="">
        O lektorovi
      </h3>
      <div class="card lecturer-card">
        ${avatarHtml(p, 'lg')}
        <div class="profile-info">
          <h4 class="profile-name lecturer-name" translate="no">${esc(p.displayName)}</h4>
          ${p.bio
        ? `<p class="profile-bio" translate="no">${esc(p.bio)}</p>`
        : `<p class="profile-bio profile-bio-empty">Lektor zatím o sobě nic nenapsal.</p>`}
        </div>
      </div>`;
  } catch { /* okénko je doplňkové – při chybě se prostě nezobrazí */ }
}
