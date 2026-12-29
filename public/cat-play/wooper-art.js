// Dimensions in CatRig units. +Y is up, +Z is forward. Only the paint
// pass projects to screen space so every camera sees the same joints.
const TAU = 2 * Math.PI
const skull = [28.8, 23.1, 24.2]
const ink = '#252535'
const blue = '#354057'
const plum = '#553854'
const sole = 5
const skin = '#9acded'
const shade = '#72a9d5'

export function solve(p, root, head, H) {
  const { V, add, sub, nrm, cross, lerpV, rot } = H
  const up = V(0, 1, 0)
  const right = V(1, 0, 0)
  const forward = V(0, 0, 1)
  const yaw = p.root.yaw
  const glance = -Math.sin(yaw) * Math.max(0, .3 + .31 * Math.cos(yaw))
  const headAxis = v => root.vec(rot(head.dir(v), up, glance))
  const headAxes = { x: headAxis(right), y: headAxis(up), z: headAxis(forward) }
  const bodyUp = nrm(sub(p.chest, p.pelvis), up)
  const bodyRight = nrm(cross(bodyUp, forward), right)
  const shoulders = rot(bodyRight, bodyUp, .4 * glance)
  const bodyAxes = { x: root.vec(shoulders), y: root.vec(bodyUp), z: root.vec(cross(shoulders, bodyUp)) }
  const belly = [14.2, 8.4 + H.len(sub(p.chest, p.pelvis)) * .5, 13.8]
  const center = lerpV(p.pelvis, p.chest, .47)

  // Keep the skull, torso and both soles above the floor even mid-somersault.
  const bottom = (pt, axes, radii) => root.pt(pt).y -
    Math.hypot(axes.x.y * radii[0], axes.y.y * radii[1], axes.z.y * radii[2])
  const toeCenter = foot => V(foot.x, foot.y + sole + foot.curl * 1.4, foot.z + 3.6)
  const clearance = Math.min(bottom(p.head, headAxes, skull), bottom(center, bodyAxes, belly),
    root.pt(p.legFL).y, root.pt(p.legFR).y,
    root.pt(toeCenter(p.legFL)).y - sole, root.pt(toeCenter(p.legFR)).y - sole)
  // During a rotation the pivot can lift the whole model off the ground.
  // Let contact transfer between soles, back and skull, preserving jumps.
  root.lift = p.root.pivotY > 0 ? p.root.y - clearance : Math.max(0, -clearance)

  const skullCenter = root.pt(p.head)
  const hp = (x, y, z) => add(add(add(skullCenter, headAxes.x, x), headAxes.y, y), headAxes.z, z)
  function gill(side, ear) {
    // Settle the far gill behind the skull as the head turns into profile.
    const fold = H.smooth(-side * headAxes.x.z, .42, .9)
    const tilt = .22 + ear.splay
    const sweep = (.41 + ear.pitch + .46 * H.smooth(side * headAxes.x.z, .55, .93))
      * H.smooth(headAxes.z.z, -.72, .04)
    const joint = (x, y = 0) => {
      const length = x - 27
      const height = -1 + tilt * length + y - 9 * fold * H.smooth(length, 1, 10)
      const bone = hp(side * (x - tilt * y), height, -1.5 - length * sweep)
      bone.y = Math.max(2, bone.y)
      return bone
    }
    const fork = (x, size) => [joint(x + 1.6, -size), joint(x + 1.6, size)]
    return {
      base: joint(27), tip: joint(49.6),
      branches: [fork(33.5, 10.8), fork(41.6, 6.7)],
    }
  }

  const pelvis = root.pt(p.pelvis)
  const chest = root.pt(p.chest)
  const torso = root.pt(center)
  function leg(side, foot) {
    const hip = root.pt(V(p.pelvis.x + 7 * side, p.pelvis.y - 6.5, p.pelvis.z + 1))
    const paw = root.pt(V(foot.x, foot.y + sole, foot.z))
    const knee = add(lerpV(hip, paw, .5), root.dir(forward), 1.5 + foot.curl)
    const toe = root.pt(toeCenter(foot))
    return { parent: pelvis, hip, knee, paw, toe, foot: lerpV(paw, toe, .5), floor: root.pt(foot) }
  }

  const tail = []
  const t = p.tail
  let point = add(p.pelvis, forward, -7)
  for (let i = 0; i <= 6; i++) {
    const u = i / 6
    if (i) {
      const angle = t.side + t.curlSide * u
      const lift = t.lift + t.curlUp * u
      const reach = 5.5 * Math.cos(lift)
      point = add(point, V(reach * Math.sin(angle), 5.5 * Math.sin(lift), -reach * Math.cos(angle)))
    }
    const bone = root.pt(point)
    bone.y = Math.max(bone.y, p.root.y + 6 + 6.2 * u)
    tail.push(bone)
  }
  return {
    root: root.pt(V(0, 0, 0)), pelvis, spine: torso, chest, neck: lerpV(chest, skullCenter, .35),
    head: skullCenter, headAxes, bodyAxes, belly, tail,
    earL: gill(1, p.earL), earR: gill(-1, p.earR),
    legFL: leg(1, p.legFL), legFR: leg(-1, p.legFR),
    _: { F: root, hp },
  }
}

