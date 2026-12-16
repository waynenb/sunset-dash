import { path, line, glow, random } from './scene.js'

const ink = '#17142f',
  blue = '#363058',
  rim = '#ffae50',
  ivory = '#fffac4'

// Draw in local coordinates around the hips. The menu and in-game
// airborne pose share the same silhouette and palette.
function shoe(g, x, y, rotation, accent) {
  g.save()
  g.translate(x, y)
  g.rotate(rotation)
  path(g, ink, 'M-5 -5L3 -5L7 -1L16 2Q19 3 18 7L-6 7L-6 1Z')
  path(g, accent, 'M-5 -3L0 -3L5 1L13 2L17 4L4 4L0 2L-5 2Z')
  path(g, ivory, 'M-6 4L3 5L17 4L17 6L6 7L-6 6Z')
  path(g, ink, 'M2 1L12 1L5 3Z')
  g.restore()
}
function leap(g, accent) {
  // Trailing leg
  path(g, ink, 'M-12 -6L7 5L-19 25L-24 25L-27 29L-49 36L-54 27L-34 17L-33 14Z')
  path(g, blue, 'M-12 -4L-31 15L-26 14L-37 21L-48 26L-31 22L-20 18L0 2Z')
  path(g, rim, 'M-10 -6L-31 14L-24 11L-17 6Z')
  path(g, accent, 'M-43 22L-40 23L-37 32L-41 33Z')
  shoe(g, -51, 31, 1.95, accent)
  // Lead leg
  path(g, ink, 'M-9 -5L11 -7L31 -15L39 -15L43 -10L41 -4L28 19L18 17L23 -2L9 8L1 10L-7 7Z')
  path(g, blue, 'M-5 1L16 -6L33 -13L38 -12L32 -9L27 -8L31 -6L15 -3L6 4Z')
  path(g, rim, 'M11 -7L32 -15L39 -15L43 -10L36 -13L30 -13Z')
  path(g, blue, 'M25 -3L37 -7L30 -3L24 11L20 13Z')
  path(g, accent, 'M20 8L32 11L30 14L19 11Z')
  shoe(g, 23, 18, 0.24, accent)
  // Raised arm and glove
  path(g, ink, 'M15 -31L33 -23L43 -34L51 -30L40 -13L33 -11L17 -16Z')
  path(g, blue, 'M20 -29L34 -20L44 -32L46 -30L35 -15L29 -16Z')
  path(g, ink, 'M42 -31L42 -37L45 -38L48 -43L56 -40L55 -35L49 -30Z')
  path(g, accent, 'M41 -32L44 -35L51 -31L49 -28Z')
  path(g, rim, 'M45 -38L48 -43L56 -40L56 -38L49 -41Z')
}
function jacket(g, accent) {
  path(g, ink, 'M-16 0L-11 -9L-16 -8L4 -28L1 -31L15 -34L27 -29L26 -18L15 -5L16 -3L4 4L-4 2Z')
  path(g, blue, 'M-13 -2L5 -22L17 -26L10 -16L13 -17L2 -6L7 -7L-2 -3Z')
  path(g, accent, 'M-11 1L-5 -3L7 0L1 2ZM17 -8L25 -25L27 -21L22 -12Z')
  path(g, ivory, 'M25 -26L27 -24L22 -14Z')
  path(g, '#4a4066', 'M3 -12L18 -23L16 -19L4 -10Z')
  path(g, ink, 'M-10 -10L-2 -16L4 -11L-2 -4L-11 -6Z')
  path(g, accent, 'M-8 -10L-4 -12L-3 -11L-7 -9Z')
}
function reach(g, accent) {
  path(g, ink, 'M16 -27L17 -20L6 -13L-9 -12L-24 -7L-28 -15L-11 -23L-4 -22L6 -28Z')
  path(g, blue, 'M12 -25L-9 -20L-23 -15L-13 -16L-9 -16L-12 -18L7 -20Z')
  path(g, accent, 'M-25 -17L-20 -18L-17 -10L-22 -8Z')
  path(g, ink, 'M-24 -15L-31 -14L-37 -9L-35 -5L-29 -5L-23 -9Z')
  path(g, blue, 'M-34 -10L-29 -13L-25 -12L-31 -10Z')
  path(g, ivory, 'M-5 -21L3 -23L0 -19L-7 -17Z')
}
function head(g, accent) {
  // Spiked hair, headphones and reflective visor
  path(
    g,
    ink,
    'M15 -31L10 -38L5 -40L12 -41L5 -47L16 -45L11 -51L23 -49L21 -54L31 -51L37 -46L40 -40L36 -41L35 -36L37 -33L34 -32L32 -27L25 -27Z',
  )
  path(g, blue, 'M9 -46L22 -43L16 -49L33 -46L28 -44L36 -42L22 -42L17 -38Z')
  path(g, rim, 'M21 -54L31 -51L37 -46L39 -41L34 -46L30 -49L26 -49Z')
  path(g, accent, 'M25 -40L37 -41L36 -36L29 -35Z')
  path(g, ivory, 'M31 -39L37 -40L36 -37L32 -37Z')
  path(g, '#413358', 'M28 -33L34 -34L31 -29Z')
  path(g, ink, 'M16 -42L23 -44L27 -40L26 -33L19 -32L15 -36Z')
  path(g, accent, 'M18 -41L22 -42L25 -39L24 -35L19 -34L17 -37Z')
  path(g, ink, 'M19 -39L22 -40L23 -37L20 -36Z')
}
function scarf(g, t, accent, light, velocity = 0, lean = 0, curl = 0) {
  g.save()
  g.translate(13, -30)
  g.rotate(-lean + Math.max(-0.54, Math.min(0.6, velocity * 0.0012)))
  g.scale(1 - 0.65 * curl, 1)
  const wave = Math.sin(t) * 4
  const end = Math.sin(t + 2) * 6
  g.transform(1, 0.035 * Math.sin(t), 0, 1, 0, 0)
  path(
    g,
    accent,
    `M2 -2 C-26 -21 -39 ${4 + wave} -64 ${-5 + wave} Q-81 ${-13 + end} -102 ${-6 + end} Q-87 ${-6 + end} -74 ${1 + wave} Q-60 ${10 + wave} -39 ${3 + wave} Q-19 -4 -3 6Z`,
  )
  path(
    g,
    light,
    `M0 -3 Q-20 -16 -43 ${-6 + wave} Q-59 ${-2 + wave} -75 ${-9 + end} Q-62 ${5 + wave} -41 ${-3 + wave} Q-16 -9 0 1Z`,
  )
  path(g, accent, `M2 -1 Q-18 -4 -33 5 Q-52 ${18 - wave} -76 ${9 - wave} Q-58 ${25 - wave} -32 8 Q-15 0 1 4Z`)
  g.restore()
  path(g, accent, 'M4 -32L10 -36L24 -31L32 -30L27 -24L14 -25Z')
  path(g, light, 'M10 -36L24 -32L32 -30L29 -28L16 -32Z')
}
const tau = 2 * Math.PI
const mix = (a, b, t) => a + (b - a) * t
function smooth(t) {
  t = Math.max(0, Math.min(1, t))
  return t * t * (3 - 2 * t)
}
const blend = (a, b, t) => a.map((v, i) => mix(v, b[i], t))

