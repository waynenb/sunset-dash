// Scenery is drawn once per viewport. The skyline strips wrap at different speeds.
export const random = (n) => (((Math.sin(n * 127.1 + 311.7) * 43758.5453) % 1) + 1) % 1
export function gradient(g, y, end, ...colors) {
  const paint = g.createLinearGradient(0, y, 0, end)
  colors.forEach((color, i) => paint.addColorStop(i / (colors.length - 1), color))
  return paint
}
export function glow(g, x, y, r, center, edge) {
  const paint = g.createRadialGradient(x, y, 0, x, y, r)
  paint.addColorStop(0, center)
  paint.addColorStop(1, edge)
  g.fillStyle = paint
  g.fillRect(x - r, y - r, 2 * r, 2 * r)
}
export function path(g, color, shape) {
  g.fillStyle = color
  g.fill(new Path2D(shape))
}
export function line(g, color, width, x, y, x2, y2) {
  g.strokeStyle = color
  g.lineWidth = width
  g.beginPath()
  g.moveTo(x, y)
  g.lineTo(x2, y2)
  g.stroke()
}
function cloud(g, x, y, width, height, tint, rim) {
  g.save()
  g.translate(x, y)
  g.scale(width / 300, Math.min(height, Math.abs(width) * 0.134) / 60)
  const bank =
    'M0 2L38 -3Q59 -15 82 -12Q93 -28 115 -25Q144 -67 190 -48Q226 -41 229 -21Q252 -26 272 -7L318 0L235 4L259 7L88 4L174 1Z'
  path(g, rim, bank)
  g.translate(0, -3)
  path(g, gradient(g, -58, 2, tint, rim), bank)
  path(g, tint, 'M40 -2Q81 -11 103 -11Q117 -21 142 -18Q157 -25 180 -23L145 -15L195 -14L130 -9L240 -6L100 -5Z')
  path(g, rim, 'M-26 10L104 6L156 8ZM15 -1L68 -5L117 -3ZM183 12L246 9L338 12Z')
  g.restore()
}
function sunset(g, w, h, sx, sy, r, base) {
  g.fillStyle = gradient(g, 0, sy + r * 1.25, '#594192', '#b65796', '#fa6375', '#ff9962', '#ffda82')
  g.fillRect(0, 0, w, h)
  glow(g, sx, sy, r * 2.2, '#fff189bb', '#ff792700')
  for (let i = 0; i < 155; i++) {
    const x = random(i + 12) * w,
      y = random(i + 315) * sy,
      a = random(i * 3)
    g.fillStyle = '#fff7d0aa'
    g.fillRect(x, y, a * 1.25, a * 1.25)
    if (a > 0.956) {
      g.fillRect(x - 2, y, 5, 0.6)
      g.fillRect(x, y - 2, 0.6, 5)
    }
  }
  // Long tapered cirrus and small banks lit from below.
  cloud(g, -0.15 * w, 0.46 * sy, 0.51 * w, 0.24 * sy, '#78409388', '#ff928a96')
  cloud(g, 1.16 * w, 0.45 * sy, -0.49 * w, 0.19 * sy, '#85408b99', '#ffb484b0')
  cloud(g, 0.68 * w, sy * 0.72, -0.28 * w, 0.11 * sy, '#e9547588', '#ffbc79b0')
  cloud(g, 1.15 * w, sy + 0.31 * r, -0.34 * w, 0.5 * r, '#d8547b', '#ffb663')
  cloud(g, -0.2 * w, sy + 0.36 * r, 0.58 * w, 0.42 * r, '#e84f7580', '#ffbe6990')
  cloud(g, 0.32 * w, sy + 0.64 * r, 0.33 * w, 0.2 * r, '#ff876e', '#ffd275')
  for (let i = 0; i < 55; i++) {
    const x = random(i + 224) * w,
      y = (0.17 + random(i + 309)) * sy,
      length = (0.035 + random(i + 47) * 0.19) * w
    g.save()
    g.translate(x, y)
    g.scale(length, random(i) * 2.5 + 0.45)
    path(g, i % 3 ? '#ffbc9055' : '#ff789f55', 'M-.5 0L.27 -1L.5 -.8Z')
    g.restore()
  }
  // A thin contrail.
  g.save()
  g.translate(w * 0.584, sy * 0.22)
  g.rotate(-0.43)
  g.scale(r, r)
  path(g, '#ffe1bc99', 'M0 0L-1.22 .014L-.042 -.008Z')
  path(g, '#fffbd6', 'M0 0L-.11 .004L-.016 -.012Z')
  g.restore()

  glow(g, sx, sy, r * 1.57, '#ffffb9ff', '#ffad3800')
  glow(g, sx, sy, r * 1.12, '#fffee6', '#fff99100')
  g.save()
  g.beginPath()
  g.arc(sx, sy, r, 0, Math.PI * 2)
  g.clip()
  g.fillStyle = gradient(g, sy - r, sy + r, '#ffffef', '#fffcc3', '#ffe378')
  g.fillRect(sx - r, sy - r, r * 2, r * 1.18)
  for (let i = 0; i < 10; i++) g.fillRect(sx - r, sy + r * (0.18 + i * 0.085), r * 2, r * (0.079 - i * 0.005))
  g.restore()
  cloud(g, sx + r * 0.52, sy + r * 0.43, r * 1.28, r * 0.17, '#ff9874ba', '#ffda84')
  cloud(g, sx - r * 1.95, sy + r * 0.7, r * 1.42, r * 0.18, '#ff996d', '#ffde80')
  // Ridgelines become warmer in the distance.
  for (let ridge = 0; ridge < 2; ridge++) {
    g.beginPath()
    g.moveTo(0, h)
    for (let i = 0; i <= 160; i++) {
      const a = i / 160
      const peak = Math.sin(a * 17 + ridge) + 0.45 * Math.sin(a * 38) + 0.19 * random(i)
      g.lineTo(w * a, base - r * (0.9 + 0.24 * peak - 0.15 * ridge))
    }
    g.lineTo(w, h)
    g.fillStyle = ridge ? '#e58271' : '#ff9964'
    g.fill()
  }
}
function tower(g, x, y, s) {
  g.save()
  g.translate(x, y)
  g.scale(s, s)
  const steel = '#914569',
    lit = '#ffae60'
  for (const side of [-1, 1]) {
    g.save()
    g.scale(side, 1)
    path(g, steel, 'M1 35L3 35L10 105Q16 154 46 205L36 205Q11 153 6 107Z')
    for (let i = 0; i < 14; i++) {
      const yy = 43 + i * 10
      const a = 3 + i * 0.52 + Math.pow(Math.max(i - 6, 0), 2) * 0.33
      line(g, steel, 1, -a, yy, a, yy + 10)
      line(g, steel, 0.9, -a, yy, a, yy)
    }
    path(g, steel, 'M0 143L19 143L32 184Q18 154 0 154Z')
    g.restore()
  }
  g.fillStyle = steel
  g.fillRect(-1, 0, 2, 46)
  g.fillRect(-2, 21, 4, 24)
  g.fillRect(-4, 37, 8, 14)
  for (const [t, a] of [
    [54, 7],
    [98, 15],
    [139, 20],
  ]) {
    g.fillStyle = steel
    g.fillRect(-a, t, a * 2, 9)
    g.fillRect(-a + 2, t - 3, a * 2 - 4, 5)
    g.fillStyle = lit
    g.fillRect(-a, t + 1, a * 2, 2)
    g.fillRect(-a, t + 6, a * 1.6, 1)
  }
  g.fillStyle = '#fff3b0'
  g.fillRect(-1.5, -1, 3, 3)
  glow(g, 0, 0, 8, '#ffed92ee', '#ff534900')
  g.restore()
}
function crane(g, x, y, s) {
  g.save()
  g.translate(x, y)
  g.scale(s, s)
  const ink = '#99496a'
  for (let i = 0; i < 20; i++) {
    line(g, ink, 1, 0, i * 9, 8, i * 9 + 9)
    line(g, ink, 1, 8, i * 9, 0, i * 9 + 9)
    if (i < 14) line(g, ink, 1, i * 8 - 24, 0, i * 8 - 18, -5)
  }
  g.fillStyle = ink
  g.fillRect(0, 0, 2, 180)
  g.fillRect(8, 0, 2, 180)
  g.fillRect(-25, -6, 113, 1.5)
  g.fillRect(-25, -1, 113, 2.5)
  g.fillRect(-23, 0, 14, 8)
  g.fillRect(7, 0, 8, 7)
  line(g, ink, 1.5, -22, -6, 4, -25)
  line(g, ink, 2, 4, -25, 4, 0)
  line(g, ink, 1, 4, -25, 81, -6)
  line(g, ink, 1, 4, -25, 39, -6)
  line(g, ink, 0.9, 73, 0, 73, 31)
  g.fillRect(71, 29, 4, 4)
  g.restore()
}
function skyline(g, w, h, base, unit, layer) {
  const count = Math.ceil(w / ([26, 48, 85][layer] * unit))
  const spacing = w / count
  const dark = ['#cd6571', '#964a70', '#502e5a'][layer]
  const light = ['#ffad6c', '#f38265', '#b14f6c'][layer]
  const front = ['#e78171', '#b85870', '#723960'][layer]
  g.save()
  g.translate(0, base)
  g.scale(unit, unit)
  for (let i = 0; i < count; i++) {
    const seed = i + layer * 171
    const x = (i * spacing) / unit,
      width = (spacing / unit) * (0.56 + random(seed) * 0.44)
    // Leave clear sky behind the title and button captions on wide displays.
    const low = w > h && i / count < 0.435
    const height = low
      ? [60, 35, 5][layer] + random(seed + 67) * [48, 49, 60][layer]
      : [84, 49, 3][layer] + random(seed + 67) * [80, 102, 86][layer]
    const side = width * (0.18 + 0.2 * random(seed + 49))
    const bottom = (h - base) / unit
    g.save()
    g.translate(x, -height)
    g.fillStyle = dark
    g.fillRect(0, 0, width, bottom + height)
    g.fillStyle = gradient(g, 0, 170, front, dark)
    g.fillRect(side, 0, width - side, bottom + height)
    g.fillStyle = light
    g.fillRect(width - 1, 0, 1, height)
    g.fillRect(0, 0, width, 1)
    if (i % 4 !== 1) {
      g.fillStyle = dark
      g.fillRect(width * 0.12, -6, width * 0.48, 7)
      g.fillRect(width * 0.2, -9, width * 0.22, 5)
      if (i % 2) {
        g.fillRect(width * 0.34, -27, 1, 22)
        g.fillRect(width * 0.4, -17, 1, 12)
        g.fillStyle = '#ffe492'
        g.fillRect(width * 0.34 - 0.5, -28, 2, 2)
      }
    }
    if (layer === 1 && i % 5 === 1 && !low) {
      g.fillStyle = dark
      g.fillRect(2, -35, width - 6, 37)
      g.fillRect(6, -44, width - 15, 12)
      g.fillRect(10, -48, width - 22, 17)
      g.fillRect(12, -72, 1.4, 36)
      g.fillStyle = light
      for (let a = 5; a < width - 6; a += 4) g.fillRect(a, -31, 1, 30)
    }
    if (layer === 2 && i % 4 === 0) {
      g.fillStyle = dark
      g.fillRect(8, -17, 18, 13)
      g.fillRect(10, -4, 2, 6)
      g.fillRect(22, -4, 2, 6)
      path(g, dark, 'M6 -17L17 -24L28 -17Z')
    }
    const step = [4, 6, 9][layer]
    for (let b = 5; b < height + Math.min(95, bottom); b += step + 1) {
      if (i % 3 === 1) {
        g.fillStyle = dark
        g.fillRect(side, b, width - side, step * 0.55)
      }
      for (let a = side + 2; a < width - step * 0.65; a += step) {
        const n = random(31 * seed + b * 1.57 + a * 14)
        if (n < 0.32) continue
        g.fillStyle = n > 0.94 ? '#ffd588' : n > 0.8 ? light : '#ffb67933'
        g.fillRect(a, b, step * 0.58, (i % 3 === 0 ? 0.54 : 0.26) * step)
      }
    }
    g.restore()
  }
  g.fillStyle = gradient(g, -100, 80, '#ff936000', layer === 2 ? '#37234c' : '#ff936088')
  g.fillRect(0, -100, w / unit, (h - base) / unit + 100)
  g.restore()
}
function birds(g, x, y, s, time) {
  g.save()
  g.translate(x, y)
  g.scale(s, s)
  for (const [dx, dy, k] of [
    [-32, 8, 0.6],
    [-17, 15, 0.85],
    [1, 7, 1],
    [21, 0, 0.7],
    [37, -12, 0.54],
  ]) {
    g.save()
    g.translate(dx, dy + Math.sin(time + dx) * 2)
    g.scale(k, k * (0.85 + 0.32 * Math.sin(time * 4 + dx)))
    path(g, '#572849', 'M-8 -3Q-2 -4 0 0Q3 -6 9 -6Q3 -4 0 2Q-4 -2 -8 -3')
    g.restore()
  }
  g.restore()
}

