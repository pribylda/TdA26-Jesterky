// GET + PUT /api/me/profile – profil přihlášeného lektora (jméno, „o mně“, profilová fotka).
const router = require('express').Router();
const db = require('../db');
const config = require('../config');
const { requireAuth, currentUser } = require('../middleware/auth');
const { parseMultipart } = require('../services/multipart');
const { extOf, saveAvatar, removeAvatar } = require('../services/files');

const AVATAR_EXTS = ['png', 'jpg', 'jpeg', 'gif', 'webp'];

// Kontrola obsahu souboru (první bajty), ne jen přípony – ať se pod .png nenahraje cokoli.
function looksLikeImage(buf, ext) {
  const head = buf.subarray(0, 12);
  if (ext === 'png')  return head.length >= 8 && head.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]));
  if (ext === 'jpg' || ext === 'jpeg') return head.length >= 3 && head[0] === 0xff && head[1] === 0xd8 && head[2] === 0xff;
  if (ext === 'gif')  return /^GIF8[79]a$/.test(head.subarray(0, 6).toString('latin1'));
  if (ext === 'webp') return head.length >= 12 && head.subarray(0, 4).toString('latin1') === 'RIFF' && head.subarray(8, 12).toString('latin1') === 'WEBP';
  return false;
}

const getRow = uuid => db.prepare('SELECT uuid, username, displayName, bio, avatarUrl FROM users WHERE uuid = ?').get(uuid);
const toProfile = r => ({
  uuid: r.uuid, username: r.username,
  displayName: r.displayName || r.username,   // bez vyplněného jména se použije uživatelské jméno
  bio: r.bio, avatarUrl: r.avatarUrl,
});

// Veřejně: lektor (autor) daného kurzu – jméno, fotka a popis pro okénko „O lektorovi“ v detailu kurzu.
// Je to samostatná cesta, aby se tvar odpovědi /api/courses (dle OpenAPI) nezměnil.
router.get('/courses/:courseId/lecturer', (req, res) => {
  const c = db.prepare('SELECT authorId, teacher FROM courses WHERE uuid = ?').get(req.params.courseId);
  if (!c) return res.status(404).json({ message: 'Kurz nenalezen' });
  const row = (c.authorId && getRow(c.authorId))
    || db.prepare('SELECT uuid, username, displayName, bio, avatarUrl FROM users WHERE username = ?').get(c.teacher);
  if (!row) return res.status(404).json({ message: 'Lektor nenalezen' });
  res.json(toProfile(row));
});

router.get('/me/profile', requireAuth, (req, res) => {
  const row = getRow(currentUser(req).uuid);
  if (!row) return res.status(401).json({ message: 'Unauthorized' });
  res.json(toProfile(row));
});

router.put('/me/profile', requireAuth, async (req, res) => {
  const row = getRow(currentUser(req).uuid);
  if (!row) return res.status(401).json({ message: 'Unauthorized' });

  let fields, file = null;
  try {
    if ((req.headers['content-type'] || '').toLowerCase().startsWith('multipart/form-data')) {
      ({ fields, file } = await parseMultipart(req));
    } else {
      fields = req.body && typeof req.body === 'object' ? req.body : {};
    }
  } catch (err) {
    return res.status(err.status || 400).json({ message: err.message || 'Chyba při čtení dat' });
  }

  // Textová pole: chybějící se ponechají, jinak se zkontrolují a očistí.
  let { displayName, bio } = fields;
  if (displayName === undefined) displayName = row.displayName;
  else if (typeof displayName !== 'string') return res.status(400).json({ message: 'Neplatné jméno' });
  else displayName = displayName.replace(/\s+/g, ' ').trim();
  if (displayName.length > config.PROFILE_NAME_MAX)
    return res.status(400).json({ message: `Jméno může mít nejvýše ${config.PROFILE_NAME_MAX} znaků` });

  if (bio === undefined) bio = row.bio;
  else if (typeof bio !== 'string') return res.status(400).json({ message: 'Neplatný popis' });
  else bio = bio.replace(/\r\n/g, '\n').trim();
  if (bio.length > config.PROFILE_BIO_MAX)
    return res.status(400).json({ message: `Popis může mít nejvýše ${config.PROFILE_BIO_MAX} znaků` });

  // Profilová fotka: nový soubor, odebrání, nebo beze změny.
  let avatarUrl = row.avatarUrl, oldAvatar = '';
  if (file) {
    const ext = extOf(file.filename);
    if (!AVATAR_EXTS.includes(ext))
      return res.status(400).json({ message: `Nepodporovaný formát fotky. Povolené: ${AVATAR_EXTS.join(', ')}` });
    if (file.data.length > config.AVATAR_MAX_BYTES)
      return res.status(400).json({ message: `Fotka je příliš velká (max. ${config.AVATAR_MAX_BYTES / 1024 / 1024} MB)` });
    if (!looksLikeImage(file.data, ext))
      return res.status(400).json({ message: 'Soubor není platný obrázek' });
    oldAvatar = row.avatarUrl;
    avatarUrl = saveAvatar(file.data, ext);
  } else if (['1', 'true', true].includes(fields.removeAvatar)) {
    oldAvatar = row.avatarUrl;
    avatarUrl = '';
  }

  db.prepare('UPDATE users SET displayName = ?, bio = ?, avatarUrl = ? WHERE uuid = ?')
    .run(displayName, bio, avatarUrl, row.uuid);
  if (oldAvatar && oldAvatar !== avatarUrl) removeAvatar(oldAvatar);

  res.json(toProfile(getRow(row.uuid)));
});

module.exports = router;
