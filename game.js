import { createScene, gradient, glow, random } from './scene.js'
import { runner, hero } from './runner.js'
import { roof, crystal, burst } from './rooftop.js'

const $ = (s) => document.querySelector(s),
  soloRoot = $('#solo'),
  solo = createLane(soloRoot),
  template = soloRoot.cloneNode(true),
  race = $('#race'),
  tracks = $('#tracks'),
  sheet = $('#sheet'),
  action = $('#action'),
  hold = $('#hold')
let mode = 'solo',
  phase = 'ready',
  lanes = [],
  lastFrame = 0
const samples = () => lanes.map((l) => l.game.snapshot())
const touch = navigator.maxTouchPoints > 0
// Use the initial position of every finger, including simultaneous touches.
// A swipe over the divider must not trigger the other runner.
race.addEventListener('pointerdown', (e) => {
  if (phase !== 'run' || e.button !== 0 || e.target.closest('button, #sheet')) return
  e.preventDefault()
  const bounds = race.getBoundingClientRect()
  const lane = lanes[e.clientX < bounds.left + bounds.width / 2 ? 0 : 1]
  lane.game.jump()
})
function overlay(title, text, button) {
  sheet.hidden = false
  sheet.querySelector('h2').textContent = title
  sheet.querySelector('p').textContent = text
  action.textContent = button
  action.focus()
}
function openDuel() {
  mode = 'duo'
  phase = 'ready'
  soloRoot.hidden = true
  solo.release()
  race.hidden = false
  hold.hidden = true
  lanes = [1, 2].map((n) => {
    const el = template.cloneNode(true)
    el.removeAttribute('id')
    el.className = 'track'
    if (touch) el.dataset.hint = n === 1 ? '轻点左半屏跳跃' : '轻点右半屏跳跃'
    tracks.append(el)
    const game = createLane(el, n),
      out = document.createElement('output')
    el.append(out)
    const label = touch ? n + 'P' : n === 1 ? '1P 空格' : '2P ↑'
    return { game, el, out, label }
  })
  refresh()
  overlay(
    '双人屋顶赛',
    '1P 点左半屏　·　2P 点右半屏\n两人可以同时跳，空中再点一次可二段跳。\n键盘　1P 空格　·　2P ↑',
    '同时开跑',
  )
}
function refresh() {
  const states = samples()
  lanes.forEach(({ el, out, label }, i) => {
    const s = states[i],
      dead = s.state === 'end'
    el.classList.toggle('out', dead)
    const status = dead
      ? '出局 · ' + s.cause
      : s.stageName + '　' + '◆'.repeat(s.energy) + '◇'.repeat(3 - s.energy)
    const text = `${label}　${s.meters} m\n${status}`
    if (out.textContent !== text) out.textContent = text
  })
  if (phase === 'run' && states.every((s) => s.state === 'end')) {
    phase = 'end'
    hold.hidden = true
    const [a, b] = states.map((s) => s.meters)
    overlay(a === b ? '平局' : (a > b ? '1P' : '2P') + ' 获胜', `1P　${a} 米　 /　 2P　${b} 米`, '再赛一局')
  }
}
function play() {
  if (phase !== 'pause') lanes.forEach((l) => l.game.start())
  phase = 'run'
  sheet.hidden = true
  hold.hidden = false
  action.blur()
  refresh()
}
function pause() {
  if (phase !== 'run') return
  phase = 'pause'
  hold.hidden = true
  overlay('比赛暂停', '两条赛道均已暂停。', '继续双打')
}
function back() {
  mode = 'solo'
  lanes = []
  tracks.replaceChildren()
  race.hidden = true
  soloRoot.hidden = false
  solo.resize()
  solo.menu()
  soloRoot.querySelector('#go').focus()
}
soloRoot.querySelector('#duo').onclick = openDuel
action.onclick = play
hold.onclick = pause
$('#back').onclick = back
window.addEventListener('keydown', (e) => {
  if (mode === 'solo') {
    if (e.code === 'Space' && e.target.id === 'duo') return
    solo.key(e)
    return
  }
  if (e.code === 'Escape') {
    e.preventDefault()
    if (!e.repeat) {
      if (phase === 'pause') play()
      else pause()
    }
    return
  }
  if (phase !== 'run') return
  const idx = { Space: 0, ArrowUp: 1 }[e.code]
  if (idx !== undefined) {
    e.preventDefault()
    if (!e.repeat) lanes[idx].game.jump()
  }
})
window.addEventListener('resize', () => {
  if (mode === 'solo') solo.resize()
  else lanes.forEach((l) => l.game.resize())
})
document.addEventListener('visibilitychange', () => {
  if (document.hidden && mode === 'duo') pause()
})
function tick(t) {
  let dt = Math.min(0.04, (t - lastFrame) / 1000)
  lastFrame = t
  if (mode === 'solo') solo.frame(dt)
  else {
    for (const l of lanes) l.game.frame(phase === 'run' ? dt : 0)
    if (phase === 'run') refresh()
  }
  requestAnimationFrame(tick)
}
requestAnimationFrame(tick)
if (new URLSearchParams(location.search).has('ohmygamePlaytest'))
  globalThis.__OHMYGAME_PLAYTEST__ = {
    snapshot: () => (mode === 'solo' ? { mode, ...solo.snapshot() } : { mode, phase, players: samples() }),
    step(ms) {
      for (let n = 0; n < Math.min(10000, ms); n += 8) {
        if (mode === 'solo') solo.update(0.008)
        else if (phase === 'run') for (const l of lanes) l.game.update(0.008)
      }
      if (mode === 'duo') refresh()
    },
  }
