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
function scarf(g, t, accent, light) {
  g.save()
  g.translate(13, -30)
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
function stride(g, phase, front, accent) {
  const swing = Math.sin(phase)
  const lift = Math.max(0, Math.cos(phase))
  const kneeX = 14 * swing + 6,
    kneeY = 19 - 9 * Math.max(swing, 0)
  const ankleX = 21 * swing - 4 - 12 * lift,
    ankleY = 37 - 17 * lift - 6 * Math.abs(swing)
  const fabric = front ? ink : '#423453'
  line(g, fabric, 15, 0, 1, kneeX, kneeY)
  line(g, fabric, 11, kneeX, kneeY, ankleX, ankleY)
  line(g, accent, 4, ankleX - 4, ankleY - 6, ankleX + 4, ankleY - 5)
  shoe(g, ankleX, ankleY, 0.8 * lift, accent)
}
function swingArm(g, phase, accent) {
  const swing = Math.sin(phase),
    ex = 9 - 18 * swing,
    ey = -10 - 6 * swing * swing
  line(g, ink, 12, 13, -24, ex, ey)
  line(g, ink, 9, ex, ey, ex + 11 - 8 * swing, ey - 9 + 12 * swing)
  line(g, accent, 5, ex + 9 - 8 * swing, ey - 7 + 12 * swing, ex + 11 - 8 * swing, ey - 9 + 12 * swing)
}
export function runner(g, x, y, scale, time, air, second = false, velocity = 0) {
  const accent = second ? '#00e2cd' : '#ff382e',
    light = second ? '#91ffeb' : '#ff9b33'
  const phase = time * 15
  g.save()
  g.translate(x, y)
  g.scale(scale, scale)
  g.lineCap = 'round'
  if (air) {
    g.rotate(Math.max(-0.17, Math.min(0.22, velocity * 0.00045)))
    leap(g, accent)
    jacket(g, accent)
    reach(g, accent)
  } else {
    stride(g, phase + Math.PI, false, accent)
    stride(g, phase, true, accent)
    g.translate(0, -2 * Math.sin(phase) ** 2)
    swingArm(g, phase + Math.PI, accent)
    jacket(g, accent)
    swingArm(g, phase, accent)
  }
  head(g, accent)
  scarf(g, time * 8, accent, light)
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
  runner(g, x, y + Math.sin(time * 1.9) * s * 1.4, s, time * 0.54, true)
}
