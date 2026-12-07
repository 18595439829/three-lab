// 极简静态服务器：服务 3dtiles-lab 目录，带 CORS，零依赖
// 用法：node serve-lab.cjs  （然后浏览器访问 http://localhost:8082/tileset.json）
const http = require('http');
const fs = require('fs');
const path = require('path');

// 自动查找 3dtiles-lab：优先脚本同目录，其次上级/tests、上级，再当前工作目录
const candidates = [
  path.join(__dirname, '3dtiles-lab'),
  path.join(__dirname, 'tests', '3dtiles-lab'),
  path.join(__dirname, '..', 'tests', '3dtiles-lab'),
  path.join(__dirname, '..', '3dtiles-lab'),
  path.join(process.cwd(), 'tests', '3dtiles-lab'),
  path.join(process.cwd(), '3dtiles-lab'),
];
const ROOT = candidates.find(p => fs.existsSync(path.join(p, 'tileset.json')));
if (!ROOT) {
  console.error('找不到 3dtiles-lab/tileset.json，已查找：\n' + candidates.join('\n'));
  process.exit(1);
}
const PORT = 8082;
const MIME = { '.json': 'application/json', '.glb': 'model/gltf-binary' };

http.createServer((req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Headers', '*');
  if (req.method === 'OPTIONS') { res.writeHead(204); return res.end(); }

  const rel = decodeURIComponent(req.url.split('?')[0]);
  const file = path.join(ROOT, path.normalize(rel).replace(/^(\.\.[\/\\])+/, ''));
  if (!file.startsWith(ROOT)) { res.writeHead(403); return res.end('forbidden'); }

  fs.readFile(file, (err, buf) => {
    if (err) { res.writeHead(404); return res.end('not found'); }
    res.writeHead(200, { 'Content-Type': MIME[path.extname(file)] || 'application/octet-stream' });
    res.end(buf);
  });
}).listen(PORT, () => console.log(`3D Tiles lab serving at http://localhost:${PORT}/tileset.json\nROOT = ${ROOT}`));
