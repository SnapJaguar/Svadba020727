// Простой статический сервер для локальной проверки сайта (в т.ч. с телефона).
// Запуск:  node serve.js        (порт по умолчанию 8000)
//          node serve.js 3000   (другой порт)
const http = require('http');
const fs = require('fs');
const path = require('path');
const os = require('os');

const root = __dirname;
const port = Number(process.argv[2]) || 8000;
const RESPONSES_FILE = path.join(root, 'responses.json');

const types = {
  '.html': 'text/html; charset=utf-8',
  '.htm': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.mp3': 'audio/mpeg',
};

const server = http.createServer((req, res) => {
  let urlPath = decodeURIComponent(req.url.split('?')[0]);

  // Handle RSVP API
  if (req.method === 'POST' && urlPath === '/api/rsvp') {
    let body = '';
    req.on('data', chunk => { body += chunk.toString(); });
    req.on('end', () => {
      try {
        const data = JSON.parse(body);
        data.timestamp = new Date().toISOString();
        
        let current = [];
        if (fs.existsSync(RESPONSES_FILE)) {
          current = JSON.parse(fs.readFileSync(RESPONSES_FILE, 'utf8'));
        }
        current.push(data);
        fs.writeFileSync(RESPONSES_FILE, JSON.stringify(current, null, 2));
        
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ status: 'ok' }));
      } catch (e) {
        res.writeHead(400).end('Bad Request');
      }
    });
    return;
  }

  if (urlPath === '/') urlPath = '/index.html';

  const filePath = path.join(root, path.normalize(urlPath));
  if (!filePath.startsWith(root)) {
    res.writeHead(403).end('Forbidden');
    return;
  }

  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' }).end('Не найдено: ' + urlPath);
      return;
    }
    res.writeHead(200, {
      'Content-Type': types[path.extname(filePath).toLowerCase()] || 'application/octet-stream',
      'Cache-Control': 'no-cache',
    }).end(data);
  });
});

server.listen(port, '0.0.0.0', () => {
  const nets = os.networkInterfaces();
  const ips = [];
  for (const name of Object.keys(nets)) {
    for (const net of nets[name] || []) {
      if (net.family === 'IPv4' && !net.internal) ips.push(net.address);
    }
  }
  console.log('Сервер запущен:');
  console.log('  Локально:    http://localhost:' + port + '/');
  ips.forEach((ip) => console.log('  В сети Wi-Fi: http://' + ip + ':' + port + '/'));
  console.log('Остановить: Ctrl+C');
});

