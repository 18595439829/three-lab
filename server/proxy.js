import http from 'node:http';
import https from 'node:https';

http.createServer((req, res) => {
  const target = 'https://data.mars3d.cn' + req.url;
  https.get(target, upstream => {
    res.writeHead(upstream.statusCode, {
      'Access-Control-Allow-Origin': '*',
      'Content-Type': upstream.headers['content-type'] || 'application/octet-stream'
    });
    upstream.pipe(res);
  }).on('error', e => { res.writeHead(502); res.end(String(e)); });
}).listen(8081, () => console.log('proxy ready: http://localhost:8081'));
