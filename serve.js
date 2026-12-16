import http from 'node:http'
import fs from 'node:fs'
const files = {
  '/': 'index.html',
  '/index.html': 'index.html',
  '/game.js': 'game.js',
  '/scene.js': 'scene.js',
  '/runner.js': 'runner.js',
  '/rooftop.js': 'rooftop.js',
  '/style.css': 'style.css',
}
http
  .createServer((q, r) => {
    let f = files[q.url.split('?')[0]]
    if (!f) {
      r.writeHead(404)
      return r.end()
    }
    r.setHeader(
      'Content-Type',
      f.endsWith('js')
        ? 'application/javascript'
        : f.endsWith('css')
          ? 'text/css'
          : 'text/html; charset=utf-8',
    )
    fs.createReadStream(f).pipe(r)
  })
  .listen(Number(process.env.PORT || 5173), process.env.HOST || '127.0.0.1')
