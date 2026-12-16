import { gradient, random, line, path, glow } from './scene.js'

export function roof(g, x, z, width, w, h, id) {
  if (x > w || x + width < 0) return
  g.save()
  g.translate(x, z)
  const depth = h - z + 1,
    ink = '#17162e'
  const rect = (x, y, w, h, color) => {
    g.fillStyle = color
    g.fillRect(x, y, w, h)
  }
  rect(0, 0, width, depth, gradient(g, 0, depth, '#472641', '#211b36', '#121429'))
  // Recessed windows, facade ribs, louvers and pipework.
  const step = id % 2 ? 62 : 82
  for (let a = 9; a < width - step; a += step) {
    if (x + a < -step || x + a > w) continue
    rect(a, 14, 5, depth, ink)
    rect(a + 5, 18, 1, depth, '#8d445e')
    for (let b = 36; b < depth; b += 64) {
      rect(a + 14, b, step - 20, 38, ink)
      if (random(a + b + id) > 0.78) {
        for (let i = 0; i < 6; i++) rect(a + 16, b + 4 + 5 * i, step - 24, 2, '#51304c')
      } else {
        const pane = (step - 27) / 3
        for (let i = 0; i < 3; i++) {
          const hot = random(a * 6 + b + i + id)
          rect(
            a + 17 + i * pane,
            b + 3,
            pane - 2,
            27,
            hot > 0.91 ? '#d77656' : hot > 0.72 ? '#76405b' : '#392749',
          )
          rect(a + 17 + i * pane, b + 4, pane - 2, 3, hot > 0.91 ? '#ffbf68' : '#593452')
        }
        rect(a + 14, b + 11, step - 20, 3, ink)
        rect(a + 14, b + 34, step - 20, 2, '#643553')
      }
    }
  }
  for (const a of [6, width - 12]) {
    rect(a, 12, 7, depth, ink)
    rect(a, 12, 1, depth, '#a95161')
    for (let b = 46; b < depth; b += 56) rect(a - 2, b, 11, 4, '#5c3552')
  }
  const span = Math.min(width - 9, 189)
  g.strokeStyle = ink
  g.lineWidth = 2
  g.beginPath()
  g.moveTo(width - span, 12)
  g.quadraticCurveTo(width - span * 0.55, 89, width - 5, 24)
  g.moveTo(width - span * 0.8, 12)
  g.quadraticCurveTo(width - span * 0.55, 70, width - 5, 24)
  g.stroke()
  rect(0, 0, width, 18, ink)
  rect(0, 0, width, 7, gradient(g, 0, 7, '#fff6b2', '#ffaf4f', '#ee6957'))
  rect(0, 8, width, 2, '#8b425c')
  rect(0, 18, width, 2, '#7d3a58')
  for (let a = 22; a < width - 60; a += 55) {
    rect(a, 3, 1.5, 4, '#a54c4a')
    rect(a + 8, 12, 24, 1, '#5f3351')
  }
  for (let i = 0; i < 3; i++) {
    g.save()
    g.translate(width - 35 + i * 10, 9)
    path(g, '#ffda69', 'M0 0H5L9 4L5 8H0L4 4Z')
    g.restore()
  }
  for (const a of [0, width - 3]) {
    rect(a, 0, 3, 26, '#ffa051')
    glow(g, a, 1, 19, '#ffb43477', '#ff783300')
  }
  g.restore()
}
export function crystal(g, x, y, time) {
  g.save()
  g.translate(x, y)
  const radius = 22 + Math.sin(time * 5) * 3
  glow(g, 0, 0, radius, '#fff694', '#ffb74400')
  path(g, '#2b1e43', 'M0 -14L10 0L0 14L-10 0Z')
  path(g, '#fffbd9', 'M0 -11L7.5 0L0 11L-7.5 0Z')
  path(g, '#ffc32d', 'M0 -8L6 0L0 9L-6 0Z')
  path(g, '#fff775', 'M0 -8L0 8L-6 0Z')
  path(g, 'white', 'M-6 -13L-5 -9L-1 -8L-5 -7L-6 -3L-7 -7L-11 -8L-7 -9Z')
  g.restore()
}

// Short, deterministic fragments for pickups, jumps and impacts.
export function burst(g, x, y, progress, color, dust) {
  g.save()
  g.translate(x, y)
  g.globalAlpha = 1 - progress * progress
  const distance = 1 - (1 - progress) ** 2
  for (let i = 0; i < 10; i++) {
    const angle = dust ? -Math.PI * (0.55 + random(i + 3) * 0.45) : (i * Math.PI) / 5
    const size = 12 + random(i + 32) * 24
    const dx = Math.cos(angle) * size,
      dy = Math.sin(angle) * size * (dust ? 0.54 : 1)
    const tail = Math.max(0, distance - 0.28 * (1 - progress))
    line(g, i % 3 ? color : '#fffbd5', 2.3 - progress * 2, dx * tail, dy * tail, dx * distance, dy * distance)
  }
  g.restore()
}
