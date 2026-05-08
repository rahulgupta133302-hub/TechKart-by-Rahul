const fs = require('fs');
const http = require('http');
const path = require('path');

const root = path.join(__dirname, '..');
const publicDir = path.join(root, 'client', 'public');
const srcDir = path.join(root, 'client', 'src');
const port = Number(process.env.PORT || 5173);

const types = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml'
};

function resolveFile(urlPath) {
  const clean = decodeURIComponent(urlPath.split('?')[0]);
  if (clean.startsWith('/src/')) return path.join(srcDir, clean.replace('/src/', ''));
  if (clean === '/') return path.join(publicDir, 'index.html');
  return path.join(publicDir, clean);
}

const server = http.createServer((req, res) => {
  let file = resolveFile(req.url || '/');

  if (!file.startsWith(publicDir) && !file.startsWith(srcDir)) {
    res.writeHead(403);
    return res.end('Forbidden');
  }

  if (!fs.existsSync(file) || fs.statSync(file).isDirectory()) {
    file = path.join(publicDir, '404.html');
  }

  const ext = path.extname(file);
  res.writeHead(file.endsWith('404.html') ? 404 : 200, {
    'Content-Type': types[ext] || 'application/octet-stream'
  });
  fs.createReadStream(file).pipe(res);
});

server.listen(port, () => {
  console.log(`TechKart static preview: http://localhost:${port}`);
});
