/* ══════════════════════════════════════════
   views/feed.js – informační kanál kurzu (fáze 4)
   Studenti vidí novinky živě (SSE), lektor navíc příspěvky
   přidává, upravuje a maže. Jeden otevřený stream na stránku.
   ══════════════════════════════════════════ */

const FEED_MAX = 2000;

const FEED_EVENT_CONFIG = {
  course_created: {
    icon: '/static/assets/TdA _ Icons/vector/vector-blue/activities-blue.svg',
    label: 'Vytvoření kurzu',
    typeCls: 'feed-action-created',
    tagCls: 'tag-event-created',
    prefix: '✨'
  },
  course_updated: {
    icon: '/static/assets/TdA _ Icons/vector/vector-blue/t-idea-blue.svg',
    label: 'Úprava kurzu',
    typeCls: 'feed-action-updated',
    tagCls: 'tag-event-updated',
    prefix: '✏️'
  },
  material_created: {
    icon: '/static/assets/TdA _ Icons/vector/vector-blue/upload-blue.svg',
    label: 'Nový materiál',
    typeCls: 'feed-action-created',
    tagCls: 'tag-event-created',
    prefix: '📁'
  },
  material_updated: {
    icon: '/static/assets/TdA _ Icons/vector/vector-blue/files-blue.svg',
    label: 'Úprava materiálu',
    typeCls: 'feed-action-updated',
    tagCls: 'tag-event-updated',
    prefix: '✏️'
  },
  material_deleted: {
    icon: '/static/assets/TdA _ Icons/vector/X/X_cervene.svg',
    label: 'Odebrání materiálu',
    typeCls: 'feed-action-deleted',
    tagCls: 'tag-event-deleted',
    prefix: '🗑️'
  },
  quiz_created: {
    icon: '/static/assets/TdA _ Icons/vector/vector-blue/t-play-blue.svg',
    label: 'Nový kvíz',
    typeCls: 'feed-action-created',
    tagCls: 'tag-event-created',
    prefix: '🎯'
  },
  quiz_updated: {
    icon: '/static/assets/TdA _ Icons/vector/vector-blue/t-think-blue.svg',
    label: 'Úprava kvízu',
    typeCls: 'feed-action-updated',
    tagCls: 'tag-event-updated',
    prefix: '✏️'
  },
  quiz_deleted: {
    icon: '/static/assets/TdA _ Icons/vector/X/X_cervene.svg',
    label: 'Odebrání kvízu',
    typeCls: 'feed-action-deleted',
    tagCls: 'tag-event-deleted',
    prefix: '🗑️'
  },
};

let feedStream = null;

/** Zavře otevřený SSE stream (volá router při každé změně stránky). */
function stopFeed() {
  if (feedStream) { feedStream.close(); feedStream = null; }
}

/** Jedna položka kanálu. editing = { uuid, draft, err } právě upravovaného příspěvku. */
function feedItemHtml(p, admin, editing, isNew) {
  const system = p.type === 'system';
  const cfg = (system && FEED_EVENT_CONFIG[p.event]) || {
    icon: '/static/assets/TdA _ Icons/vector/vector-black/duck-black.svg',
    label: system ? 'Automatická událost' : 'Lektor',
    typeCls: system ? 'feed-action-created' : 'feed-action-manual',
    tagCls: system ? 'tag-event-created' : 'tag-event-manual',
    prefix: system ? '🔔' : '👤',
  };

  const edited = p.edited
    ? `<span class="tag feed-edited" title="Příspěvek byl upraven">upraveno ${esc(formatDateTime(p.updatedAt))}</span>` : '';
  const isEditing = editing && editing.uuid === p.uuid;

  const body = isEditing ? `
      <textarea class="form-input feed-edit-input" rows="3" maxlength="${FEED_MAX}"
                aria-label="Upravit příspěvek">${esc(editing.draft)}</textarea>
      <p class="feed-err" role="alert">${esc(editing.err || '')}</p>
      <div class="feed-actions">
        <button class="btn-blue" data-save>Uložit změny</button>
        <button class="btn-blue btn-grey" data-cancel>Zrušit</button>
      </div>`
    : `<p class="feed-text"${system ? '' : ' translate="no"'}>${esc(p.message)}</p>`;

  const actions = admin && !isEditing ? `
      <span class="actions">
        ${system ? '' : `<button class="btn-blue" data-edit>Upravit</button>`}
        <button class="btn-danger" data-del>Smazat</button>
      </span>` : '';

  return `
    <li class="feed-item ${cfg.typeCls}${isNew ? ' feed-new' : ''}" data-id="${esc(p.uuid)}">
      <span class="feed-icon"><img src="${cfg.icon}" alt="" width="22" height="22"></span>
      <div class="feed-body">
        <div class="feed-meta">
          <span class="tag-event ${cfg.tagCls}">${cfg.prefix} ${esc(cfg.label)}</span>
          <time datetime="${esc(p.createdAt)}">${esc(formatDateTime(p.createdAt))}</time>
          ${edited}
        </div>
        ${body}
      </div>
      ${actions}
    </li>`;
}

