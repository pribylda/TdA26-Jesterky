/* ══════════════════════════════════════════
   views/register.js – registrace lektora
   Po úspěšné registraci je uživatel rovnou přihlášen.
   ══════════════════════════════════════════ */

async function viewRegister() {
  $('#app').innerHTML = '<div class="section" style="max-width:460px"><div class="empty">Načítám…</div></div>';

  let rules;
  try {
    const me = await (await api('/api/me')).json();
    if (me.loggedIn) { go('/dashboard'); return; }
    rules = await (await api('/api/register')).json();
  } catch {
    $('#app').innerHTML = '<div class="section"><div class="empty">Server není dostupný, zkuste to znovu.</div></div>';
    return;
  }

  if (!rules.enabled) {
    $('#app').innerHTML = `
      <div class="section" style="max-width:460px">
        <h2 class="section-title">Registrace lektora</h2>
        <div class="card"><p>Registrace nových lektorů je momentálně vypnutá. Pokud už účet máte, <a href="/login" data-link style="color:var(--blue-text);font-weight:700">přihlaste se</a>.</p></div>
      </div>`;
    return;
  }

  $('#app').innerHTML = `
    <div class="section" style="max-width:460px">
      <h2 class="section-title" style="margin-bottom:.4rem">Registrace lektora</h2>
      <p class="section-subtitle">Jako lektor budete moci vytvářet kurzy, přidávat materiály a kvízy a psát do informačního kanálu. Studenti se nemusí registrovat.</p>
      <form class="card reg-form" id="reg-form" novalidate style="gap:1rem">
        <label class="review-field">Přihlašovací jméno
          <input id="r-u" class="form-input" type="text" autocomplete="username" maxlength="${rules.usernameMax}" required aria-describedby="r-u-hint">
          <span class="form-hint" id="r-u-hint">${rules.usernameMin}–${rules.usernameMax} znaků: písmena bez diakritiky, číslice, tečka, podtržítko, pomlčka. Slouží k přihlášení; zobrazované jméno si můžete upravit v profilu.</span>
        </label>
        <label class="review-field">Heslo
          <input id="r-p" class="form-input" type="password" autocomplete="new-password" maxlength="${rules.passwordMax}" required aria-describedby="r-p-hint">
          <span class="form-hint" id="r-p-hint">Alespoň ${rules.passwordMin} znaků. Čím delší a méně předvídatelné, tím lépe.</span>
          <span class="pw-meter" aria-hidden="true"><span id="r-meter"></span></span>
          <span class="form-hint" id="r-strength" aria-live="polite"></span>
        </label>
        <label class="review-field">Heslo znovu
          <input id="r-p2" class="form-input" type="password" autocomplete="new-password" maxlength="${rules.passwordMax}" required>
        </label>
        <label class="show-pw"><input type="checkbox" id="r-show"> Zobrazit hesla</label>
        <p class="quiz-err" id="r-err" role="alert"></p>
        <button class="btn-blue" id="r-submit" type="submit" style="width:100%;padding:.6rem">Zaregistrovat se</button>
      </form>
      <p class="auth-switch">Už máte účet? <a href="/login" data-link>Přihlaste se</a></p>
    </div>`;

  const u = $('#r-u'), p = $('#r-p'), p2 = $('#r-p2'), err = $('#r-err');

  // Orientační ukazatel síly hesla (délka + různorodost znaků); skutečná pravidla hlídá server
  p.addEventListener('input', () => {
    const v = p.value;
    const kinds = [/[a-z]/, /[A-Z]/, /\d/, /[^A-Za-z0-9]/].filter(r => r.test(v)).length;
    const score = !v ? 0 : Math.min(4, (v.length >= rules.passwordMin ? 1 : 0) + (v.length >= 12 ? 1 : 0) + (kinds >= 3 ? 1 : 0) + (kinds >= 2 ? 1 : 0));
    const meter = $('#r-meter');
    meter.style.width = (score * 25) + '%';
    meter.style.background = ['var(--danger)', 'var(--danger)', 'var(--blue)', 'var(--blue-dark)', 'var(--blue-dark)'][score];
    $('#r-strength').textContent = v ? ['', 'Slabé heslo', 'Přijatelné heslo', 'Dobré heslo', 'Silné heslo'][score] : '';
  });

  $('#r-show').addEventListener('change', e => { p.type = p2.type = e.target.checked ? 'text' : 'password'; });

  $('#reg-form').addEventListener('submit', async e => {
    e.preventDefault();
    err.textContent = '';
    const name = u.value.trim();
    if (name.length < rules.usernameMin || name.length > rules.usernameMax)
      { err.textContent = `Přihlašovací jméno musí mít ${rules.usernameMin} až ${rules.usernameMax} znaků.`; u.focus(); return; }
    if (!/^[A-Za-z0-9_.-]+$/.test(name))
      { err.textContent = 'Přihlašovací jméno smí obsahovat jen písmena bez diakritiky, číslice, tečku, podtržítko a pomlčku.'; u.focus(); return; }
    if (p.value.length < rules.passwordMin)
      { err.textContent = `Heslo musí mít alespoň ${rules.passwordMin} znaků.`; p.focus(); return; }
    if (p.value !== p2.value)
      { err.textContent = 'Hesla se neshodují.'; p2.focus(); return; }

    const btn = $('#r-submit'); btn.disabled = true;
    try {
      const r = await api('/api/register', { method: 'POST', body: { username: name, password: p.value } });
      if (r.ok) { await updateNav(); go('/dashboard'); return; }
      err.textContent = await apiError(r, 'Registrace se nepodařila.');
    } catch {
      err.textContent = 'Server není dostupný, zkuste to znovu.';
    }
    btn.disabled = false;
  });

  u.focus();
}