function oval(x, y, rx, ry, angle = 0) {
  const path = new Path2D()
  path.ellipse(x, y, rx, ry, angle, 0, TAU)
  return path
}

// Reuse the paths while the toy rolls. The game also loads this module in
// headless pose tests, where there is no canvas until the first draw.
function ballPaths() {
  const wave = new Path2D('M-23 0 C-12 -7 -7 6 2 4 S14 -6 23 -2')
  const lid = new Path2D(wave)
  lid.lineTo(24, -24)
  lid.lineTo(-24, -24)
  lid.closePath()
  return {
    rim: oval(0, 0, 20, 20), lid, wave,
    drop: new Path2D('M0 -5 C1.2 -2.7 5.3 1 5.3 3.6 A5.3 5.3 0 0 1 -5.3 3.6 C-5.3 1 -1.2 -2.7 0 -5Z'),
    bubbles: [oval(-13, 6, 1.35, 1.35), oval(-10, 9, .8, .8)],
    glint: oval(-1.88, 2.1, 1.35, .82, -.92),
    gleam: new Path2D('M-.8 6.4 Q1.6 7.2 3.1 4.9'),
    reflection: [oval(-8.6, -11.9, 3.9, 1.72, -.56), oval(-13.1, -8, 1.16, 1.16)],
  }
}

let ball
export function drawWaveBall(ctx, center, radius, roll, sticker) {
  ball ??= ballPaths()
  const { rim, lid, wave, drop } = ball
  function stroke(path, color, width) {
    ctx.strokeStyle = color
    ctx.lineWidth = width
    ctx.stroke(path)
  }
  ctx.save()
  ctx.translate(center.x, center.y)
  ctx.scale(radius / 20, radius / 20)
  ctx.lineCap = ctx.lineJoin = 'round'
  stroke(rim, sticker, 6.8)
  ctx.fillStyle = '#fffdf5'
  ctx.fill(rim)
  ctx.clip(rim)

  // Rotate the enamel shell and clasp together, keeping the light fixed.
  ctx.save()
  ctx.rotate(roll)
  ctx.fillStyle = '#ef4b48'
  ctx.fill(lid)
  stroke(wave, '#233148', 4)
  stroke(wave, '#3d7ab5', 1.25)
  ctx.fillStyle = '#70d2f1'
  for (const bubble of ball.bubbles) ctx.fill(bubble)
  stroke(drop, '#222e46', 4)
  stroke(drop, '#ffcb5f', 1.8)
  ctx.fillStyle = gradient(ctx, -3, 8, '#99f1ff', '#148bdb')
  ctx.fill(drop)
  ctx.fillStyle = '#fff'
  ctx.fill(ball.glint)
  stroke(ball.gleam, '#def7ff', .85)
  ctx.restore()

  const gloss = ctx.createRadialGradient(-6, -8, 6, -4, -5, 23)
  gloss.addColorStop(0, '#ffffff17')
  gloss.addColorStop(.5, '#ffffff00')
  gloss.addColorStop(1, '#232d5844')
  ctx.fillStyle = gloss
  ctx.fill(rim)
  ctx.fillStyle = '#fff8ecdc'
  for (const spot of ball.reflection) ctx.fill(spot)
  stroke(rim, blue, 1.8)
  ctx.restore()
}