// One side of the body: ankle relative to hip, shoe pitch, shoulder swing
// and elbow bend. Angles in radians. The other side is half a cycle ahead.
const sprint = [
  [11, 35, -0.05, -1.19, 1.18], // touch down
  [-4, 31, 0, -0.32, 1.67],
  [-19, 31, 0.28, 0.66, 1.61], // push off
  [-34, 14, 1.09, 1.17, 1.32],
  [-34, -2, 1.58, 1.08, 1.35], // heel recovery
  [-13, 6, 1.16, 0.41, 2.01],
  [10, 14, 0.48, -0.72, 1.83], // knee drive
  [21, 24, 0.04, -1.31, 1.1],
]

function stride(phase, height, speed) {
  // Interpolate through each keyframe, including the wrap back to touchdown.
  const f = phase * sprint.length
  const i = Math.floor(f),
    t = f - i
  const frame = (n) => sprint[(i + n + sprint.length) % sprint.length]
  const a = frame(-1),
    b = frame(0),
    c = frame(1),
    d = frame(2)
  const pose = b.map((v, k) => {
    const tangent = (c[k] - a[k]) * 0.5,
      next = (d[k] - v) * 0.5
    return mix(v, c[k], smooth(t)) + t * (1 - t) * ((1 - t) * tangent - t * next)
  })
  // Lengthen the stride as the city scrolls faster. The sole follows the
  // roof through the support phase, even when the hips dip on landing.
  pose[0] = (pose[0] + 4) * (1 + 0.27 * speed) - 4
  const contact = Math.min(1, smooth((phase - 0.81) / 0.19) + 1 - smooth((phase - 0.25) / 0.13))
  const sole = 7 * Math.cos(pose[2]) + Math.max(17 * Math.sin(pose[2]), -6 * Math.sin(pose[2]))
  pose[1] = mix(pose[1], height - sole, contact)
  return pose
}