function createLane(root, player = 0) {
  const $ = (s) => root.querySelector(s),
    c = $('canvas'),
    g = c.getContext('2d', { alpha: false }),
    gear = $('#gear'),
    score = $('#score')
  let w,
    h,
    k,
    W,
    H,
    base,
    px,
    state = 'menu',
    d = 0,
    y = 0,
    v = 0,
    j = 0,
    ground = true,
    grace = 0,
    roofs = [],
    age = 0,
    scene,
    frozen = false,
    best = Number(localStorage.sunsetBest) || 0
  function rect(x, y, w, h, col) {
    g.fillStyle = col
    g.fillRect(x, y, w, h)
  }
  function line(x, y, X, Y, col, s = 1) {
    g.strokeStyle = col
    g.lineWidth = s
    g.beginPath()
    g.moveTo(x, y)
    g.lineTo(X, Y)
    g.stroke()
  }
  function poly(points, col) {
    g.fillStyle = col
    g.beginPath()
    points.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y)))
    g.closePath()
    g.fill()
  }
  let energy = 0,
    pickups = 0,
    rescues = 0,
    launches = 0,
    notice = '',
    noticeTime = 0
  const chargeMax = 3,
    baseSpeed = 218,
    maxSpeed = 375,
    tempo = (x) => Math.min(maxSpeed, baseSpeed + Math.max(0, x) * 0.018),
    names = ['01 热身', '02 越障', '03 踩踏', '04 接力'],
    level = (id) => (id < 2 ? 0 : id < 4 ? 1 : id < 8 ? 2 : 3)
  let stage = 0,
    cause = ''
  function finish(reason) {
    cause = reason
    state = 'end'
    if (!player) {
      best = Math.max(best, Math.floor(d / 10))
      localStorage.sunsetBest = best
    }
    ui()
  }
  // Each lane advances its own animation on the same clock as the physics.
  const freshMotion = () => ({ phase: 0, move: 'run', at: -1, speed: 0, reverse: false })
  let motion = freshMotion()
  function animate(move) {
    // Lead with whichever knee is already driving forward.
    if (move === 'jump' || move === 'pad') motion.reverse = motion.phase > 0.18 && motion.phase < 0.68
    if (move === 'stomp') motion.reverse = !motion.reverse
    motion.move = move
    motion.at = clock
  }
  let effects = []
  function spark(x, y, color, dust = false) {
    effects.push({ x, y, color, dust, at: clock })
  }
  function announce(text) {
    notice = text
    noticeTime = 1.35
  }
  let clock = 0,
    stomps = 0,
    boxes = 0
  function botX(bot) {
    return bot.x + Math.sin(clock * 2.4 + bot.x) * bot.range
  }
  function encounters(r, old) {
    const box = r.box
    if (box && Math.abs(d - box.x) < 21) {
      let bottom = r.z - 78,
        top = bottom - 30
      if (v < 0 && old - 44 >= bottom - 0.1 && y - 44 <= bottom) {
        y = bottom + 44
        v = 40
        animate('fall')
        if (!box.used) {
          box.used = true
          box.at = clock
          spark(box.x, top, '#ffda57')
          boxes++
          pickups++
          energy = Math.min(3, energy + 1)
          announce('顶箱！晶片 +1')
        }
      } else if (v >= 0 && old <= top + 0.1 && y >= top) {
        y = top
        v = j = 0
        ground = true
        grace = 0.09
      }
    }
    for (const b of r.bots) {
      if (b.dead || Math.abs(d - botX(b)) > 22) continue
      if (v >= 0 && old <= b.top + 2 && y >= b.top) {
        b.dead = true
        b.at = clock
        spark(botX(b), b.top, '#73ffdb')
        stomps++
        y = b.top
        v = -510
        animate('stomp')
        j = 1
        ground = false
        grace = 0
        announce('踩踏反弹　×' + stomps)
      } else if (y > b.top + 2 && y - 41 < b.top + 24) {
        if (energy === 3) {
          energy = 0
          rescues++
          b.dead = true
          b.at = clock
          spark(botX(b), b.top, '#73ffdb')
          announce('护盾破敌')
        } else {
          finish('侧撞巡逻机')
          return
        }
      }
    }
  }
  function drawEncounters(r) {
    const ink = '#302338',
      mint = '#83ffda'
    let box = r.box
    if (box) {
      let x = px + box.x - d - 15,
        z = base + r.z - 108,
        t = clock - box.at,
        hop = box.used && t < 0.25 ? Math.sin((t / 0.25) * Math.PI) * 7 : 0
      z -= hop
      if (!box.used) glow(g, x + 15, z + 15, 29, '#ffda6677', '#ff793900')
      rect(x, z, 30, 30, ink)
      rect(x + 2, z + 2, 26, 24, box.used ? '#99787e' : gradient(g, z, z + 26, '#ffed84', '#ff9431'))
      rect(x + 4, z + 3, 22, 2, box.used ? '#be9e9e' : '#fff0aa')
      for (const dx of [4, 24]) for (const dy of [6, 22]) rect(x + dx, z + dy, 2, 2, '#a75443')
      g.fillStyle = ink
      g.font = 'bold 19px monospace'
      g.textAlign = 'center'
      g.fillText(box.used ? '–' : '?', x + 15, z + 22)
      if (box.used && t < 0.5) {
        g.fillStyle = '#eeff75'
        g.fillText('◆', x + 15, z - 8 - 35 * t)
      }
      g.textAlign = 'start'
    }
    for (const b of r.bots) {
      let x = px + botX(b) - 16 - d,
        z = base + b.top
      if (b.dead) {
        if (clock - b.at < 0.32) rect(x, z + 18, 32, 5, mint)
        continue
      }
      rect(x + 4, z + 18, 7, 6, ink)
      rect(x + 22, z + 18, 7, 6, ink)
      poly(
        [
          [x, z + 5],
          [x + 5, z],
          [x + 27, z],
          [x + 32, z + 5],
          [x + 32, z + 18],
          [x + 27, z + 21],
          [x + 4, z + 21],
          [x, z + 17],
        ],
        ink,
      )
      rect(x + 5, z + 1, 22, 3, mint)
      glow(g, x + 16, z, 15, '#80ffe077', '#80ffe000')
      rect(x + 7, z + 1, 18, 1, '#ecfffd')
      rect(x + 3, z + 8, 26, 8, gradient(g, z + 8, z + 16, '#ff6550', '#a82249'))
      rect(x + 6, z + 10, 6, 3, '#fff1b5')
      rect(x + 20, z + 10, 6, 3, '#fff1b5')
      if (b.air) {
        let l = 6 + 3 * Math.sin(clock * 25)
        line(x - 2, z + 9, x - l, z + 3, ink, 3)
        line(x + 34, z + 9, x + 32 + l, z + 3, ink, 3)
      }
    }
  }
  function equip(r) {
    const pad = r.id % 6 === 2,
      speed = tempo(r.b)
    r.bar = r.id === 3 || r.id % 6 === 4 ? r.a + (r.b - r.a) * 0.47 : null
    r.barHeight = r.id === 3 ? 30 : 48
    r.box = r.id === 2 || r.id % 6 === 4 ? { x: r.a + speed * 0.48, used: false, at: -2 } : null
    r.bots = []
    if (r.id >= 4 && (r.id % 6 === 3 || r.id % 6 === 4 || r.id === 6))
      r.bots.push({ x: r.b - 50, range: 12, top: r.z - 24, air: false })
    if (r.id >= 8 && r.id % 6 === 5)
      r.bots.push({ x: r.b + speed * 0.78, range: 10, top: r.z - 15, air: true })
    r.pad = pad ? r.b - 54 : null
    r.used = false
    r.chips = pad
      ? [{ x: r.pad + speed * 0.57, y: r.z - 199 }]
      : [{ x: r.bar ?? r.b + 32, y: r.z - (r.bar !== null ? 113 : 88) }]
    return r
  }
  function mechanics(dt, old) {
    noticeTime -= dt
    clock += dt
    for (const r of roofs) {
      encounters(r, old)
      if (state !== 'run') return
      if (r.bar !== null && d > r.bar - 5 && d < r.bar + 39 && y > r.z - r.barHeight + 3 && y - 44 < r.z) {
        if (energy === chargeMax) {
          energy = 0
          rescues++
          spark(r.bar + 17, r.z - r.barHeight, '#ff7b3f')
          r.bar = null
          announce('✦ 护盾破障')
        } else {
          finish('撞上路障')
          return
        }
      }
      if (r.pad !== null && !r.used && ground && d >= r.pad && d <= r.pad + 36 && Math.abs(y - r.z) < 1) {
        r.used = true
        v = -605
        animate('pad')
        j = 1
        ground = false
        grace = 0
        launches++
        spark(r.pad + 18, r.z - 10, '#73ffdb')
        announce('↑ 弹射起飞')
      }
      for (const chip of r.chips)
        if (!chip.got && Math.abs(chip.x - d) < 16 && Math.abs(chip.y - (y - 25)) < 26) {
          chip.got = true
          spark(chip.x, chip.y, '#ffe150')
          pickups++
          energy = Math.min(chargeMax, energy + 1)
          announce('晶片 +1')
        }
    }
  }
  function items(r) {
    const teal = '#80ffe0',
      ink = '#302338'
    if (r.bar !== null) {
      const x = px + r.bar - d,
        z = base + r.z,
        b = r.barHeight
      rect(x + 2, z - b + 3, 5, b - 3, ink)
      rect(x + 27, z - b + 3, 5, b - 3, ink)
      rect(x, z - b, 34, 19, ink)
      rect(x + 2, z - b + 2, 30, 15, '#ffd77f')
      for (let i = 0; i < 3; i++)
        poly(
          [
            [x + 2 + i * 10, z - b + 16],
            [x + 6 + i * 10, z - b + 16],
            [x + 11 + i * 10, z - b + 3],
            [x + 7 + i * 10, z - b + 3],
          ],
          '#bc3948',
        )
      for (const dx of [2, 27]) {
        rect(x + dx - 1, z - b - 6, 7, 6, ink)
        rect(x + dx, z - b - 5, 5, 5, '#ff3c37')
        glow(g, x + dx + 2, z - b - 3, 9 + Math.sin(clock * 9) * 3, '#ffca51', '#ff363000')
      }
    }
    if (r.pad !== null) {
      let x = px + r.pad - d,
        z = base + r.z
      if (!r.used) glow(g, x + 18, z - 10, 29, '#5effdacc', '#66fff000')
      rect(x, z - 10, 36, 10, ink)
      rect(x, z - 9, 36, 3, r.used ? '#ac8990' : teal)
      const lift = r.used ? 0 : 3 + Math.sin(clock * 5) * 2
      z -= lift
      for (let i = 0; i < 3; i++) {
        let xx = x + 3 + i * 11
        poly(
          [
            [xx, z - 10],
            [xx + 4, z - 15],
            [xx + 8, z - 10],
            [xx + 4, z - 12],
          ],
          r.used ? '#ad8694' : teal,
        )
      }
    }
    for (const ch of r.chips) {
      if (ch.got) continue
      let x = px + ch.x - d,
        z = base + ch.y + 2 * Math.sin(age * 4 + ch.x)
      crystal(g, x, z, age)
    }
  }
  function reset() {
    stage = 0
    $('header span').textContent = names[0]
    cause = ''
    effects = []
    motion = freshMotion()
    clock = stomps = boxes = 0
    energy = pickups = rescues = launches = 0
    noticeTime = 0
    score.textContent = '0000 m'
    gear.textContent = '◇◇◇　救援充能'
    d = 0
    y = v = j = 0
    ground = true
    grace = 0.1
    roofs = [equip({ a: -1200, b: 350, z: 0, id: 0 })]
    extend()
  }
  function extend() {
    while (roofs.at(-1).b < d + W + 400) {
      let r = roofs.at(-1),
        i = r.id + 1,
        s = tempo(r.b),
        phase = i % 6,
        tier = Math.min(1, r.b / 3600),
        gap =
          i < 4
            ? [0, 0.48, 0.65, 0.76][i]
            : i < 8
              ? [0.88, 0.72, 0.95, 1.03][i - 4]
              : [1.84, 0.77, 0.97, 1.11, 0.62, 0.99][phase] + tier * 0.1,
        a = r.b + s * gap
      const length = i < 4 ? [0, 1.55, 1.85, 2.5][i] : [1.45, 1.05, 1.4, 1.65, 2.75, 0.9][phase]
      roofs.push(equip({ a, b: a + s * length, z: i < 3 ? 0 : [6, -8, -28, 0, 16, -12][phase], id: i }))
    }
    if (roofs[0].b < d - px - 200) roofs.shift()
  }
  function resize() {
    w = c.clientWidth || innerWidth
    h = c.clientHeight || innerHeight
    // Keep runners legible in tall half-width lanes, with room ahead for the next jump.
    const narrow = player && h > 2 * w
    k = Math.min(h / 580, w / (narrow ? 480 : 580))
    W = w / k
    H = h / k
    base = H * 0.76
    px = W * (narrow ? 0.2 : 0.24)
    scene = null
    // Preserve high-DPI edges on phones and bound the backing store near 4K.
    const scale = Math.min(devicePixelRatio, 3, Math.sqrt(8300000 / (w * h)))
    c.width = Math.round(w * scale)
    c.height = Math.round(h * scale)
    g.setTransform(c.width / W, 0, 0, c.height / H, 0, 0)
  }
  resize()
  reset()
  function ui() {
    let live = state === 'run'
    $('section').hidden = live
    $('section').classList.toggle('summary', state === 'pause' || state === 'end')
    $('#pause').hidden = !live
    score.hidden = gear.hidden = !live
    let menu = state === 'menu',
      end = state === 'end'
    $('h1').textContent = menu ? '日落飞跃' : end ? '挑战结束' : '稍作休息'
    $('strong').textContent = menu ? 'SUNSET DASH' : end ? Math.floor(d / 10) + ' 米' : 'PAUSED'
    $('p').textContent = menu
      ? '踏上屋顶，在落日之前跃过这座城。'
      : end
        ? cause + '　·　踩敌 ' + stomps + '　·　开箱 ' + boxes + '　·　晶片 ' + pickups
        : '踩弹板后，仍可在空中再跳一次。'
    $('#go span').textContent = menu ? '单人开跑' : end ? '再跑一次' : '继续奔跑'
    $('header>span').hidden = !live
    $('.best').hidden = live
    $('.record').textContent = 'BEST　' + String(best).padStart(4, '0') + ' M'
  }
  function start() {
    if (state !== 'pause') reset()
    state = 'run'
    ui()
  }
  function jump() {
    if (state !== 'run') return
    if (!ground && grace <= 0 && j === 0) j = 1
    if (j < 2) {
      spark(d, y, j === 0 ? '#ffb14f' : '#fffa91', true)
      animate(j === 0 ? 'jump' : 'flip')
      v = j === 0 ? -440 : -385
      ground = false
      grace = 0
      j++
    }
  }
  $('#go').onclick = start
  $('#pause').onclick = () => {
    state = 'pause'
    ui()
  }
  if (!player) c.onpointerdown = jump
  function key(e) {
    if (['Space', 'ArrowUp', 'KeyW'].includes(e.code)) {
      e.preventDefault()
      if (e.repeat) return
      state === 'run' ? jump() : start()
    }
    if (e.code === 'Escape') {
      if (state === 'run') $('#pause').click()
      else if (state === 'pause') start()
    }
  }
  function update(dt) {
    if (state !== 'run') return
    let old = y
    d += dt * tempo(d)
    extend()
    grace -= dt
    y += (v += 1020 * dt) * dt
    ground = false
    for (let r of roofs)
      if (d >= r.a - 3 && d <= r.b + 3 && old <= r.z + 0.1 && y >= r.z && v >= 0) {
        if (v > 180) spark(d, y, '#ffc86c', true)
        ground = true
        y = r.z
        v = j = 0
        grace = 0.09
        break
      }
    const current = roofs.findLast((r) => r.a <= d)
    if (current && level(current.id) > stage) {
      stage = level(current.id)
      $('header span').textContent = names[stage]
      announce(['', '新机关：弹板与路障', '踩青色顶盖反弹', '长沟：踩悬浮机接力'][stage])
    }
    mechanics(dt, old)
    if (state !== 'run') return
    if (y > Math.min(110, H - base + 75) && energy === chargeMax) {
      const safe = roofs.find((r) => r.b > d + 125)
      if (safe) {
        energy = 0
        rescues++
        d = Math.max(d, safe.a + 12)
        y = safe.z
        ground = true
        v = j = 0
        grace = 0.09
        announce('✦ 救援成功')
      }
    }
    motion.speed = (tempo(d) - baseSpeed) / (maxSpeed - baseSpeed)
    if (ground) {
      if (motion.move !== 'run') {
        animate('run')
        motion.phase = motion.reverse ? 0.5 : 0
      }
      motion.phase = (motion.phase + dt * (3.3 + 1.05 * motion.speed)) % 1
    } else if (motion.move === 'run') animate('fall')
    if (y > H - base + 75) finish('错过落点')
  }
  function hud() {
    const energyText =
      (energy === 3 ? '◆◆◆　救援就绪' : '◆'.repeat(energy) + '◇'.repeat(3 - energy) + '　救援充能') +
      (noticeTime > 0 ? '　/　' + notice : '')
    const distance = String(Math.floor(d / 10)).padStart(4, '0') + ' m'
    if (gear.textContent !== energyText) gear.textContent = energyText
    if (score.textContent !== distance) score.textContent = distance
  }
  function drawMenu() {
    const { sx, sy, r } = scene
    const gap = W <= H ? 0.42 : 0.31
    const left = sx - W * gap * 0.6
    const right = left + W * gap
    hero(g, sx, sy + r * 0.07, Math.min(r * 1.65, W * (W <= H ? 0.4 : 0.265)), age)
    roof(g, 0, base, left, W, H, 0)
    roof(g, right, base - 10, W - right, W, H, 1)
  }
  function drawRun() {
    for (const r of roofs) {
      const x = px + r.a - d
      roof(g, x, base + r.z, r.b - r.a, W, H, r.id)
      if (x < px && px < x + r.b - r.a && y <= r.z) {
        const light = Math.max(0, 1 + (y - r.z) / 150)
        g.fillStyle = 'rgba(38,16,49,' + light * 0.68 + ')'
        g.beginPath()
        g.ellipse(px, base + r.z + 1, light * 20, 2, 0, 0, Math.PI * 2)
        g.fill()
      }
    }
    roofs.forEach(items)
    roofs.forEach(drawEncounters)
    if (energy === 3) {
      glow(g, px, base + y - 25, 40, '#6dffdc99', '#6dffdc00')
      g.beginPath()
      g.ellipse(px + 2, base + y - 25, 24, 34, 0.14, 0, Math.PI * 2)
      g.strokeStyle = '#90ffe6'
      g.lineWidth = 2
      g.stroke()
    }
    if (ground) {
      for (let i = 0; i < 7; i++) {
        const t = (age * 3 + random(i)) % 1
        line(
          px - 8 - t * 35,
          base + y - t * random(i + 57) * 9,
          px - 4 - t * 35,
          base + y - t * random(i + 57) * 9,
          '#ffdd80',
          1.5 * (1 - t),
        )
      }
    }
    if (effects.length) effects = effects.filter((effect) => clock - effect.at < 0.32)
    for (const effect of effects) {
      burst(g, px + effect.x - d, base + effect.y, (clock - effect.at) / 0.32, effect.color, effect.dust)
    }
    runner(g, px, base + y, motion, clock, v, player === 2)
  }
  function frame(dt) {
    if (state === 'run' || state === 'menu') age += dt
    for (let i = 0; i < 3; i++) update(dt / 3)
    const poster = !player && state === 'menu'
    const still = state === 'pause' || state === 'end' || (player && phase !== 'run')
    if (scene && still && frozen) return
    frozen = still
    scene ??= createScene(g, W, H, base)
    scene.draw(d, age)
    if (!player && state === 'run') hud()
    if (poster) drawMenu()
    else drawRun()
    if (!player) rect(0, base, W, H - base, gradient(g, base, H, '#100f2400', '#100f24ee'))
  }
  ui()
  return {
    release() {
      scene = null
    },
    start,
    jump,
    key,
    frame,
    resize,
    update,
    menu() {
      state = 'menu'
      reset()
      ui()
    },
    snapshot: () => ({
      state,
      stageName: names[stage],
      meters: Math.floor(d / 10),
      ground,
      jumps: j,
      energy,
      pickups,
      rescues,
      launches,
      cause,
      stomps,
      boxes,
    }),
  }
}
