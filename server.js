// Tinytown local server: serves the game and keeps saved cities as files in ./saves
// Run:  node server.js   then open http://127.0.0.1:8796
const http = require('http'), fs = require('fs'), path = require('path');
const ROOT = __dirname, SAVES = path.join(ROOT, 'saves'), PORT = +process.env.PORT || 8796;
const MAX = 40 * 1024 * 1024; // a big city is a few hundred KB; this is just a safety cap

// city names become file names: keep them plain
const clean = n => String(n || '').replace(/[^A-Za-z0-9 _-]+/g, '').trim().slice(0, 60);
const fileOf = n => path.join(SAVES, clean(n) + '.json');
const send = (r, code, body, type = 'application/json') => { r.writeHead(code, { 'Content-Type': type, 'Cache-Control': 'no-store' }); r.end(typeof body === 'string' || Buffer.isBuffer(body) ? body : JSON.stringify(body)); };

function list() {
  if (!fs.existsSync(SAVES)) return [];
  return fs.readdirSync(SAVES).filter(f => f.endsWith('.json')).map(f => {
    const full = path.join(SAVES, f), at = fs.statSync(full).mtimeMs;
    let d = {}; try { d = JSON.parse(fs.readFileSync(full, 'utf8')); } catch (e) {}
    return { name: f.slice(0, -5), at, pop: d.st?.pop || 0, month: d.st?.month || 0, cols: d.cols || 44, rows: d.rows || 30 };
  }).sort((a, b) => b.at - a.at);
}

http.createServer((q, r) => {
  const url = new URL(q.url, 'http://x'), p = decodeURIComponent(url.pathname);
  if (p === '/api/cities' && q.method === 'GET') return send(r, 200, { dir: SAVES, cities: list() });
  if (p.startsWith('/api/cities/')) {
    const name = clean(p.slice(12));
    if (!name) return send(r, 400, { error: 'Give the city a name.' });
    const f = fileOf(name);
    if (q.method === 'GET') return fs.readFile(f, (e, d) => e ? send(r, 404, { error: 'No such city.' }) : send(r, 200, d));
    if (q.method === 'DELETE') return fs.unlink(f, e => send(r, e ? 404 : 200, { ok: !e }));
    if (q.method === 'PUT') {
      const parts = []; let size = 0, big = false;
      q.on('data', c => { size += c.length; if (size > MAX) { big = true; q.destroy(); } else parts.push(c); });
      q.on('end', () => {
        if (big) return send(r, 413, { error: 'Too big.' });
        const body = Buffer.concat(parts).toString('utf8');
        try { const d = JSON.parse(body); if (!d.st || !d.kind) throw 0; } catch (e) { return send(r, 400, { error: 'Not a Tinytown city.' }); }
        fs.mkdirSync(SAVES, { recursive: true });
        fs.writeFile(f, body, e => e ? send(r, 500, { error: 'Could not write the file.' }) : send(r, 200, { ok: true, name, file: f }));
      });
      return;
    }
    return send(r, 405, { error: 'Method not allowed.' });
  }
  // static files from this folder
  const f = path.join(ROOT, path.normalize(p === '/' ? '/index.html' : p));
  if (!f.startsWith(ROOT) || f.startsWith(SAVES)) return send(r, 404, 'nf', 'text/plain');
  fs.readFile(f, (e, d) => e ? send(r, 404, 'nf', 'text/plain') : send(r, 200, d, f.endsWith('.html') ? 'text/html; charset=utf-8' : f.endsWith('.js') ? 'text/javascript' : 'text/plain'));
}).listen(PORT, '127.0.0.1', () => console.log(`Tinytown on http://127.0.0.1:${PORT}  (saves go to ${SAVES})`));