// Project an ellipsoid and its surface markings with the same three axes.
// The two principal radii come from the projected ellipse's covariance.
function ellipsoid(H, position, axes, radii) {
  const c = H.project(position)
  const x = H.project(axes.x), y = H.project(axes.y), z = H.project(axes.z)
  const [w, h, d] = radii
  const product = (i, j) => x[i]*x[j]*w*w + y[i]*y[j]*h*h + z[i]*z[j]*d*d
  const a = product('x', 'x'), b = product('x', 'y'), f = product('y', 'y')
  const delta = Math.hypot(a - f, 2 * b)
  const path = oval(c.x, c.y, Math.sqrt((a + f + delta) / 2), Math.sqrt((a + f - delta) / 2),
    Math.atan2(2 * b, a - f) / 2)

  function surface(longitude, latitude) {
    const u = Math.sin(longitude) * Math.cos(latitude)
    const v = Math.sin(latitude)
    const n = Math.cos(longitude) * Math.cos(latitude)
    const visible = x.depth * u / w + y.depth * v / h + z.depth * n / d
    return {
      x: c.x + x.x * u * w + y.x * v * h + z.x * n * d,
      y: c.y + x.y * u * w + y.y * v * h + z.y * n * d,
      facing: visible * d,
    }
  }
  return { ...c, path, surface, width: Math.sqrt(a), height: Math.sqrt(f) }
}

// Connect two round caps by their common tangents. When seen end-on the
// smaller cap disappears inside the larger one, leaving a single round tip.
function limb(a, b, from, to, taper = 0, mid) {
  const dx = b.x - a.x, dy = b.y - a.y
  const length = Math.hypot(dx, dy)
  if (length <= to - from) return oval(b.x, b.y, to, to)
  const angle = Math.atan2(dy, dx)
  const spread = Math.acos((from - to) / length)
  const ease = Math.min(1, (length - (to - from)) / 16)
  const bend = mid ? ((mid.y - a.y) * dx - (mid.x - a.x) * dy) / length : 0
  const tilt = Math.atan2(2.7 * Math.max(-5, Math.min(5, bend)) * ease, length)
  const pinch = Math.atan2(2 * taper * ease, length)
  const start = angle + tilt, end = angle - tilt
  const path = new Path2D()
  // The handles are tangent to the round caps even when the spine curves.
  function edge(p, q, r, s, u, v) {
    const ax = p.x + Math.cos(u) * r, ay = p.y + Math.sin(u) * r
    const bx = q.x + Math.cos(v) * s, by = q.y + Math.sin(v) * s
    const handle = Math.hypot(bx - ax, by - ay) / 3
    path.bezierCurveTo(ax - handle * Math.sin(u), ay + handle * Math.cos(u),
      bx + handle * Math.sin(v), by - handle * Math.cos(v), bx, by)
  }
  path.arc(a.x, a.y, from, start + spread + pinch, start - spread - pinch + TAU)
  edge(a, b, from, to, start - spread - pinch, end - spread + pinch)
  path.arc(b.x, b.y, to, end - spread + pinch, end + spread - pinch)
  edge(b, a, to, from, end + spread - pinch, start + spread + pinch)
  path.closePath()
  return path
}

function gradient(ctx, top, bottom, light, dark) {
  const fill = ctx.createLinearGradient(0, top, 0, bottom)
  fill.addColorStop(0, light)
  fill.addColorStop(1, dark)
  return fill
}

// Keep a continuous outer contour. The line where a foot or tail meets
// the body fades towards its joint, so a change of depth cannot pop a cap.
function jointLine(ctx, origin, end, crease) {
  const line = ctx.createLinearGradient(origin.x, origin.y, end.x, end.y)
  line.addColorStop(.12, `rgba(53,64,87,${crease})`)
  line.addColorStop(.96, blue)
  return line
}

function curve(ctx, samples, color, width) {
  ctx.beginPath()
  let started = false
  for (const pt of samples) {
    if (pt.facing <= 0) started = false
    else {
      if (started) ctx.lineTo(pt.x, pt.y)
      else ctx.moveTo(pt.x, pt.y)
      started = true
    }
  }
  ctx.strokeStyle = color
  ctx.lineWidth = width
  ctx.stroke()
}

function paintBelly(ctx, body) {
  for (let i = 0; i < 3; i++) {
    const band = []
    for (let j = -10; j <= 10; j++) {
      const u = j / 10
      band.push(body.surface(u * (.44 + .095 * i), .35 - .285 * i + .045 * u * u))
    }
    curve(ctx, band, '#334573', 2.35 + .18 * i)
  }
}

