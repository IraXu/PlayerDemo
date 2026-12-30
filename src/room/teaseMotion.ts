// Positions use the chair illustration's 600 × 470 viewBox. Times are in milliseconds.
export const WAKE_DURATION = 1740
export const CONTACT = 1010
export const bell = { x: 306, y: 270 }

function ease(t: number) {
  const x = Math.max(0, Math.min(1, t))
  return x * x * (3 - 2 * x)
}

export function track(ms: number, ...keys: [number, number][]) {
  for (let i = 1; i < keys.length; i++) {
    const [end, to] = keys[i]
    if (ms <= end) {
      const [start, from] = keys[i - 1]
      return from + (to - from) * ease((ms - start) / (end - start))
    }
  }
  return keys[keys.length - 1][1]
}

// The first reach falls short. The second catches the feather before the bell skips away.
export function wandPose(ms: number, home: { x: number; y: number; scale: number }) {
  const away = track(ms, [0, 0], [70, 0], [540, 1], [1280, 1], [WAKE_DURATION, 0])
  const lift = 4 * away * (1 - away)
  const x = track(ms, [0, 273], [552, 273], [795, 354], [CONTACT, bell.x], [1210, 410], [1320, 394])
  const y = track(ms, [0, 295], [552, 295], [760, 266], [CONTACT, bell.y], [1160, 247], [1320, 278])
  const angle = track(
    ms,
    [0, 0],
    [115, 8],
    [440, -14],
    [580, 2],
    [760, 3],
    [CONTACT, 6],
    [1180, 1],
    [1380, 6],
    [1610, -5],
    [WAKE_DURATION, 0],
  )
  const swing = track(
    ms,
    [0, 0],
    [120, 14],
    [380, -46],
    [620, 24],
    [815, 43],
    [CONTACT, -4],
    [1120, 45],
    [1280, -35],
    [1520, 48],
    [1660, -12],
    [WAKE_DURATION, 0],
  )
  return {
    x: home.x + (x - home.x) * away,
    y: home.y + (y - home.y) * away - lift * (ms < CONTACT ? 63 : 38),
    scale: home.scale + (1.24 - home.scale) * away,
    angle,
    swing,
  }
}

export function catPose(ms: number) {
  const lift = track(ms, [105, 0], [365, 1], [575, 0.66], [825, 1.18], [1050, 0.68], [1240, 1], [1690, 0])
  const turn = track(ms, [110, 0], [395, 15], [585, 6], [805, 19], [1040, 9], [1350, 18], [1710, 0])
  const eyes = track(
    ms,
    [140, 0],
    [265, 0.65],
    [310, 0.18],
    [396, 1],
    [966, 1],
    [1025, 0],
    [1120, 1],
    [1450, 1],
    [1590, 0],
  )
  const reach = track(
    ms,
    [355, 0],
    [593, 0.48],
    [820, -0.1],
    [CONTACT, 1],
    [1060, 1],
    [1350, 0.23],
    [1540, -0.02],
    [WAKE_DURATION, 0],
  )
  const curl = track(ms, [350, 0], [478, 0.6], [590, 0], [865, 1], [CONTACT, 0], [1220, 0.63], [1610, 0])
  return {
    head: `translate(${lift * 9 + reach * 6} ${-lift * 19}) rotate(${turn} 225 208)`,
    ear: track(ms, [45, 0], [162, 1], [240, 0.25], [395, 0.8], [875, 0.65], [1040, -0.4], [1210, 0.7], [1640, 0]),
    eyes,
    reach,
    curl,
    tail: track(ms, [140, 0], [540, -10], [790, -3], [1150, -12], [1490, 2], [WAKE_DURATION, 0]),
    streak: ease((ms - 880) / 120),
    impact: ease((ms - CONTACT + 20) / 45) * (1 - ease((ms - CONTACT - 65) / 160)),
  }
}

// Keep the shoulder anchored and bend the elbow independently of the wrist.
export function foreleg(reach: number, curl: number, stretch = 0) {
  const x = 181 + 112 * reach - 42 * stretch
  const y = 338 - 54 * reach - 42 * curl + 12 * stretch
  const angle = -92 * reach - 35 * curl + 21 * stretch
  const rad = (angle * Math.PI) / 180
  function wrist(dx: number, dy: number) {
    return `${x + dx * Math.cos(rad) - dy * Math.sin(rad)} ${y + dx * Math.sin(rad) + dy * Math.cos(rad)}`
  }
  return {
    edge: `M255 173 C217 168 175 183 180 209
      C${178 + 22 * reach - 5 * stretch} ${247 - 17 * curl} ${188 + 27 * reach - 32 * curl - 26 * stretch} ${292 + 23 * reach - 20 * curl} ${wrist(-10, -17)}
      C${wrist(-18, 0)} ${wrist(-15, 17)} ${wrist(-2, 16)}
      C${wrist(12, 16)} ${wrist(16, 0)} ${wrist(18, -17)}
      C${214 + 8 * reach - 20 * curl - 21 * stretch} ${260 + 12 * reach - 14 * curl} ${207 + 13 * reach} 249 243 226 Q254 215 263 196`,
    toes: `translate(${x} ${y}) rotate(${angle})`,
  }
}
