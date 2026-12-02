/* ══════════════════════════════════════════
   views/login.js – přihlašovací stránka
   ══════════════════════════════════════════ */

function viewLogin() {
  $('#app').innerHTML = `
    <div class="section" style="max-width:420px">
      <h2 class="section-title" style="margin-bottom:1.5rem">Přihlášení lektora</h2>
      <div class="card" style="gap:1rem">
        <input id="u" type="text" class="form-input" placeholder="Přihlašovací jméno" autocomplete="username" aria-label="Přihlašovací jméno">
        <input id="pw" type="password" class="form-input" placeholder="Heslo" autocomplete="current-password" aria-label="Heslo">
        <button class="btn-blue" id="btn-login" style="width:100%;padding:.6rem">
          Přihlásit se
        </button>
        <p id="login-err" style="color:var(--danger-text);font-size:.9rem;min-height:1.2em"></p>
      </div>
      <p class="auth-switch" id="register-hint" hidden>Ještě nemáte účet lektora? <a href="/register" data-link>Zaregistrujte se</a></p>
    </div>`;

  // Odkaz na registraci ukážeme jen když je registrace zapnutá
  api('/api/register').then(r => r.json()).then(d => {
    const el = $('#register-hint'); if (el && d.enabled) el.hidden = false;
  }).catch(() => {});

  const err = msg => { $('#login-err').textContent = msg; };

  const doLogin = async () => {
    err('');
    try {
      const r = await api('/api/login', {
        method: 'POST',
        body: { username: $('#u').value.trim(), password: $('#pw').value },
      });
      if (r.ok) { await updateNav(); go('/dashboard'); }
      else if (r.status === 429) err('Příliš mnoho pokusů, zkuste to za chvíli.');
      else err('Špatné přihlašovací údaje.');
    } catch {
      err('Server není dostupný, zkuste to znovu.');
    }
  };

  $('#btn-login').onclick = doLogin;
  $('#pw').addEventListener('keydown', e => { if (e.key === 'Enter') doLogin(); });
  $('#u').focus();
}
