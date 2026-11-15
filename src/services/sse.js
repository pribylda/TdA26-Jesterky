// Fáze 4: Server-Sent Events – trvalá spojení prohlížečů, do kterých server posílá novinky kurzu.
// Každý kurz má vlastní skupinu odběratelů (courseId -> Set odpovědí).
const config = require('../config');

const clients = new Map(); // courseId -> Set<res>

/** Otevře SSE stream pro daný kurz; spojení se uklidí samo, když ho prohlížeč zavře. */
function subscribe(courseId, req, res) {
  res.writeHead(200, {
    'Content-Type': 'text/event-stream; charset=utf-8',
    'Cache-Control': 'no-cache, no-transform',
    'Connection': 'keep-alive',
    'X-Accel-Buffering': 'no',          // nginx a další proxy nesmí odpověď bufferovat
  });
  res.write('retry: 3000\n: connected\n\n'); // po výpadku se prohlížeč připojí znovu za 3 s

  let set = clients.get(courseId);
  if (!set) clients.set(courseId, set = new Set());
  set.add(res);

  // Heartbeat: bez dat by proxy po chvíli tiché spojení zahodila.
  const timer = setInterval(() => res.write(': ping\n\n'), config.SSE_HEARTBEAT_MS);
  req.on('close', () => {
    clearInterval(timer);
    set.delete(res);
    if (!set.size) clients.delete(courseId);
  });
}

/** Pošle událost všem, kdo mají otevřený kanál daného kurzu. data se serializuje do JSON. */
function publish(courseId, event, data) {
  const set = clients.get(courseId);
  if (!set) return;
  const msg = `event: ${event}\ndata: ${JSON.stringify(data)}\n\n`;
  for (const res of set) res.write(msg);
}

/** Zavře všechna spojení kurzu (po smazání kurzu). */
function closeCourse(courseId) {
  const set = clients.get(courseId);
  if (!set) return;
  for (const res of set) res.end();
  clients.delete(courseId);
}

const clientCount = courseId => clients.get(courseId)?.size || 0;

module.exports = { subscribe, publish, closeCourse, clientCount };
