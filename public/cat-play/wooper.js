import { solve, draw, drawWaveBall } from './wooper-art.js'

// All movement lives in CatPose channels. The stage, inspector and thumbnails
// sample these same clips, including the two overlays used while moving.
export function registerWooper(rig, clips, pose) {
  const { sin, cos, mix, ss, bump, win, over, clamp, TAU, DEG } = clips.tools
  const legs = ['legFL', 'legFR']
  const reach = 28
  const stride = { walk: 34, run: 48 }
  const stand = pose.make({
    pelvis: { y: 17.7, z: 4 },
    chest: { y: 33.8, z: 5 },
    head: { y: 58.7, z: 7, pitch: -14 * DEG },
    legFL: { x: 8.4, z: 6.2 },
    legFR: { x: -8.4, z: 6.2 },
    tail: { side: .56, lift: -.63, curlUp: 1.22, curlSide: .77 },
  })
  const seated = over(stand, {
    pelvis: { y: 11, z: 2 },
    chest: { y: 26, z: 5 },
    head: { y: 51, z: 8.5, pitch: -17 * DEG },
    legFL: { x: 10.5, z: 15, curl: .5 },
    legFR: { x: -10.5, z: 15, curl: .5 },
    tail: { side: .7, lift: -.44, curlUp: 1.08, curlSide: .65 },
  })
  const asleep = over(seated, {
    pelvis: { y: 10, z: 0 },
    chest: { y: 14, z: 12 },
    head: { y: 25.6, z: 20, roll: -.16, pitch: -.09 },
    legFL: { x: 12, z: 10 },
    legFR: { x: -12, z: 10 },
    earL: { splay: -.34 },
    earR: { splay: -.34 },
    eyes: { open: 0 },
    tail: { side: 1, curlSide: 1.05, lift: -.35, curlUp: .7 },
    fx: { zzz: 1 },
  })

  function breathe(base, t, strength = 1) {
    const rise = (.5 - .5 * cos(t)) * strength
    const glance = base === asleep ? 0 : bump(t, .32, .22) - .56 * bump(t, .8, .15)
    const p = over(base, {
      head: {
        y: base.head.y + 1.38 * rise,
        roll: base.head.roll - .105 * glance,
        yaw: .12 * glance,
        pitch: base.head.pitch - .04 * rise,
      },
      chest: { y: base.chest.y + rise },
      tail: {
        side: base.tail.side + .15 * strength * sin(t),
        curlSide: base.tail.curlSide - .18 * strength * cos(t),
        curlUp: base.tail.curlUp + .14 * strength * sin(t - .12),
      },
      fx: { phase: t },
    })
    p.earL.splay += .055 * rise + .15 * bump(t, .38, .06) * strength
    p.earR.splay += .055 * rise + .11 * bump(t, .41, .06) * strength
    p.eyes.open *= 1 - bump(t, .71, .029)
    p.eyes.lookX = glance
    return p
  }

  function gait(t, running) {
    const strideLength = running ? stride.run : stride.walk
    // Short steps share a little double support. A longer swing in the run
    // leaves a short flight between the two landings.
    const swing = running ? .66 : .45
    const shift = running ? 0 : .025
    const sway = sin(t - shift)
    const bounce = cos(2 * (t - (running ? .075 : .24)))
    const nod = cos(2 * (t - (running ? .125 : .29)))
    const p = over(stand, {
      pelvis: { x: -3.1 * sway, y: 17.6 + (running ? 2.2 : 1.2) * bounce },
      chest: { x: -3.5 * sway, y: 33 + 1.7 * bounce, z: running ? 9.6 : 6.7 },
      head: {
        x: -(running ? 2.8 : 4.2) * sin(t - .045),
        y: (running ? 54.2 : 57.8) + (running ? 2.45 : 1.6) * nod,
        z: running ? 16.8 : 10.2,
        pitch: (running ? -.145 : -.21) + .046 * nod,
        roll: (running ? .081 : .122) * sin(t - .055),
        yaw: -.09 * cos(t),
      },
      mouth: { open: running ? .46 + .08 * nod : 0 },
      tail: {
        side: (running ? .12 : .31) + .29 * sin(t - .11),
        curlSide: .23 + .34 * sin(t - .21),
        lift: -.59 - .095 * nod,
        curlUp: (running ? 1.24 : 1.13) - .165 * cos(2 * (t - .055)),
      },
    })
    if (running) p.root.y = 3 * bump(t % .5, .08, .08)
    for (const [index, leg] of legs.entries()) {
      const side = index ? -1 : 1
      const phase = (t + index * .5 - shift + 1) % 1
      const progress = clamp(phase / swing)
      const lift = .5 - .5 * cos(progress)
      // A planted foot travels backwards exactly one stride per cycle. The
      // swing matches this velocity at both ends to avoid a sliding toe.
      p[leg].z = 5.1 + strideLength * (ss(0, swing, phase) - phase - (1 - swing) / 2)
      p[leg].x = side * (7.9 + 1.65 * lift)
      p[leg].y = (running ? 10 : 6.8) * lift
      p[leg].curl = (running ? .86 : .54) * bump(progress, .64, .36)
      const gill = index ? p.earR : p.earL
      gill.splay = (running ? .14 : .072) * nod + side * .06 * sway
      gill.pitch = (running ? .17 : .05) - .052 * bounce
    }
    return p
  }

  function lieDown(t) {
    if (t < .3) return pose.lerp(stand, seated, ss(0, .3, t))
    const p = pose.lerp(seated, asleep, ss(.32, .92, t))
    p.fx.zzz = ss(.86, 1, t)
    p.eyes.open = 1 - ss(.49, .74, t)
    p.head.pitch += .13 * bump(t, .54, .22)
    p.head.y += 2.1 * bump(t, .56, .2) - 1.1 * bump(t, .89, .1)
    p.tail.curlUp += .31 * bump(t, .54, .23)
    return p
  }

  function wake(t) {
    const p = t < .39 ? pose.lerp(asleep, seated, ss(.05, .39, t))
      : pose.lerp(seated, stand, ss(.45, .73, t))
    const yawn = bump(t, .39, .185)
    p.eyes.open = ss(.035, .22, t) * (1 - yawn)
    p.fx.zzz = 1 - ss(0, .12, t)
    p.head.y += 3.1 * yawn + 2 * bump(t, .72, .1)
    p.head.pitch -= .2 * yawn
    p.head.roll += .12 * win(t, .54, .94, .13) * sin(t * 5)
    p.earL.splay += .19 * yawn
    p.earR.splay += .19 * yawn
    p.mouth.open = .82 * yawn
    return p
  }

  // The controller also samples the hit pose to align the toe with the pointer.
  function kick(t, side) {
    const hit = clips.clips.pawLeft.hit
    const both = side === 0
    const dip = bump(t, .085, .085)
    const flight = clamp((t - .1) / (hit - .1))
    const arc = 4 * flight * (1 - flight)
    const reachWeight = ss(.14, hit, t) * (1 - ss(.54, .93, t))
    const land = bump(t, hit + .065, .1)
    const spring = bump(t, .685, .185)
    const lean = side * (arc - .65 * land)
    const drop = (both ? 5 : 2) * dip + (both ? 7 : 4.4) * land
    const follow = bump(t, hit + .13, .14) - .55 * spring
    const impact = t < hit ? 0 : 1 - ss(hit, hit + .285, t)
    const p = over(stand, {
      root: { y: both ? 16.5 * arc + 2.4 * spring : 0 },
      head: {
        x: -6.2 * lean, z: 7 + 13 * reachWeight - 3 * dip,
        y: stand.head.y - drop + 2 * spring, roll: .215 * lean,
        pitch: stand.head.pitch - .115 * arc + .145 * land,
      },
      chest: { x: -3.5 * lean, z: 5 + 13 * reachWeight, y: stand.chest.y - .72 * drop },
      pelvis: { x: -2.5 * lean, z: 4 + 12 * reachWeight, y: stand.pelvis.y - .48 * drop },
      tail: {
        lift: stand.tail.lift + .32 * follow - .22 * arc,
        side: stand.tail.side - .53 * lean, curlUp: stand.tail.curlUp + .32 * land,
      },
      earL: { splay: .21 * follow - .18 * arc + .14 * lean },
      earR: { splay: .21 * follow - .18 * arc - .14 * lean },
      eyes: { happy: both ? arc : 0 },
      mouth: { open: (both ? .58 : .22) * arc },
      fx: { impactL: side >= 0 ? impact : 0, impactR: side <= 0 ? impact : 0 },
    })
    for (const [index, leg] of legs.entries()) {
      const sign = index ? -1 : 1
      if (!both && sign !== side) continue
      p[leg].x = mix(stand[leg].x, sign * (both ? 7.1 : 4), reachWeight) + sign * (both ? 2 : 4) * arc
      p[leg].z = mix(stand[leg].z, reach, reachWeight)
      p[leg].y = (both ? 2 : 9) * arc + (both ? 1.4 : 4.7) * spring
      p[leg].curl = .78 * arc + .44 * spring
    }
    return p
  }

  function stretchAt(t, height = 0) {
    const raised = clamp(height / 30)
    const tug = .5 - .5 * cos(2 * t)
    const p = over(stand, {
      pelvis: { y: 14 + tug, z: 6 },
      chest: { y: 22 + 6 * raised - 2 * tug, z: 16 },
      head: {
        y: 36 + 7 * raised - 3 * tug, z: 24 + 3 * tug,
        pitch: .095 - .14 * raised, roll: .115 * sin(t),
      },
      tail: { lift: .18 + .16 * tug, side: .37 * sin(t), curlUp: .48 - .22 * sin(2 * t - .12) },
      eyes: { lookY: -1 },
    })
    p.earL.splay = p.earR.splay = -.12 * tug
    for (const leg of legs) p[leg].z = 17.5
    return p
  }

  function scream(p, value, loud = 1, clock = 0) {
    const open = clamp(value)
    p.mouth.open = mix(p.mouth.open, .65 + .35 * loud, open)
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
    const steps = root.yaw * 3 / TAU
    const p = pose.lerp(stand, gait(steps, false), weight)
    // Pivot on alternating feet. The feet swing in opposite directions
    // around the vertical axis, with a small hop to finish.
    for (const [index, leg] of legs.entries()) {
      const side = index ? -1 : 1
      p[leg].z = stand[leg].z + 3.6 * cos(steps) * weight
      p[leg].x += side * 1.2 * weight
    }
    p.root.yaw = root.yaw
    p.root.y = 4.2 * bump(t, .82, .077)
    p.head.yaw += .19 * weight
    p.head.roll += .11 * weight
    p.tail.side = stand.tail.side + (.36 + .26 * sin(steps - .15)) * weight
    p.tail.curlSide += .68 * weight
    p.tail.curlUp += .26 * weight
    p.eyes.happy = eyes.happy
    p.mouth.open = .56 * weight
    p.fx = fx
    return p
  }

  function tumble(t, yaw, original) {
    const { root, fx, eyes } = original(t, yaw)
    const spin = win(t, 0, .435, .075)
    const fall = ss(.44, .585, t) * (1 - ss(.82, .985, t))
    const rebound = bump(t, .628, .05)
    const p = pose.lerp(stand, seated, fall)
    p.root.yaw = root.yaw + .4 * fall
    p.root.roll = .155 * sin(t * 4) * spin - 1.28 * fall + .115 * rebound
    p.root.pivotY = 28
    p.head.y -= 4 * spin + 4 * fall
    p.head.roll += fall * (.7 + .06 * sin(t * 5))
    p.tail.side += .53 * spin - .93 * fall
    p.tail.lift += .23 * spin + .38 * bump(t, .605, .116)
    p.legFL.y += fall * (4.2 + 3.4 * sin(t * 9))
    p.legFR.y += fall * (3.2 - 2.4 * sin(t * 9))
    p.earL.splay += .53 * fall
    p.earR.splay -= .19 * fall
    p.eyes = eyes
    p.fx = fx
    return p
  }

  function roll(t) {
    const tuck = win(t, 0, .97, .24)
    const land = bump(t, .865, .108)
    const p = pose.lerp(stand, seated, tuck)
    p.root.pitch = TAU * ss(.075, .865, t)
    p.root.pivotY = 27
    p.head.y -= 13 * tuck + 3.8 * land
    p.head.pitch += .62 * tuck
    p.head.z += 2.5 * tuck
    p.chest.y -= 3.5 * tuck + 2 * land
    p.pelvis.z -= 4 * tuck
    for (const leg of legs) {
      p[leg].z -= 9 * tuck
      p[leg].y = 4 * win(t, .11, .795, .15)
    }
    // Curl the tail around the hip just after the body tucks.
    const fold = win(t, .04, .994, .25)
    p.tail.side += .4 * fold
    p.tail.curlSide += 1.03 * fold
    p.tail.lift += .23 * bump(t, .74, .18)
    p.earL.splay = p.earR.splay = -.22 * tuck + .14 * land
    p.eyes.open -= tuck
    return p
  }

  clips.own.wooper = {
    motion: {
      legs, reach, stride,
      // The target is at foot level. Leave room for the head and side gills.
      inset: { side: 42, top: 90, bottom: 19 },
      // Face the nearest edge so the body stays inside when a foot reaches
      // for the ball against the wall. Elsewhere use the stage's default heading.
      restHeading(x, width, scale) {
        if (Math.min(x, width - x) < 78 * scale) return x < width / 2 ? -1 : 1
      },
      // Follow the ball with the nose. The controller's default grip pulls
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
    toy: { draw: drawWaveBall, dragLabel: '拖精灵球' },
    // Use the same face and gill joints as the stage. Tuck the tail behind
    // the chest so only the portrait shows through the picker.
    badgePadding: 4,
    drawBadge(ctx, selected) {
      const portrait = over(stand, {
        tail: { side: 0, curlSide: 0 },
        mouth: { open: selected ? .55 : 0 },
      })
      rig.draw(ctx, portrait, { coat: 'wooper', x: 22, y: 47.2, scale: .48, shadow: false })
    },
    guide: {
      pawLeft: { time: .38, yaw: -Math.PI / 4 },
      pawRight: { time: .38, yaw: Math.PI / 4 },
      pawBoth: { time: .25, yaw: 0 },
      roll: { time: .64 },
    },
    solve, vector: draw,
    coats: { wooper: { label: '乌波', fur: '#96c8e9' } },
  })
}
