// Learning-platform runner: one disposable, locked-down Docker container per lab session,
// streamed to the browser terminal (xterm.js) over WebSocket.
const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { WebSocketServer } = require('ws');
const pty = require('node-pty');

const PORT = process.env.PORT || 8080;
const TOKEN = process.env.RUNNER_TOKEN;               // shared secret; set it
const LABS_DIR = path.resolve(process.env.LABS_DIR || path.join(__dirname, '..', 'labs'));
const MAX_SESSIONS = Number(process.env.MAX_SESSIONS || 10);
const SESSION_MINUTES = Number(process.env.SESSION_MINUTES || 30);
const ALLOWED_IMAGES = new Set((process.env.ALLOWED_IMAGES || 'lab-node,lab-python,lab-go,lab-java,lab-security').split(','));
if (!TOKEN) { console.error('Set RUNNER_TOKEN'); process.exit(1); }

let active = 0;
const server = http.createServer((req, res) => {
  if (req.url === '/health') { res.end('ok'); return; }
  res.statusCode = 404; res.end();
});
const wss = new WebSocketServer({ server, path: '/term' });

function loadLab(id) {
  if (!/^[a-z0-9-]+$/.test(id)) return null;           // no path traversal
  const f = path.join(LABS_DIR, id + '.json');
  if (!f.startsWith(LABS_DIR) || !fs.existsSync(f)) return null;
  return JSON.parse(fs.readFileSync(f, 'utf8'));
}

wss.on('connection', (ws, req) => {
  const u = new URL(req.url, 'http://x');
  const given = Buffer.from(u.searchParams.get('token') || '');
  const want = Buffer.from(TOKEN);
  if (given.length !== want.length || !crypto.timingSafeEqual(given, want)) return ws.close(4401, 'unauthorized');
  const lab = loadLab(u.searchParams.get('lab') || '');
  if (!lab || !ALLOWED_IMAGES.has(lab.image)) return ws.close(4404, 'unknown lab');
  if (active >= MAX_SESSIONS) return ws.close(4429, 'busy, try again soon');

  const name = 'lab-' + crypto.randomBytes(6).toString('hex');
  const args = ['run', '--rm', '-it', '--name', name,
    '--network', lab.network === 'internal' ? 'lab-internal' : 'none',  // default: no network at all
    '--memory', lab.memory || '512m', '--cpus', String(lab.cpus || 1), '--pids-limit', '256',
    '--cap-drop', 'ALL', '--security-opt', 'no-new-privileges',
    '--read-only', '--tmpfs', '/tmp:rw,size=128m', '--tmpfs', '/home/learner:rw,exec,size=256m,uid=1000',
    '--user', '1000:1000', '--workdir', '/home/learner'];
  // seed starter files from the lab manifest via env (base64 JSON), unpacked by the image entrypoint
  args.push('-e', 'LAB_FILES=' + Buffer.from(JSON.stringify(lab.files || {})).toString('base64'));
  args.push(lab.image, '/entrypoint.sh');

  active++;
  const term = pty.spawn('docker', args, { name: 'xterm-256color', cols: 100, rows: 30 });
  term.onData(d => ws.readyState === 1 && ws.send(d));
  const kill = () => { try { term.kill(); } catch {} require('child_process').spawn('docker', ['rm', '-f', name]); };
  const timer = setTimeout(() => { ws.send('\r\n[session time limit reached]\r\n'); kill(); }, SESSION_MINUTES * 60e3);
  term.onExit(() => { clearTimeout(timer); active--; ws.close(); });
  ws.on('message', m => {
    const s = m.toString();
    if (s.startsWith('\u0000resize:')) { const [c, r] = s.slice(8).split('x').map(Number); if (c > 0 && r > 0) term.resize(c, r); }
    else term.write(s);
  });
  ws.on('close', () => { clearTimeout(timer); kill(); });
});
server.listen(PORT, () => console.log('runner on :' + PORT));
