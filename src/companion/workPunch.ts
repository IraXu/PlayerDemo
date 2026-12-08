import type { ActorPose } from './motion.ts'

const clamp = (x: number) => Math.max(0, Math.min(1, x))
const smooth = (x: number) => { const p = clamp(x); return p * p * (3 - 2 * p) }
const ramp = (t: number, a: number, b: number) => smooth((t - a) / (b - a))
const mix = (a: number, b: number, p: number) => a + (b - a) * p
export const WORK_PUNCH = { contact: 2.72, flattened: 2.9, release: 3.65, recover: 5.6, duration: 7.4, bearX: 94, deskY: 72, bearHeight: 28.7, fistRadius: 5 } as const

/** One clock and one surface for the paw and toy: no separate squeeze animation. */
export function sampleWorkPunch(t: number, reduced = false) {
  const typing = (1 - ramp(t, 1.2, 1.55)) + ramp(t, 6.05, 6.6)
  const lift = ramp(t, 1.65, 2.3)
  const swing = ramp(t, 2.52, WORK_PUNCH.contact)
  const compress = ramp(t, WORK_PUNCH.contact, WORK_PUNCH.flattened)
  const release = ramp(t, WORK_PUNCH.release, 4.15)
  const recover = ramp(t, 4.1, WORK_PUNCH.recover)
  const settle = ramp(t, 5.7, 6.4)
  const relief = ramp(t, 3.8, 4.6)
  const strain = ramp(t, 1.2, 1.75) * (1 - relief)
  const bounce = Math.sin((t - 5.6) * 8) * Math.exp(-(t - 5.6) * 5) * (t > 5.6 ? .025 : 0)
  const squash = reduced ? .24 : 1 - .8 * compress * (1 - recover) + bounce
  const top = WORK_PUNCH.deskY - WORK_PUNCH.bearHeight * squash
  const tap = reduced ? 0 : Math.sin(t * 19) * 1.2 * typing
  const cat: ActorPose = {
    x: reduced ? 0 : 5 * lift * (1 - swing) + 4 * compress * (1 - release), y: 0,
    lean: reduced ? 0 : -3 * strain + 5 * compress * (1 - release), squash: 1,
    head: reduced ? 0 : -4 * strain + 5 * relief, headX: 0, headY: reduced ? 0 : 1.5 * strain,
    earLeft: reduced ? 0 : -8 * strain, earRight: reduced ? 0 : 8 * strain,
    tail: reduced ? 0 : Math.sin(t * 3.5) * (3 + 8 * relief), pawLeft: 0, pawRight: 0, jaw: 0,
    blink: 1 - .85 * relief, expression: relief > .5 ? 'content' : strain > .5 ? 'mischief' : 'calm', opacity: 1,
  }
  // Lift in an arc, align above the bear, then strike straight down.
  let x = mix(68, WORK_PUNCH.bearX, lift), y = mix(69 + tap, 30, lift)
  x = mix(x, WORK_PUNCH.bearX, ramp(t, 2.15, 2.48))
  y = mix(y, WORK_PUNCH.deskY - WORK_PUNCH.bearHeight - WORK_PUNCH.fistRadius, swing)
  if (t >= WORK_PUNCH.contact) y = top - WORK_PUNCH.fistRadius - 20 * release
  x = mix(x, 76, ramp(t, 4.05, 4.65))
  y = mix(y, 54, ramp(t, 4.15, 4.8))
  x = mix(x, 68, settle); y = mix(y, 69 + tap, settle)
  const fist = reduced ? { x: WORK_PUNCH.bearX, y: top - WORK_PUNCH.fistRadius } : { x, y }
  const shoulder = (sx: number) => {
    const r = cat.lean * Math.PI / 180, dx = sx - 50, dy = 69 - 91
    return { x: cat.x + 50 + dx * Math.cos(r) - dy * Math.sin(r), y: 91 + dx * Math.sin(r) + dy * Math.cos(r) }
  }
  const rightShoulder = shoulder(65)
  // Bound both arm segments; keep the elbow above the desk's front edge.
  const dx = fist.x - rightShoulder.x, dy = fist.y - rightShoulder.y
  const distance = Math.hypot(dx, dy), bone = 25
  const bend = Math.min(6, Math.sqrt(Math.max(0, bone * bone - distance * distance / 4)))
  const elbow = { x: (rightShoulder.x + fist.x) / 2 - dy / distance * bend,
    y: Math.min(WORK_PUNCH.deskY - 3, (rightShoulder.y + fist.y) / 2 + dx / distance * bend) }
  return { cat, fist, shoulder: rightShoulder, elbow, leftShoulder: shoulder(35), leftPaw: { x: 43, y: 69 - tap },
    bear: { x: WORK_PUNCH.bearX, y: WORK_PUNCH.deskY, top, squash, width: 1 + (1 - squash) * .46 },
    impact: reduced ? 0 : ramp(t, 2.72, 2.77) * (1 - ramp(t, 2.88, 3.15)),
    stress: strain, relief, typing, opacity: ramp(t, 0, .3) * (1 - ramp(t, 6.95, WORK_PUNCH.duration)),
  }
}
export type WorkPunchFrame = ReturnType<typeof sampleWorkPunch>
