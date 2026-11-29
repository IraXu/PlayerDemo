export interface ColliePoint { x: number; y: number }
const smooth = (value: number) => { const n = Math.max(0, Math.min(1, value)); return n * n * (3 - 2 * n) }
const mix = (a: number, b: number, t: number) => a + (b - a) * t
const between = (a: ColliePoint, b: ColliePoint, t: number) => ({ x: mix(a.x, b.x, t), y: mix(a.y, b.y, t) })
export const COLLIE_DURATION = 10.4
export const COLLIE_BUTTON = { x: 17, y: 90 }
export const COLLIE_BOWL = { x: 39, y: 86 }
/** Lift, reach, press, lift off and return: contact holds at the button's actual surface. */
export function colliePaw(t: number) {
  const rest = { x: 33, y: 94 }, raised = { x: 26, y: 76 }, over = { x: 17, y: 81 }
  let point = rest
  if (t < .4) point = between(rest, raised, smooth((t - .1) / .3))
  else if (t < .72) point = between(raised, over, smooth((t - .4) / .32))
  else if (t < .9) point = between(over, COLLIE_BUTTON, smooth((t - .72) / .18))
  else if (t < 1.15) point = COLLIE_BUTTON
  else if (t < 1.4) point = between(COLLIE_BUTTON, over, smooth((t - 1.15) / .25))
  else point = between(over, rest, smooth((t - 1.4) / .5))
  return { ...point, elbow: { x: mix(33, 23, smooth((94 - point.y) / 18)), y: Math.min(87, point.y - 10) } }
}
export function sampleCollie(t: number, reduced = false) {
  const arrival = smooth((t - 1.7) / 1.8)
  const place = smooth((t - 3.6) / .9)
  const lower = smooth((t - 4.8) / .65) * (1 - smooth((t - 8) / .6))
  const eating = t >= 5.45 && t < 8
  return {
    arrival, place, lower, eating,
    tap: smooth((t - .72) / .18) * (1 - smooth((t - 1.15) / .25)),
    chew: eating && !reduced ? Math.sin((t - 5.45) * 10) : 0,
    food: 1 - smooth((t - 5.5) / 2.45),
    dogOpacity: 1 - smooth((t - 8.65) / .65),
    leave: smooth((t - 9.25) / 1),
    buttonOpacity: 1 - smooth((t - 2.5) / .5),
    buttonText: t >= .9 && t < 2.45,
    catText: t >= 4.5 && t < 5.6,
  }
}
