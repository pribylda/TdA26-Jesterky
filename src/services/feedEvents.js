// Fáze 4: informační kanál – ukládání příspěvků do databáze a jejich rozeslání přes SSE.
// Ruční příspěvky (type = manual) píše lektor, automatické události (type = system) vznikají samy.
const crypto = require('crypto');
const db = require('../db');
const config = require('../config');
const sse = require('./sse');
const { HttpError } = require('./multipart');

const now = () => new Date().toISOString();

/** Řádek z databáze → JSON podle API. */
function toPost(row) {
  const p = {
    uuid: row.uuid, type: row.type, message: row.message,
    edited: !!row.edited, createdAt: row.createdAt, updatedAt: row.updatedAt,
  };
  if (row.type === 'system') p.event = row.event;
  return p;
}

const getRow = (courseId, uuid) =>
  db.prepare('SELECT * FROM feed_posts WHERE uuid = ? AND courseId = ?').get(uuid, courseId);

/** Kanál kurzu od nejnovějšího příspěvku. */
function listFeed(courseId) {
  return db.prepare('SELECT * FROM feed_posts WHERE courseId = ? ORDER BY createdAt DESC, rowid DESC')
    .all(courseId).map(toPost);
}

/** Ověří text příspěvku (povinný, neprázdný, max. délka). */
function cleanMessage(v) {
  if (typeof v !== 'string' || !v.trim()) throw new HttpError(400, 'Pole message je povinné');
  const s = v.trim();
  if (s.length > config.FEED_MESSAGE_MAX)
    throw new HttpError(400, `Příspěvek může mít nejvýše ${config.FEED_MESSAGE_MAX} znaků`);
  return s;
}

function insert(courseId, type, event, message) {
  const uuid = crypto.randomUUID(), t = now();
  db.prepare(`INSERT INTO feed_posts (uuid, courseId, type, event, message, edited, createdAt, updatedAt)
              VALUES (?,?,?,?,?,0,?,?)`).run(uuid, courseId, type, event, message, t, t);
  const post = toPost(getRow(courseId, uuid));
  sse.publish(courseId, 'created', post);   // uloženo v DB → hned odesláno všem připojeným
  sse.publish(courseId, 'new_post', post);  // totéž pod názvem z OpenAPI příkladu (pro jiné klienty)
  return post;
}

/** Příspěvek lektora. */
const createPost = (courseId, body) =>
  insert(courseId, 'manual', null, cleanMessage(body && body.message));

/** Automatická událost (nový materiál, nový kvíz …). Chyba kanálu nikdy nesmí shodit hlavní akci. */
function createEvent(courseId, event, message) {
  try { return insert(courseId, 'system', event, message); }
  catch (e) { console.error('Feed: událost se nepodařilo uložit', e); return null; }
}

/** Úprava ručního příspěvku; označí ho jako upravený. */
function updatePost(courseId, uuid, body) {
  const row = getRow(courseId, uuid);
  if (!row) throw new HttpError(404, 'Příspěvek nenalezen');
  if (row.type !== 'manual') throw new HttpError(403, 'Automatické události nelze upravovat');
  const message = cleanMessage(body && body.message);
  db.prepare('UPDATE feed_posts SET message = ?, edited = 1, updatedAt = ? WHERE uuid = ?')
    .run(message, now(), uuid);
  const post = toPost(getRow(courseId, uuid));
  sse.publish(courseId, 'updated', post);
  return post;
}

function deletePost(courseId, uuid) {
  const row = getRow(courseId, uuid);
  if (!row) throw new HttpError(404, 'Příspěvek nenalezen');
  db.prepare('DELETE FROM feed_posts WHERE uuid = ?').run(uuid);
  sse.publish(courseId, 'deleted', { uuid });
}

module.exports = { toPost, listFeed, createPost, createEvent, updatePost, deletePost };
