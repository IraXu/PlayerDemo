// Dimensions in CatRig units. +Y is up, +Z is forward. Only the paint
// pass projects to screen space so every camera sees the same joints.
const TAU = 2 * Math.PI
const skull = [29.5, 21.2, 23]
const ink = '#25364b'
const blue = '#477e9e'
const plum = '#854e7a'

export function solve(p, root, head, H) {
  const { V, add, sub, nrm, cross, lerpV, rot } = H
  const up = V(0, 1, 0)
  const right = V(1, 0, 0)
  const forward = V(0, 0, 1)
  const yaw = p.root.yaw
  const glance = -Math.sin(yaw) * Math.max(0, .25 + .32 * Math.cos(yaw))
  const headAxis = v => root.vec(rot(head.dir(v), up, glance))
  const headAxes = { x: headAxis(right), y: headAxis(up), z: headAxis(forward) }
  const bodyUp = nrm(sub(p.chest, p.pelvis), up)
  const bodyRight = nrm(cross(bodyUp, forward), right)
  const bodyAxes = { x: root.vec(bodyRight), y: root.vec(bodyUp), z: root.vec(cross(bodyRight, bodyUp)) }
  const belly = [15.6, 8.5 + H.len(sub(p.chest, p.pelvis)) * .54, 14]
  const center = lerpV(p.pelvis, p.chest, .46)

  // Keep the skull, torso and both soles above the floor even mid-somersault.
  const bottom = (pt, axes, radii) => root.pt(pt).y -
    Math.hypot(axes.x.y * radii[0], axes.y.y * radii[1], axes.z.y * radii[2])
  const toeCenter = foot => V(foot.x, foot.y + 5.6, foot.z + 3.5)
  root.lift = Math.max(0, -bottom(p.head, headAxes, skull), -bottom(center, bodyAxes, belly),
    -root.pt(p.legFL).y, -root.pt(p.legFR).y,
    5.6 - root.pt(toeCenter(p.legFL)).y, 5.6 - root.pt(toeCenter(p.legFR)).y)

  const skullCenter = root.pt(p.head)
  const hp = (x, y, z) => add(add(add(skullCenter, headAxes.x, x), headAxes.y, y), headAxes.z, z)
  function gill(side, ear) {
    // Settle the far gill behind the skull as the head turns into profile.
    const fold = H.smooth(-side * headAxes.x.z, .58, .94)
    const joint = (x, y = 0) => {
      const length = x - 25
      const height = 2 + (.075 + ear.splay) * length + y - 7 * fold * H.smooth(length, 2, 9)
      const bone = hp(side * (x + .07 * y), height,
        -2 - length * (.53 + ear.pitch))
      bone.y = Math.max(3.2, bone.y)
      return bone
    }
    return {
      base: joint(27), tip: joint(50),
      branches: [[joint(34.5, -11), joint(34.5, 11)], [joint(44, -7.4), joint(44, 7.4)]],
    }
  }

  const pelvis = root.pt(p.pelvis)
  const chest = root.pt(p.chest)
  const torso = root.pt(center)
  function leg(side, foot) {
    const hip = root.pt(V(p.pelvis.x + 8 * side, p.pelvis.y - 3, p.pelvis.z + 2))
    const paw = root.pt(V(foot.x, foot.y + 5.6, foot.z))
    const knee = add(lerpV(hip, paw, .5), root.dir(forward), 1.5 + foot.curl)
    const toe = root.pt(toeCenter(foot))
    return { parent: pelvis, hip, knee, paw, toe, foot: lerpV(paw, toe, .5), floor: root.pt(foot) }
  }

  const tail = []
  const t = p.tail
  let point = add(p.pelvis, forward, -6)
  for (let i = 0; i <= 6; i++) {
    const u = i / 6
    if (i) {
      const angle = t.side + t.curlSide * u
      const lift = t.lift + t.curlUp * u
      const reach = 5.2 * Math.cos(lift)
      point = add(point, V(reach * Math.sin(angle), 5.2 * Math.sin(lift), -reach * Math.cos(angle)))
    }
    const bone = root.pt(point)
    bone.y = Math.max(bone.y, p.root.y + 6 + u * 5.5)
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

function tapered(a, bend, b, from, to) {
  // Looking down the length of a limb can project its knee past the toe.
  // Keep the projected outline from folding back through its own end cap.
  const chord = Math.hypot(b.x - a.x, b.y - a.y)
  if (chord <= to - from) return oval(b.x, b.y, to, to)
  const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2
  const dx = bend.x - mx, dy = bend.y - my
  const amount = Math.min(1, .2 * chord / (Math.hypot(dx, dy) || 1))
  const control = { x: mx + dx * amount, y: my + dy * amount }
  // Match the two end caps to their own tangents, even when the tail curls.
  const start = Math.atan2(control.y - a.y, control.x - a.x) + Math.PI / 2
  const end = Math.atan2(b.y - control.y, b.x - control.x) + Math.PI / 2
  const ax = Math.cos(start) * from, ay = Math.sin(start) * from
  const bx = Math.cos(end) * to, by = Math.sin(end) * to
  const c1x = (a.x + 2 * control.x) / 3, c1y = (a.y + 2 * control.y) / 3
  const c2x = (b.x + 2 * control.x) / 3, c2y = (b.y + 2 * control.y) / 3
  const path = new Path2D()
  path.arc(a.x, a.y, from, start, start + Math.PI)
  path.bezierCurveTo(c1x - ax, c1y - ay, c2x - bx, c2y - by, b.x - bx, b.y - by)
  path.arc(b.x, b.y, to, end - Math.PI, end)
  path.bezierCurveTo(c2x + bx, c2y + by, c1x + ax, c1y + ay, a.x + ax, a.y + ay)
  path.closePath()
  return path
}

function gradient(ctx, top, bottom, light, dark) {
  const fill = ctx.createLinearGradient(0, top, 0, bottom)
  fill.addColorStop(0, light)
  fill.addColorStop(1, dark)
  return fill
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
      band.push(body.surface(u * (.43 + .085 * i), .34 - .294 * i + .082 * u * u))
    }
    curve(ctx, band, '#2c527e', 2.65)
  }
}