function paintFace(ctx, head, pose, H) {
  const { open, happy, dizzy, phase, lookX, lookY } = pose.eyes
  const mouth = H.clamp(pose.mouth.open, 0, 1)
  for (const side of [-1, 1]) {
    const az = side * .577 + lookX * .045
    const el = .236 + lookY * .055
    const eye = head.surface(az, el)
    if (eye.facing <= .1) continue
    const horiz = head.surface(az + .01, el)
    const angle = Math.atan2(horiz.y - eye.y, horiz.x - eye.x)
    const width = H.smooth(eye.facing, .1, .55)
    ctx.save()
    ctx.translate(eye.x, eye.y)
    ctx.rotate(angle)
    ctx.scale(.24 + .76 * width, .67 + .33 * width)
    ctx.fillStyle = ctx.strokeStyle = ink
    if (dizzy > .5) {
      ctx.beginPath()
      for (let i = 0; i <= 32; i++) {
        const a = side * (phase + i * .39)
        ctx.lineTo(Math.cos(a) * i * .135, Math.sin(a) * i * .135)
      }
      ctx.lineWidth = 1.4
      ctx.stroke()
    } else if (happy > .45 || open < .25) {
      ctx.beginPath()
      ctx.moveTo(-3.5, 0)
      ctx.quadraticCurveTo(0, happy > .45 ? -4.3 : 2.3, 3.5, 0)
      ctx.lineWidth = 1.85
      ctx.stroke()
    } else {
      ctx.fill(oval(0, 0, 2.4, 2.5 * open))
      if (open > .65) {
        ctx.fillStyle = '#fff'
        ctx.fill(oval(-.77, -.95, .53, .53))
      }
    }
    ctx.restore()
  }

  const smile = [], lip = [], tongue = []
  for (let i = -18; i <= 18; i++) {
    const u = i / 18
    const edge = 1 - u * u
    const az = u * (.438 + .036 * mouth)
    const top = -.009 - (.125 - .086 * mouth) * edge
    const depth = .53 * mouth * Math.pow(edge, .65)
    smile.push(head.surface(az, top))
    lip.push(head.surface(az, top - depth))
    tongue.push(head.surface(az, top - depth * (.38 + .7 * u * u)))
  }
  if (mouth > .06) {
    const region = points => {
      ctx.beginPath()
      for (const pt of points) if (pt.facing > 0) ctx.lineTo(pt.x, pt.y)
      ctx.closePath()
    }
    ctx.save()
    lip.reverse()
    region(smile.concat(lip))
    ctx.fillStyle = '#874057'
    ctx.fill()
    ctx.clip()
    region(tongue.concat(lip))
    ctx.fillStyle = '#ef8b98'
    ctx.fill()
    ctx.restore()
    curve(ctx, lip, ink, 1.35)
  }
  curve(ctx, smile, ink, 1.42)
}

function shadow(ctx, x, y, width, height, opacity) {
  ctx.save()
  ctx.translate(x, y)
  ctx.scale(width, height)
  const shade = ctx.createRadialGradient(0, 0, 0, 0, 0, 1)
  shade.addColorStop(0, 'rgba(37,48,62,' + opacity + ')')
  shade.addColorStop(1, 'rgba(37,48,62,0)')
  ctx.fillStyle = shade
  ctx.fillRect(-1, -1, 2, 2)
  ctx.restore()
}