function leg(g, [x, y, pitch], near, accent) {
  // Solve the knee from two fixed length segments, bending forwards.
  const distance = Math.max(1, Math.hypot(x, y))
  const bend = Math.sqrt(Math.max(0, 22 ** 2 - distance ** 2 / 4)) / distance
  const kx = x / 2 + y * bend,
    ky = y / 2 - x * bend
  const cloth = near ? ink : '#45345a'
  line(g, cloth, 15, 0, 0, kx, ky)
  line(g, cloth, 11, kx, ky, x, y)
  line(g, near ? blue : '#675072', 3, 0, -2, kx * 0.83, ky * 0.83 - 2)
  const dx = (kx - x) * 0.3,
    dy = (ky - y) * 0.3
  line(g, accent, 4, x + dx + 0.55 * dy, y + dy - 0.55 * dx, x + dx - 0.55 * dy, y + dy + 0.55 * dx)
  shoe(g, x, y, pitch, accent)
}

function arm(g, [, , , swing, bend], near, accent) {
  const ex = 13 + 21 * Math.sin(swing),
    ey = -24 + 21 * Math.cos(swing)
  const wx = ex + 20 * Math.sin(swing + bend),
    wy = ey + 20 * Math.cos(swing + bend)
  const cloth = near ? ink : '#30294c'
  line(g, cloth, 12, 13, -24, ex, ey)
  line(g, cloth, 9, ex, ey, wx, wy)
  line(g, accent, 10, mix(ex, wx, 0.63), mix(ey, wy, 0.63), mix(ex, wx, 0.69), mix(ey, wy, 0.69))
  line(g, ink, 11, mix(ex, wx, 0.94), mix(ey, wy, 0.94), wx, wy)
  line(g, near ? blue : '#665073', 3, 11, -26, ex, ey - 2)
}

const takeoff = {
  jump: [[7, 14, 0.43, -1.23, 1.05], [-29, 26, 1.23, 1.24, 1.33], -0.21],
  pad: [[10, 11, 0.69, -1.24, 0.75], [-16, 37, 0.74, 1.96, 0.61], -0.43],
  stomp: [[21, 25, 0.12, -1.47, 0.76], [-28, 2, 1.49, 1.16, 1.15], -0.12],
}
const split = [[35, 12, 0.07, -1.61, 0.44], [-41, 11, 1.28, 1.19, 1.21], 0.02]
const tuck = [[9, 5, 1.22, 0.11, 1.12], [-7, 10, 1.52, 0.38, 1.36], 0.46]
const descend = [[11, 34, -0.06, -1.05, 1.39], [-27, 17, 1.15, 1.11, 1.23], -0.16]

