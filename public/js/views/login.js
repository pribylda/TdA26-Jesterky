/* ══════════════════════════════════════════
   views/login.js – přihlašovací stránka
   ══════════════════════════════════════════ */

function viewLogin() {
  $('#app').innerHTML = `
    <div class="section" style="max-width:420px">
      <h2 class="section-title" style="margin-bottom:1.5rem">Přihlášení lektora</h2>
      <div class="card" style="gap:1rem">
        <input id="u" type="text" class="form-input" placeholder="Uživatelské jméno">
        <input id="pw" type="password" class="form-input" placeholder="Heslo">
        <button class="btn-blue" id="btn-login" style="width:100%;padding:.6rem">
          Přihlásit se
        </button>
        <p id="login-err" style="color:#c0392b;font-size:.9rem;min-height:1.2em"></p>
      </div>
    </div>`;

  const doLogin = async () => {
    const r = await api('/api/login', {
      method: 'POST',
      body: { username: $('#u').value, password: $('#pw').value },
    });
    if (r.ok) {
      await updateNav();
      go('/dashboard');
    } else {
      $('#login-err').textContent = 'Špatné přihlašovací údaje.';
    }
  };

  $('#btn-login').onclick = doLogin;
  $('#pw').addEventListener('keydown', e => { if (e.key === 'Enter') doLogin(); });
}

