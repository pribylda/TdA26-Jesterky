// Správa životního cyklu kurzů – mazání kurzu včetně souborů na disku a automatické
// odstraňování kurzů po uplynutí nastaveného počtu dnů od uzavření.
const db = require('../db');
const config = require('../config');
const { removeFile, removeCoverImage } = require('./files');
const sse = require('./sse');

const MS_PER_DAY = 24 * 60 * 60 * 1000;

/**
 * Zjistí, zda od data uzavření kurzu (closedAt) uplynulo alespoň retentionDays dnů.
 */
function isCourseExpired(closedAt, nowMs = Date.now(), retentionDays = config.COURSE_RETENTION_DAYS) {
  if (!closedAt) return false;
  const closedMs = Date.parse(closedAt);
  if (!Number.isFinite(closedMs)) return false;
  return nowMs >= closedMs + retentionDays * MS_PER_DAY;
}

/**
 * Smaže kurz z databáze (kaskádně i materiály, kvízy, novinky a recenze)
 * a uklidí jeho soubory na disku i otevřená SSE spojení.
 */
function deleteCourse(course) {
  if (!course || !course.uuid) return false;
  const files = db.prepare("SELECT storedName FROM materials WHERE courseId = ? AND type = 'file'").all(course.uuid);
  const r = db.prepare('DELETE FROM courses WHERE uuid = ?').run(course.uuid);
  if (r.changes) {
    files.forEach(f => removeFile(f.storedName));
    if (course.imageUrl) removeCoverImage(course.imageUrl);
    sse.closeCourse(course.uuid);
  }
  return r.changes > 0;
}

/**
 * Smaže všechny kurzy, od jejichž uzavření uplynulo alespoň COURSE_RETENTION_DAYS dnů.
 * Vrací počet smazaných kurzů.
 */
function purgeExpiredCourses(nowMs = Date.now()) {
  const candidates = db.prepare("SELECT uuid, closedAt, imageUrl FROM courses WHERE closedAt != ''").all();
  let deleted = 0;
  for (const c of candidates) {
    if (isCourseExpired(c.closedAt, nowMs) && deleteCourse(c)) deleted++;
  }
  if (deleted > 0) {
    console.log(`🗑️  Automaticky smazáno ${deleted} ${deleted === 1 ? 'kurz' : deleted < 5 ? 'kurzy' : 'kurzů'} po ${config.COURSE_RETENTION_DAYS} dnech od uzavření.`);
  }
  return deleted;
}

/**
 * Provede počáteční úklid expirovaných kurzů a spustí periodickou kontrolu na pozadí.
 */
function startCourseCleanup() {
  purgeExpiredCourses();
  return setInterval(() => purgeExpiredCourses(), config.COURSE_CLEANUP_INTERVAL_MS).unref();
}

module.exports = {
  MS_PER_DAY,
  isCourseExpired,
  deleteCourse,
  purgeExpiredCourses,
  startCourseCleanup,
};