export function createScene(g, w, h, base) {
  const portrait = w <= h
  const r = Math.min(w * (portrait ? 0.245 : 0.18), h * (portrait ? 0.166 : 0.21))
  const sx = w * (portrait ? 0.625 : 0.716)
  const sy = portrait ? Math.min(base - r * 0.97, Math.max(h * 0.568, base - r * 1.56)) : h * 0.355
  const unit = Math.min(h / 580, w / 660)
  // Cached scenery can use a lower resolution than the moving foreground.
  const scale = Math.min(g.canvas.width / w, Math.sqrt(2700000 / (w * h)))
  function cache(top, draw) {
    const canvas = document.createElement('canvas')
    canvas.width = Math.ceil(w * scale)
    canvas.height = Math.ceil((h - top) * scale)
    const ctx = canvas.getContext('2d')
    ctx.scale(canvas.width / w, canvas.height / (h - top))
    ctx.translate(0, -top)
    draw(ctx)
    return canvas
  }
  const sky = cache(0, (ctx) => {
    sunset(ctx, w, h, sx, sy, r, base)
    if (!portrait) glow(ctx, w * 0.21, h * 0.5, h * 0.31, '#ffd38488', '#ffbc7100')
  })
  const strips = [0, 1, 2].map((i) => {
    const top = Math.max(0, base - [210, 330, 130][i] * unit)
    const image = cache(top, (ctx) => {
      if (i === 1) {
        tower(ctx, w * (portrait ? 0.915 : 0.905), base - unit * 305, unit * 1.62)
        crane(ctx, w * (portrait ? 0.165 : 0.493), base - unit * 176, unit)
      }
      skyline(ctx, w, h, base, unit, i)
    })
    return { image, top, speed: [0.045, 0.12, 0.27][i] }
  })
  function draw(distance, time) {
    g.drawImage(sky, 0, 0, w, h)
    birds(g, sx - r * 1.06 - Math.sin(time * 0.16) * r * 0.21, sy - r * 0.88, r / 120, time)
    for (const { image, top, speed } of strips) {
      const offset = (Math.round((((distance * speed) % w) * g.canvas.width) / w) * w) / g.canvas.width
      g.drawImage(image, -offset, top, w, h - top)
      if (offset > 0) g.drawImage(image, w - offset, top, w, h - top)
    }
    glow(g, sx, sy + r, r * 1.55, '#ffb64466', '#ff593200')
    if (!portrait) {
      const fade = g.createLinearGradient(0, 0, w * 0.56, 0)
      fade.addColorStop(0, '#58215218')
      fade.addColorStop(1, '#58215200')
      g.fillStyle = fade
      g.fillRect(0, 0, w * 0.56, base)
    }
    for (let i = 0; i < 36; i++) {
      const x = (random(i + 901) * w + w - ((distance * 0.32 + time * 9) % w)) % w
      const y = base - r * (random(i + 803) * 1.45 + 0.09 * Math.sin(time + i))
      line(g, '#ffea9588', unit * 1.3, x, y, x + unit * (1 + (i % 3)), y - unit)
    }
  }
  return { draw, sx, sy, r }
}