function transition(from, to, t, reverse = false) {
  if (reverse) to = [to[1], to[0], to[2]]
  return [blend(from[0], to[0], t), blend(from[1], to[1], t), mix(from[2], to[2], t)]
}

export function runner(g, x, feet, motion, clock, velocity, second) {
  const accent = second ? '#00e2cd' : '#ff382e',
    light = second ? '#91ffeb' : '#ff9b33'
  const { phase, move, at, speed, reverse } = motion
  const elapsed = clock - at
  const ground = move === 'run'
  const bounce = Math.sin(phase * tau * 2)
  const absorb = ground ? Math.sin(Math.PI * Math.min(1, elapsed / 0.145)) : 0
  const height = 42.5 - 3.8 * bounce - 5 * absorb
  let pose = [
    stride(phase, height, speed),
    stride((phase + 0.5) % 1, height, speed),
    0.035 + 0.07 * speed + 0.035 * bounce + 0.25 * absorb,
  ]
  let roll = 0,
    curl = 0
  if (!ground) {
    if (move === 'flip') {
      // Rotate around the tucked center of mass, then extend for landing.
      roll = tau * smooth(elapsed / 0.52)
      curl = smooth(elapsed / 0.1) * (1 - smooth((elapsed - 0.37) / 0.15))
      pose = transition(pose, transition(split, tuck, curl), smooth(elapsed / 0.085), reverse)
    } else if (move !== 'fall') {
      const lift = transition(takeoff[move], split, smooth((velocity + 340) / 340))
      pose = transition(pose, lift, smooth(elapsed / 0.105), reverse)
    }
    pose = transition(
      pose,
      descend,
      move === 'fall' ? smooth(elapsed / 0.14) : smooth((velocity - 15) / 315),
      reverse,
    )
  }
  const [near, far, lean] = pose
  g.save()
  g.translate(x, feet - (ground ? height : 43) * 0.55)
  g.scale(0.55, 0.55)
  g.lineCap = 'round'
  if (curl > 0) {
    g.save()
    g.strokeStyle = light
    g.globalAlpha = curl * 0.76
    g.lineWidth = 3
    g.beginPath()
    g.arc(0, 0, 49, roll - 2.3, roll - 0.45)
    g.stroke()
    g.restore()
    g.rotate(roll)
    g.translate(0, 12 * curl)
  }
  leg(g, far, false, accent)
  leg(g, near, true, accent)
  g.rotate(lean)
  arm(g, far, false, accent)
  jacket(g, accent)
  arm(g, near, true, accent)
  head(g, accent)
  scarf(g, clock * 17, accent, light, velocity * smooth(elapsed / 0.1), lean, curl)
  g.restore()
}
export function hero(g, x, y, size, time) {
  const s = size / 100
  g.save()
  g.translate(x, y)
  g.scale(s, s)
  glow(g, -44, 24, 48, '#ffab4255', '#ff765000')
  for (let i = 0; i < 54; i++) {
    const progress = (random(i) + time * 0.26) % 1
    const dx = -49 - progress * 62,
      dy = 25 + progress * 47 + random(i + 93) * 18
    const length = 1 + random(i + 478) ** 5 * 25
    line(g, i % 3 ? '#fff3ab' : '#ff903a', 1.3 * (1 - progress), dx, dy, dx + length, dy - length * 0.54)
  }
  g.restore()
  g.save()
  g.translate(x, y + Math.sin(time * 1.9) * s * 1.4)
  g.scale(s, s)
  const accent = '#ff382e'
  leap(g, accent)
  jacket(g, accent)
  reach(g, accent)
  head(g, accent)
  scarf(g, time * 4.32, accent, '#ff9b33')
  g.restore()
}