function paintFace(ctx, head, pose, H) {
  const { open, happy, dizzy, phase, lookX, lookY } = pose.eyes
  const mouth = H.clamp(pose.mouth.open, 0, 1)
  for (const side of [-1, 1]) {
    const az = side * .675 + lookX * .045
    const el = .16 + lookY * .055
    const eye = head.surface(az, el)
    if (eye.facing < .015) continue
    const horiz = head.surface(az + .01, el)
    const angle = Math.atan2(horiz.y - eye.y, horiz.x - eye.x)
    const width = H.smooth(eye.facing, .01, .52)
    ctx.save()
    ctx.translate(eye.x, eye.y)
    ctx.rotate(angle)
    ctx.scale(.28 + .72 * width, 1)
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
      ctx.fill(oval(0, 0, 2.5, 2.6 * open))
      if (open > .7) {
        ctx.fillStyle = '#fff'
        ctx.fill(oval(-.78, -1, .72, .72))
      }
    }
    ctx.restore()
    const cheek = head.surface(az * 1.035, el - .25)
    if (cheek.facing > .08) {
      ctx.fillStyle = happy > .45 ? '#ef9bb0' : '#f1b4c3'
      ctx.fill(oval(cheek.x, cheek.y, 3.4 * width, 1.35, angle))
    }
  }

  const smile = [], lip = []
  for (let i = -14; i <= 14; i++) {
    const u = i / 14
    const edge = 1 - u * u
    const az = u * (.412 + .05 * mouth)
    const top = -.046 - (.134 - .11 * mouth) * edge
    smile.push(head.surface(az, top))
    lip.push(head.surface(az, top - .55 * mouth * Math.pow(edge, .7)))
  }
  if (mouth > .02) {
    const visible = [...smile, ...lip.reverse()].filter(pt => pt.facing > 0)
    ctx.beginPath()
    for (const pt of visible) ctx.lineTo(pt.x, pt.y)
    ctx.closePath()
    ctx.fillStyle = '#903f5b'
    ctx.fill()
    ctx.lineWidth = 1.35
    ctx.strokeStyle = ink
    ctx.stroke()
    ctx.save()
    ctx.clip()
    const tongue = head.surface(0, -.55)
    ctx.fillStyle = '#f88e9a'
    ctx.fill(oval(tongue.x, tongue.y, 8, 5))
    ctx.restore()
  }
  curve(ctx, smile, ink, 1.85)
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
  ctx.lineCap = ctx.lineJoin = 'round'

  if (options.shadow !== false) {
    const alpha = H.clamp(pose.shadow.alpha, 0, 1) / (1 + Math.max(0, pose.root.y) * .055)
    const size = pose.shadow.scale
    shadow(ctx, body.x, rig.spine.z * H.SE, 29 * size, 9 * size, .24 * alpha)
    shadow(ctx, tip.x, rig.tail.at(-1).z * H.SE, 17, 6, .14 * alpha)
  }

  // Use the middle joint as a point *on* the curve, not its control handle.
  const bend = {
    x: 2 * tail[3].x - (tail[0].x + tip.x) / 2,
    y: 2 * tail[3].y - (tail[0].y + tip.y) / 2,
  }
  parts.push({
    depth: tail[3].depth - 3,
    path: tapered(tail[0], bend, tip, 6, 11.7),
    fill: gradient(ctx, tip.y - 10, tip.y + 10, '#88cee6', '#59a7cc'),
    line: blue,
  })
  for (const leg of [rig.legFL, rig.legFR]) {
    const hip = project(leg.hip), knee = project(leg.knee), toe = project(leg.toe)
    parts.push({
      depth: (hip.depth + toe.depth) / 2 - 5,
      path: tapered(hip, knee, toe, 5.25, 5.6),
      fill: gradient(ctx, hip.y, toe.y + 5, '#61adcf', '#8bcfe5'),
      line: blue,
    })
  }
  parts.push({
    ...body,
    fill: gradient(ctx, body.y - 4, body.y + body.height, '#6fb9da', '#a4dff0'),
    line: blue,
    paint: () => paintBelly(ctx, body),
  })
  for (const ear of [rig.earL, rig.earR]) {
    const end = project(ear.tip), start = project(ear.base)
    const path = new Path2D()
    for (const [a, b] of [[start, end], ...ear.branches.map(pair => pair.map(project))]) {
      path.moveTo(a.x, a.y)
      path.lineTo(b.x, b.y)
    }
    parts.push({ depth: start.depth, path, strokeWidth: 4.15, fill: '#dc95bc', line: plum })
  }
  parts.push({
    ...head,
    fill: gradient(ctx, head.y - head.height, head.y + head.height, '#a2dff0', '#77c2e3'),
    line: blue,
    paint() {
      ctx.fillStyle = '#529bc053'
      ctx.beginPath()
      ctx.ellipse(head.x, head.y - 4, head.width + 1, head.height, 0, 0, TAU)
      ctx.rect(head.x - 34, head.y - 34, 68, 68)
      ctx.fill('evenodd')
      ctx.fillStyle = '#ffffff8c'
      ctx.fill(oval(head.x - head.width * .43, head.y - head.height * .7, 4.5, 1.6, -.38))
      paintFace(ctx, head, pose, H)
    },
  })

  // Stroke the entire silhouette before any colour. Internal seams stay thin
  // without re-rasterizing the character into a temporary canvas each frame.
  parts.sort((a, b) => a.depth - b.depth)
  if (options.outline !== false) {
    ctx.strokeStyle = H.COL.sticker
    for (const part of parts) {
      ctx.lineWidth = (part.strokeWidth || 0) + 6.6
      ctx.stroke(part.path)
    }
  }
  for (const part of parts) {
    ctx.lineWidth = (part.strokeWidth || 0) + 1.9
    ctx.strokeStyle = part.line
    ctx.stroke(part.path)
    if (part.strokeWidth) {
      ctx.lineWidth = part.strokeWidth
      ctx.strokeStyle = part.fill
      ctx.stroke(part.path)
    } else {
      ctx.fillStyle = part.fill
      ctx.fill(part.path)
    }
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