export function draw(ctx, rig, pose, H, options) {
  const { project } = H
  const head = ellipsoid(H, rig.head, rig.headAxes, skull)
  const body = ellipsoid(H, rig.spine, rig.bodyAxes, rig.belly)
  const tail = rig.tail.map(project)
  const tip = tail.at(-1)
  const parts = []
  const shoulder = project(rig.chest)
  const hipCenter = project(H.lerpV(rig.pelvis, rig.chest, .26))
  const torsoFill = gradient(ctx, body.y - 5, body.y + 9, shade, skin)
  const crease = .4 * (1 - Math.cos(pose.root.pitch))
  ctx.lineCap = ctx.lineJoin = 'round'

  if (options.shadow !== false) {
    const alpha = H.clamp(pose.shadow.alpha, 0, 1) / (1 + Math.max(0, pose.root.y) * .055)
    const size = pose.shadow.scale
    shadow(ctx, body.x, rig.spine.z * H.SE, 29 * size, 9 * size, .24 * alpha)
    shadow(ctx, tip.x, rig.tail.at(-1).z * H.SE, 17, 6, .14 * alpha)
  }

  // The paddle widens behind the hips. Keep its root under the torso in
  // front views and let the tip overlap the rump when seen from behind.
  parts.push({
    depth: tail[3].depth - 3,
    path: limb(tail[0], tip, 7.1, 12.2, -1.7, tail[3]),
    fill: gradient(ctx, tip.y, tip.y + 17, skin, shade),
    line: jointLine(ctx, tail[0], tip, .19 + crease),
  })
  for (const leg of [rig.legFL, rig.legFR]) {
    const hip = project(leg.hip), toe = project(leg.toe)
    if (options.shadow !== false && leg.floor.y < 6) {
      shadow(ctx, toe.x, leg.toe.z * H.SE, 10, 4, .28 * (1 - leg.floor.y / 6))
    }
    const depth = (hip.depth + toe.depth) / 2 - 3
    parts.push({
      depth,
      path: limb(hip, toe, 5, 5.5),
      fill: torsoFill,
      line: jointLine(ctx, hip, toe, crease),
    })
  }
  parts.push({
    depth: body.depth,
    path: limb(shoulder, hipCenter, 10.6, 14.5, -1.5),
    fill: torsoFill,
    line: 'rgba(53,64,87,.6)',
    paint: () => paintBelly(ctx, body),
  })
  const limbs = parts.slice()

  const overlap = .42 * (rig.head.y - rig.spine.y)
  for (const ear of [rig.earL, rig.earR]) {
    const end = project(ear.tip), start = project(ear.base)
    const pieces = [limb(end, start, 1.3, 2.4)]
    for (const [i, branch] of ear.branches.entries()) {
      const split = H.lerpV(ear.base, ear.tip, i ? .65 : .29)
      for (const point of branch) pieces.push(limb(project(point), project(split), 1.38, 2.1))
    }
    // Outline the whole gill, then fill its branches together to hide seams.
    parts.push({ depth: start.depth + overlap, pieces, fill: '#d193ba', line: plum })
  }
  parts.push({
    depth: head.depth + overlap, path: head.path,
    fill: skin,
    line: blue,
    paint() {
      ctx.fillStyle = shade
      ctx.beginPath()
      ctx.ellipse(head.x - 2, head.y - 3.6, head.width + 2.2, head.height, 0, 0, TAU)
      ctx.rect(head.x - 38, head.y - 38, 76, 76)
      ctx.fill('evenodd')
      paintFace(ctx, head, pose, H)
    },
  })

  // Stroke the entire silhouette before any colour. Internal seams stay thin
  // without re-rasterizing the character into a temporary canvas each frame.
  parts.sort((a, b) => a.depth - b.depth)
  if (options.outline !== false) {
    ctx.strokeStyle = H.COL.sticker
    ctx.lineWidth = 6.6
    for (const part of parts) for (const path of part.pieces || [part.path]) ctx.stroke(path)
  }
  ctx.strokeStyle = blue
  ctx.lineWidth = 2.1
  for (const part of limbs) ctx.stroke(part.path)
  for (const part of parts) {
    const paths = part.pieces || [part.path]
    ctx.strokeStyle = part.line
    for (const path of paths) ctx.stroke(path)
    ctx.fillStyle = part.fill
    for (const path of paths) ctx.fill(path)
    if (part.paint) {
      ctx.save()
      ctx.clip(part.path)
      part.paint()
      ctx.restore()
    }
  }

  if (pose.spinner.alpha > .01) {
    ctx.save()
    ctx.translate(head.x, head.y - head.height - 11)
    ctx.lineWidth = 2.65
    for (let i = 0; i < 8; i++) {
      const fade = (pose.spinner.phase + 1 - i / 8) % 1
      ctx.globalAlpha = pose.spinner.alpha * (1 - .82 * fade)
      ctx.strokeStyle = ink
      ctx.beginPath()
      ctx.moveTo(0, -4)
      ctx.lineTo(0, -6.8)
      ctx.stroke()
      ctx.rotate(TAU / 8)
    }
    ctx.restore()
  }
}
