import { solve, draw } from './wooper-art.js'

// All movement lives in CatPose channels. The stage, inspector and thumbnails
// sample these same clips, including the two overlays used while moving.
export function registerWooper(rig, clips, pose) {
  const { sin, cos, mix, ss, bump, win, over, clamp, TAU, DEG } = clips.tools
  const legs = ['legFL', 'legFR']
  const reach = 28
  const stride = { walk: 34, run: 48 }
  const stand = pose.make({
    pelvis: { y: 16, z: 4 },
    chest: { y: 30, z: 7 },
    head: { y: 54, z: 10, pitch: -15 * DEG },
    legFL: { x: 8.5, z: 9 },
    legFR: { x: -8.5, z: 9 },
    tail: { side: .61, lift: -.54, curlUp: .78, curlSide: .5 },
  })
  const seated = over(stand, {
    pelvis: { y: 11, z: 1 },
    chest: { y: 23, z: 5 },
    head: { y: 46, z: 9, pitch: -17 * DEG },
    legFL: { x: 10, z: 16, curl: .45 },
    legFR: { x: -10, z: 16, curl: .45 },
    tail: { side: .72, lift: -.4, curlUp: .63, curlSide: .62 },
  })
  const asleep = over(seated, {
    pelvis: { y: 10, z: 0 },
    chest: { y: 15, z: 11 },
    head: { y: 25, z: 19, roll: -.13, pitch: -.05 },
    legFL: { x: 12, z: 10 },
    legFR: { x: -12, z: 10 },
    earL: { splay: -.21 },
    earR: { splay: -.21 },
    eyes: { open: 0 },
    tail: { side: .94, curlSide: .95 },
    fx: { zzz: 1 },
  })

  function breathe(base, t, strength = 1) {
    const rise = (.5 - .5 * cos(t)) * strength
    const p = over(base, {
      head: { y: base.head.y + 1.6 * rise, roll: base.head.roll + .038 * sin(t) },
      chest: { y: base.chest.y + rise },
      tail: { side: base.tail.side + .16 * strength * sin(t), curlUp: base.tail.curlUp + .19 * rise },
      fx: { phase: t },
    })
    p.earL.splay += .07 * rise
    p.earR.splay += .065 * rise
    p.eyes.open *= 1 - bump(t, .71, .034)
    return p
  }

  function gait(t, running) {
    const swing = sin(t)
    const bounce = swing * swing
    const lift = running ? 7.5 : 5
    const step = (running ? stride.run : stride.walk) / 4
    const p = over(stand, {
      pelvis: { x: -2 * swing, y: 16 + 1.6 * bounce },
      chest: { x: -2 * swing, y: 30 + 1.8 * bounce, z: running ? 10 : 8 },
      head: { x: -2.5 * swing, y: 54 + 2 * bounce, z: running ? 16 : 12, roll: -.09 * swing },
      tail: { side: .14 + .31 * sin(t - .1), lift: -.48 + .19 * bounce },
    })
    if (running) p.root.y = 2.5 * bounce
    for (const [index, leg] of legs.entries()) {
      const side = index ? -1 : 1
      p[leg].z += -side * step * cos(t)
      p[leg].y = lift * Math.max(0, side * swing) + (running ? 3 * Math.max(0, bounce - .72) : 0)
      p[leg].curl = p[leg].y / 14
    }
    p.earL.splay = p.earR.splay = .15 * cos(2 * t - .18)
    return p
  }

  function lieDown(t) {
    if (t < .3) return pose.lerp(stand, seated, ss(0, .3, t))
    const p = pose.lerp(seated, asleep, ss(.32, .95, t))
    p.fx.zzz = ss(.86, 1, t)
    p.eyes.open = 1 - ss(.51, .78, t)
    p.head.y -= 1.4 * bump(t, .86, .14)
    return p
  }

  function wake(t) {
    const p = pose.lerp(asleep, stand, ss(.04, .6, t))
    p.eyes.open = ss(0, .22, t) * (1 - bump(t, .44, .085))
    p.fx.zzz = 1 - ss(0, .12, t)
    p.head.y += 4 * bump(t, .59, .21)
    p.head.roll += .14 * win(t, .52, .94, .1) * sin(t * 5)
    p.mouth.open = .65 * bump(t, .37, .18)
    return p
  }

  // The controller also samples the hit pose to align the toe with the pointer.
  function kick(t, side) {
    const hit = clips.clips.pawLeft.hit
    const both = side === 0
    const launch = bump(t, .25, .15)
    const land = bump(t, hit, .13)
    const reachWeight = ss(.19, hit, t) * (1 - ss(.52, .93, t))
    const lean = side * (reachWeight - .6 * launch)
    const p = over(stand, {
      root: { y: (both ? 15 : 4) * launch },
      head: { z: 10 + 11 * reachWeight, x: 4 * lean, y: 54 - 7 * land, roll: -.18 * lean },
      chest: { z: 7 + 12 * reachWeight, x: 4 * lean, y: 30 - 5 * land },
      pelvis: { z: 4 + 12 * reachWeight, y: 16 - 3 * land },
      tail: { lift: stand.tail.lift + .39 * land, side: stand.tail.side - .52 * lean },
      earL: { splay: .34 * launch * side },
      earR: { splay: -.34 * launch * side },
      eyes: { happy: both ? launch : 0 },
      fx: { impactL: side >= 0 ? land : 0, impactR: side <= 0 ? land : 0 },
    })
    for (const [index, leg] of legs.entries()) {
      const sign = index ? -1 : 1
      if (both || sign === side) {
        p[leg].x = sign * mix(8.5, both ? 7 : 3, reachWeight)
        p[leg].z = mix(9, reach, reachWeight)
        p[leg].y = (both ? 2 : 8) * launch + 5 * bump(t, .69, .19)
      } else p[leg].z += 3 * reachWeight
    }
    return p
  }

  function stretchAt(t, height = 0) {
    const raised = clamp(height / 30)
    const p = over(stand, {
      pelvis: { y: 15, z: 7 },
      chest: { y: 19 + 6 * raised, z: 16 },
      head: { y: 33 + 7 * raised + sin(2 * t), z: 22, pitch: .1, roll: .08 * sin(t) },
      tail: { lift: .48, side: .32 * sin(t), curlUp: .35 },
      eyes: { lookY: -1 },
    })
    for (const leg of legs) p[leg].z = 18
    return p
  }

  function scream(p, value, loud = 1, clock = 0) {
    const open = clamp(value)
    p.mouth.open = open * (.65 + .35 * loud)
    p.head.pitch -= .16 * open
    p.head.y += 3 * open
    p.earL.splay += .22 * open
    p.earR.splay += .22 * open
    p.eyes.open = mix(p.eyes.open, 1, open)
    p.fx.meow = open
    p.fx.loud = loud
    p.fx.boil = Math.floor(clock * 7) % 3
    return p
  }

  function turn(t, yaw, original) {
    const { root, fx, eyes } = original(t, yaw)
    const weight = win(t, .08, .94, .1)
    const p = pose.lerp(stand, gait(root.yaw * 3 / TAU, false), weight)
    p.root.yaw = root.yaw
    p.tail.side = stand.tail.side + .6 * sin(t * 4) * weight
    p.eyes.happy = eyes.happy
    p.fx = fx
    return p
  }

  function tumble(t, yaw, original) {
    const { root, fx, eyes } = original(t, yaw)
    const fall = ss(.45, .59, t) * (1 - ss(.83, .99, t))
    const p = pose.lerp(stand, seated, fall)
    p.root.yaw = root.yaw + .61 * fall
    p.root.roll = .18 * sin(t * 4) * win(t, .08, .45, .05) - 1.14 * fall
    p.root.pivotY = 29
    p.tail.side -= .85 * fall
    p.legFL.y += fall * (6 + 4 * sin(t * 9))
    p.head.roll += fall * (.61 + .06 * sin(t * 5))
    p.earL.splay += .54 * fall
    p.eyes = eyes
    p.fx = fx
    return p
  }

  function roll(t) {
    const tuck = win(t, 0, 1, .23)
    const p = pose.lerp(stand, seated, tuck)
    p.root.pitch = TAU * ss(.05, .9, t)
    p.root.pivotY = 30
    p.head.y -= 11 * tuck
    p.head.pitch += .55 * tuck
    p.tail.side += .78 * tuck
    p.tail.curlSide += 1.3 * tuck
    p.eyes.open -= tuck
    return p
  }

  clips.own.wooper = {
    motion: {
      legs, reach, stride,
      // The target is at foot level. Leave room for the head and side gills.
      inset: { side: 42, top: 90, bottom: 19 },
      // Face the nearest edge so the body stays inside when a foot reaches
      // for yarn against the wall. Elsewhere use the stage's default heading.
      restHeading(x, width, scale) {
        if (Math.min(x, width - x) < 78 * scale) return x < width / 2 ? -1 : 1
      },
      // Follow the yarn with the nose. The controller's default grip pulls
      // both front paws to the pointer, which would pull both feet off the floor.
      grip(p, dx, dz) {
        p.head.x += dx * .44
        p.head.z += dz * .44
        p.head.yaw += dx * .018
        p.chest.x += dx * .19
        p.chest.z += dz * .19
      },
      constrain(p, leg) {
        // Foot planting retains the previous world position on sharp turns.
        // Bound that offset in local space before reusing it in the next step.
        const foot = p[leg]
        const sign = leg === 'legFL' ? 1 : -1
        foot.x = sign * clamp(sign * foot.x, 0, 13)
        foot.z = p.pelvis.z + clamp(foot.z - p.pelvis.z, -10, 14)
        foot.y = clamp(foot.y, 0, 11)
      },
      reduce(p) {
        // Include the blend back to idle. The controller adds the walking
        // direction after this hook, independently of the clip's rotation.
        p.root.pitch = p.root.yaw = p.root.roll = 0
        p.root.pivotY = 0
        p.root.y = 0
        p.spinner.phase = 0
      },
    },
    idle: t => breathe(stand, t),
    sit: t => breathe(seated, t),
    walk: t => gait(t, false),
    run: t => gait(t, true),
    loading(t) {
      const p = breathe(seated, t)
      p.spinner = { alpha: 1, phase: (4 * t) % 1 }
      p.eyes.lookY = .8
      return p
    },
    lieDown,
    sleep: t => breathe(asleep, t, .58),
    wake,
    pawLeft: t => kick(t, 1),
    pawRight: t => kick(t, -1),
    pawBoth: t => kick(t, 0),
    spinFall: tumble,
    purr360: turn,
    stretch: t => stretchAt(t),
    stretchAt,
    meow: t => scream(breathe(stand, t), clips.meowAt(t), 1, t * clips.clips.meow.duration),
    scream,
    roll,
  }

  rig.addAnimal('wooper', {
    kind: 'wooper', head: 1, word: 'WOOP', carryInFront: true, keepVisible: true, sheetDirection: 7,
    badge: [22, 37.5, .385, 0],
    guide: {
      pawLeft: { time: .38, yaw: -Math.PI / 4 },
      pawRight: { time: .38, yaw: Math.PI / 4 },
      pawBoth: { time: .25, yaw: 0 },
      roll: { time: .64 },
    },
    solve, vector: draw,
    coats: { wooper: { label: '乌波', fur: '#83cbe6' } },
  })
}