/**
 * Vykreslí kanál kurzu do elementu a připojí SSE.
 * @param {HTMLElement} el      kontejner
 * @param {string}      courseId UUID kurzu
 * @param {{admin?: boolean}} opt admin = lektor (přidávání, úprava, mazání)
 */
async function mountFeed(el, courseId, { admin = false } = {}) {
  stopFeed();
  const base = `/api/courses/${encodeURIComponent(courseId)}/feed`;
  let posts = [];
  let editing = null;          // { uuid, draft, err }
  const fresh = new Set();     // právě přišlé příspěvky (krátké zvýraznění)

  el.innerHTML = `
    <div class="feed-head">
      <span class="feed-status" role="status" data-status>Připojuji…</span>
    </div>
    ${admin ? `
    <form class="card feed-form" data-form novalidate>
      <label for="feed-msg" class="feed-label">Nový příspěvek pro účastníky kurzu</label>
      <textarea id="feed-msg" class="form-input" rows="3" maxlength="${FEED_MAX}"
                placeholder="Např. Zveřejnění materiálů se o den opozdí."></textarea>
      <p class="feed-err" role="alert" data-form-err></p>
      <div><button class="btn-blue" type="submit">Přidat příspěvek</button></div>
    </form>` : ''}
    <ul class="feed-list" data-list></ul>`;

  const listEl = el.querySelector('[data-list]');
  const statusEl = el.querySelector('[data-status]');

  const draw = () => {
    if (!posts.length) {
      listEl.innerHTML = '<li class="feed-empty">V kanálu zatím nejsou žádné novinky.</li>';
      return;
    }
    listEl.innerHTML = posts.map(p => feedItemHtml(p, admin, editing, fresh.has(p.uuid))).join('');
    fresh.clear();
  };

  const sortPosts = () => posts.sort((a, b) =>
    a.createdAt < b.createdAt ? 1 : a.createdAt > b.createdAt ? -1 : 0);

  // Vložení / náhrada podle UUID – bezpečné i když stejnou novinku dostaneme dvakrát
  // (odpověď na vlastní požadavek + SSE).
  const upsert = (p, isLive) => {
    const i = posts.findIndex(x => x.uuid === p.uuid);
    if (i >= 0) posts[i] = p;
    else { posts.push(p); if (isLive) fresh.add(p.uuid); }
    if (editing && editing.uuid === p.uuid && p.type !== 'manual') editing = null;
    sortPosts();
    draw();
  };
  const remove = uuid => {
    posts = posts.filter(p => p.uuid !== uuid);
    if (editing && editing.uuid === uuid) editing = null;
    draw();
  };

  const setStatus = live => {
    statusEl.textContent = live ? 'Živě – nové příspěvky se zobrazí samy' : 'Spojení přerušeno, připojuji znovu…';
    statusEl.classList.toggle('is-live', live);
  };

  const reload = async () => {
    try {
      const r = await api(base);
      if (!r.ok) throw new Error();
      posts = await r.json();
      sortPosts();
      draw();
    } catch {
      listEl.innerHTML = '<li class="feed-empty">Novinky se nepodařilo načíst.</li>';
    }
  };

  // ── Lektor: přidání a úprava příspěvku ──
  const form = admin ? el.querySelector('[data-form]') : null;
  const formErr = admin ? el.querySelector('[data-form-err]') : null;

  async function submitPost() {
    if (!form) return true;
    const ta = form.querySelector('textarea'), btn = form.querySelector('button');
    const message = ta.value.trim();
    formErr.textContent = '';
    if (!message) { formErr.textContent = 'Napište text příspěvku.'; return false; }
    btn.disabled = true;
    try {
      const r = await api(base, { method: 'POST', body: { message } });
      if (r.status === 401) { go('/login'); return false; }
      if (!r.ok) { formErr.textContent = await apiError(r, 'Příspěvek se nepodařilo uložit.'); return false; }
      ta.value = '';
      upsert(await r.json(), false);
      return true;
    } catch { formErr.textContent = 'Server není dostupný, zkuste to znovu.'; return false; }
    finally { btn.disabled = false; }
  }

  async function saveEdit() {
    if (!editing) return true;
    const message = (editing.draft || '').trim();
    if (!message) { editing.err = 'Příspěvek nesmí být prázdný.'; draw(); return false; }
    try {
      const r = await api(`${base}/${encodeURIComponent(editing.uuid)}`, { method: 'PUT', body: { message } });
      if (r.status === 401) { go('/login'); return false; }
      if (!r.ok) { editing.err = await apiError(r, 'Úprava se nezdařila.'); draw(); return false; }
      editing = null;
      upsert(await r.json(), false);
      return true;
    } catch { editing.err = 'Server není dostupný, zkuste to znovu.'; draw(); return false; }
  }

  el._feedCtrl = {
    hasPending: () => !!(admin && (editing || (form && form.querySelector('textarea').value.trim()))),
    savePending: async () => {
      if (!admin) return true;
      if (editing && !(await saveEdit())) return false;
      if (form && form.querySelector('textarea').value.trim()) return submitPost();
      return true;
    },
  };

  await reload();

  // ── SSE ──
  let wasDown = false;
  const es = new EventSource(`${base}/stream`);
  feedStream = es;
  const alive = () => {
    if (!el.isConnected || feedStream !== es) { es.close(); return false; }
    return true;
  };
  es.onopen = () => {
    if (!alive()) return;
    setStatus(true);
    if (wasDown) { wasDown = false; reload(); }   // po výpadku dohnat zmeškané novinky
  };
  es.onerror = () => { if (alive()) { wasDown = true; setStatus(false); } };
  const parse = e => { try { return JSON.parse(e.data); } catch { return null; } };
  es.addEventListener('created', e => { const p = alive() && parse(e); if (p) upsert(p, true); });
  es.addEventListener('updated', e => { const p = alive() && parse(e); if (p) upsert(p, false); });
  es.addEventListener('deleted', e => { const p = alive() && parse(e); if (p) remove(p.uuid); });

  if (!admin) return;

  form.onsubmit = e => { e.preventDefault(); submitPost(); };

  // ── Lektor: úprava a mazání (delegované kliky) ──
  listEl.addEventListener('input', e => {
    if (editing && e.target.matches('.feed-edit-input')) editing.draft = e.target.value;
  });
  listEl.addEventListener('click', async e => {
    const li = e.target.closest('.feed-item');
    if (!li) return;
    const uuid = li.dataset.id;
    const post = posts.find(p => p.uuid === uuid);
    if (!post) return;

    if (e.target.closest('[data-edit]')) {
      editing = { uuid, draft: post.message, err: '' };
      draw();
      listEl.querySelector('.feed-edit-input')?.focus();
    } else if (e.target.closest('[data-cancel]')) {
      editing = null; draw();
    } else if (e.target.closest('[data-save]')) {
      await saveEdit();
    } else if (e.target.closest('[data-del]')) {
      if (!confirm('Opravdu smazat příspěvek?')) return;
      const r = await api(`${base}/${encodeURIComponent(uuid)}`, { method: 'DELETE' });
      if (r.status === 401) return go('/login');
      if (r.ok || r.status === 404) remove(uuid);
    }
  });
}
