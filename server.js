const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 8080;
const ROOT = __dirname;

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.mp4': 'video/mp4',
  '.ico': 'image/x-icon',
  '.json': 'application/json'
};

const server = http.createServer((req, res) => {
  const cleanUrl = (req.url || '/').split('?')[0];
  let targetFile = cleanUrl === '/' ? 'index.html' : cleanUrl;

  if (/^\/profile\/[^/]+\/?$/i.test(cleanUrl)) {
    targetFile = 'profile.html';
  } else if (/^\/location\/[^/]+\/?$/i.test(cleanUrl)) {
    targetFile = 'location-detail.html';
  } else if (!path.extname(cleanUrl) && fs.existsSync(path.join(ROOT, `${cleanUrl}.html`))) {
    targetFile = `${cleanUrl}.html`;
  }

  let filePath = path.join(ROOT, targetFile);
  filePath = path.normalize(filePath);

  if (!filePath.startsWith(ROOT)) {
    res.writeHead(403);
    return res.end('Forbidden');
  }

  fs.readFile(filePath, (err, content) => {
    if (err) {
      res.writeHead(404, { 'Content-Type': 'text/plain' });
      return res.end('Not Found');
    }
    const ext = path.extname(filePath).toLowerCase();
    const headers = { 'Content-Type': MIME[ext] || 'application/octet-stream' };
    if (['.webp', '.png', '.jpg', '.jpeg', '.svg', '.mp4'].includes(ext)) {
      headers['Cache-Control'] = 'public, max-age=31536000, immutable';
    }
    res.writeHead(200, headers);
    res.end(content);
  });
});

server.listen(PORT, '127.0.0.1', () => {
  console.log(`BABESINCHENAI server running at http://localhost:${PORT}`);
});
