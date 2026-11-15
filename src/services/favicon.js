// Stažení faviconu cílové stránky odkazu.
// Server stahuje adresy zadané uživatelem, proto je zde ochrana proti SSRF:
// jen http/https, žádné privátní / lokální IP adresy (kontrola přímo při navázání spojení,
// takže ji nelze obejít přesměrováním ani DNS rebindingem), časový i velikostní limit.
// Favicon se uloží na náš server, prohlížeč studenta tak nekontaktuje cizí web.
const fs = require('fs');
const net = require('net');
const dns = require('dns');
const path = require('path');
const http = require('http');
const https = require('https');
const crypto = require('crypto');
const config = require('../config');
const { FAVICON_DIR } = require('./files');

const MAX_ICON = 100 * 1024;
const MAX_HTML = 256 * 1024;

const blocked = new net.BlockList();
[
  ['0.0.0.0', 8], ['10.0.0.0', 8], ['100.64.0.0', 10], ['127.0.0.0', 8], ['169.254.0.0', 16],
  ['172.16.0.0', 12], ['192.0.0.0', 24], ['192.168.0.0', 16], ['198.18.0.0', 15], ['224.0.0.0', 3],
].forEach(([a, p]) => blocked.addSubnet(a, p, 'ipv4'));
[
  ['::', 128], ['::1', 128], ['64:ff9b::', 96], ['100::', 64],
  ['2001:db8::', 32], ['fc00::', 7], ['fe80::', 10], ['ff00::', 8],
].forEach(([a, p]) => blocked.addSubnet(a, p, 'ipv6'));

function isPublicIp(ip) {
  if (config.FAVICON_ALLOW_PRIVATE) return true;
  const fam = net.isIP(ip);
  return fam !== 0 && !blocked.check(ip, fam === 4 ? 'ipv4' : 'ipv6');
}

// Vlastní DNS překlad: odmítne adresy, které nejsou veřejné.
function safeLookup(hostname, opts, cb) {
  if (typeof opts === 'function') { cb = opts; opts = {}; }
  dns.lookup(hostname, { all: true }, (err, addrs) => {
    if (err) return cb(err);
    const ok = addrs.filter(a => isPublicIp(a.address));
    if (!ok.length) return cb(new Error('Adresa není povolená'));
    if (opts && opts.all) return cb(null, ok);
    cb(null, ok[0].address, ok[0].family);
  });
}

// GET s limity; sleduje max. 3 přesměrování (každé se znovu kontroluje).
function get(urlStr, { maxBytes, redirects = 3 }) {
  return new Promise((resolve, reject) => {
    let u;
    try { u = new URL(urlStr); } catch { return reject(new Error('Neplatná URL')); }
    if (u.protocol !== 'http:' && u.protocol !== 'https:') return reject(new Error('Nepovolený protokol'));
    const host = u.hostname.replace(/^\[|\]$/g, '');
    if (net.isIP(host) && !isPublicIp(host)) return reject(new Error('Adresa není povolená'));

    const lib = u.protocol === 'https:' ? https : http;
    const req = lib.request(u, {
      method: 'GET', lookup: safeLookup, timeout: config.FAVICON_TIMEOUT_MS,
      headers: { 'User-Agent': 'TdA-Favicon/1.0', Accept: '*/*' },
    }, res => {
      if ([301, 302, 303, 307, 308].includes(res.statusCode) && res.headers.location) {
        res.resume();
        if (redirects <= 0) return reject(new Error('Příliš mnoho přesměrování'));
        let next;
        try { next = new URL(res.headers.location, u).href; } catch { return reject(new Error('Neplatné přesměrování')); }
        return get(next, { maxBytes, redirects: redirects - 1 }).then(resolve, reject);
      }
      const chunks = []; let size = 0;
      res.on('data', c => {
        size += c.length;
        chunks.push(c);
        if (size > maxBytes) { res.destroy(); resolve({ status: res.statusCode, body: Buffer.concat(chunks).slice(0, maxBytes), truncated: true, url: u.href }); }
      });
      res.on('end', () => resolve({ status: res.statusCode, body: Buffer.concat(chunks), truncated: false, url: u.href }));
      res.on('error', reject);
    });
    req.on('timeout', () => req.destroy(new Error('Časový limit')));
    req.on('error', reject);
    req.end();
  });
}

// Podle začátku souboru poznáme obrázek (SVG záměrně nepodporujeme – může obsahovat skripty).
function sniffImage(b) {
  if (b.length < 8) return null;
  if (b[0] === 0x89 && b.slice(1, 4).toString() === 'PNG') return 'png';
  if (b[0] === 0 && b[1] === 0 && b[2] === 1 && b[3] === 0) return 'ico';
  if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return 'jpg';
  if (b.slice(0, 4).toString() === 'GIF8') return 'gif';
  if (b.slice(0, 4).toString() === 'RIFF' && b.slice(8, 12).toString() === 'WEBP') return 'webp';
  return null;
}

// Najde v HTML odkaz na ikonu (<link rel="icon" href="...">).
function iconFromHtml(html, baseUrl) {
  for (const tag of html.match(/<link\b[^>]*>/gi) || []) {
    const rel = /\brel\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/i.exec(tag);
    const href = /\bhref\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/i.exec(tag);
    if (!rel || !href) continue;
    const r = (rel[1] || rel[2] || rel[3]).toLowerCase().split(/\s+/);
    if (!r.includes('icon') && !r.includes('shortcut')) continue;
    try { return new URL((href[1] || href[2] || href[3]).replace(/&amp;/g, '&'), baseUrl).href; } catch { /* další */ }
  }
  return null;
}

const cache = new Map(); // hostname -> název souboru

async function download(pageUrl) {
  const host = new URL(pageUrl).hostname;
  if (cache.has(host) && fs.existsSync(path.join(FAVICON_DIR, cache.get(host)))) return cache.get(host);

  const candidates = [];
  try {
    const page = await get(pageUrl, { maxBytes: MAX_HTML });
    if (page.status === 200) {
      const fromHtml = iconFromHtml(page.body.toString('utf8'), page.url);
      if (fromHtml) candidates.push(fromHtml);
    }
  } catch { /* zkusíme /favicon.ico */ }
  candidates.push(new URL('/favicon.ico', pageUrl).href);

  for (const c of candidates) {
    try {
      const r = await get(c, { maxBytes: MAX_ICON });
      if (r.status !== 200 || r.truncated) continue;
      const ext = sniffImage(r.body);
      if (!ext) continue;
      const name = crypto.createHash('sha256').update(host).digest('hex').slice(0, 32) + '.' + ext;
      fs.writeFileSync(path.join(FAVICON_DIR, name), r.body);
      cache.set(host, name);
      return name;
    } catch { /* další kandidát */ }
  }
  return null;
}

/** Vrátí název staženého faviconu, nebo null (nedostupný, pomalý, nepovolený…). Nikdy nevyhodí chybu. */
function fetchFavicon(pageUrl) {
  const limit = new Promise(res => setTimeout(() => res(null), config.FAVICON_TIMEOUT_MS + 500).unref());
  return Promise.race([download(pageUrl).catch(() => null), limit]);
}

module.exports = { fetchFavicon, isPublicIp };
