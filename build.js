import { mkdirSync, copyFileSync } from 'node:fs'
mkdirSync('dist', { recursive: true })
for (let f of ['index.html', 'style.css', 'game.js', 'scene.js', 'runner.js', 'rooftop.js'])
  copyFileSync(f, 'dist/' + f)
