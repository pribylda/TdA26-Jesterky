// Bezpečnostní hlavičky a ochrana proti CSRF.
const CSP = [
  "default-src 'self'",
  "script-src 'self'",              // žádné inline skripty
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: https: http:", // povoluje náhledy kurzů z URL adres
  "font-src 'self'",
  "connect-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",         // stránku nelze vložit do cizího iframe
].join('; ');

function securityHeaders(req, res, next) {
  res.setHeader('Content-Security-Policy', CSP);
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('Referrer-Policy', 'same-origin');
  if (req.path.startsWith('/api')) res.setHeader('Cache-Control', 'no-store');
  next();
}

// Požadavky měnící data musí přijít z naší vlastní stránky (kontrola hlavičky Origin).
function sameOriginOnly(req, res, next) {
  if (['GET', 'HEAD', 'OPTIONS'].includes(req.method)) return next();
  const origin = req.headers.origin;
  if (origin) {
    let host;
    try { host = new URL(origin).host; } catch { host = null; }
    if (host !== req.headers.host) return res.status(403).json({ message: 'Forbidden' });
  }
  next();
}

module.exports = { securityHeaders, sameOriginOnly };
