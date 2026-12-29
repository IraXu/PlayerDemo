import assert from 'node:assert/strict'
import test from 'node:test'
import '../public/cat-play/app.js'

const { CatRig, CatClips, CatController } = globalThis
const legs = ['legFL', 'legFR']

function select(coat) {
  CatRig.coat = coat
  CatClips.animal = CatRig.animal
}

function stage({ width = 1280, height = 800, scale = 1.16, reducedMotion = false } = {}) {
  select('wooper')
  const controller = CatController.create({ x: width / 2, y: height / 2, scale, reducedMotion })
  controller.setBounds(width, height)
  let time = 0
  function advance(frames = 1) {
    let frame
    for (let i = 0; i < frames; i++) frame = controller.update(1 / 60, time += 1000 / 60)
    return frame
  }
  return { controller, advance }
}

test('the picker frames both gills of the front-facing stage model in either state', t => {
  select('wooper')
  const { drawBadge, badgePadding } = CatRig.ANIMALS.wooper
  const smiles = []
  t.mock.method(CatRig, 'draw', (_, pose, options) => {
    assert.equal(options.coat, 'wooper')
    assert.equal(pose.root.yaw, 0)
    const rig = CatRig.solve(pose)
    for (const ear of [rig.earL, rig.earR]) {
      const tip = CatRig.project(ear.tip)
      const x = options.x + tip.x * options.scale
      const y = options.y + tip.y * options.scale
      assert.ok(x > -badgePadding && x < 44 + badgePadding && y > 0 && y < 44)
    }
    smiles.push(pose.mouth.open)
  })
  drawBadge({}, false)
  drawBadge({}, true)
  drawBadge({}, false)
  assert.ok(smiles[1] > smiles[0])
  assert.equal(smiles[2], smiles[0])
})

test('every frame in the eight-direction sheet uses the two-legged rig', () => {
  select('wooper')
  for (const name of CatClips.names) {
    const clip = CatClips.clips[name]
    const lastFrame = clip.loop ? clip.frames : clip.frames - 1
    assert.equal(typeof CatClips.own.wooper[name], 'function', name)
    for (let direction = 0; direction < 8; direction++) {
      const heading = direction * Math.PI / 4
      for (let i = 0; i < clip.frames; i++) {
        const pose = clip.pose(i / lastFrame, heading)
        pose.root.yaw += heading
        const rig = CatRig.solve(pose)
        assert.equal(rig.legBL, undefined)
        assert.equal(rig.legBR, undefined)
        for (const leg of legs) {
          assert.equal(rig[leg].parent, rig.pelvis)
          assert.ok(rig[leg].floor.y >= -1e-6, name)
        }
        for (const gill of [rig.earL, rig.earR]) assert.equal(gill.branches.length, 2)
        for (const joint of [rig.head, rig.chest, rig.earL.tip, rig.earR.tip,
          rig.legFL.toe, rig.legFR.toe, ...rig.tail]) {
          const { x, y, depth } = CatRig.project(joint)
          assert.ok([x, y, depth].every(Number.isFinite), name)
          assert.ok(joint.y >= -1e-6, name)
        }
      }
    }
  }
})

test('rolling and turning rotate the skeleton, and vocalizing preserves the step', () => {
  select('wooper')
  const { roll, purr360, walk } = CatClips.clips
  const upsideDown = CatRig.solve(roll.pose(.48, 0))
  assert.ok(upsideDown.head.y < upsideDown.pelvis.y)
  assert.ok(CatRig.solve(purr360.pose(.48, 0)).headAxes.z.z < 0)
  const pose = walk.pose(.25, 0)
  const before = CatRig.solve(pose)
  CatClips.scream(pose, 1)
  const after = CatRig.solve(pose)
  assert.ok(pose.mouth.open > .9)
  for (const leg of legs) assert.deepEqual(after[leg].toe, before[leg].toe)
})

test('gaits alternate feet and the jump takes both feet off the floor', () => {
  select('wooper')
  for (const name of ['walk', 'run']) {
    const clip = CatClips.clips[name]
    const a = clip.pose(.25), b = clip.pose(.75)
    assert.ok(a.legFL.y > a.legFR.y && b.legFR.y > b.legFL.y)
    assert.equal(clip.pose(0).legFL.y, 0)
  }
  const jump = CatRig.solve(CatClips.clips.pawBoth.pose(.25))
  assert.ok(legs.every(leg => jump[leg].floor.y > 10))
})

test('a planted foot keeps its ground position and only the run has an airborne phase', () => {
  select('wooper')
  const { stride } = CatClips.own.wooper.motion
  for (const name of ['walk', 'run']) {
    const clip = CatClips.clips[name]
    let airborne = false
    let previous = clip.pose(0)
    const planted = new Set()
    for (let i = 1; i <= 120; i++) {
      const pose = clip.pose(i / 120)
      if (legs.every(leg => pose[leg].y + pose.root.y > 0)) airborne = true
      for (const leg of legs) {
        if (previous[leg].y || pose[leg].y || previous.root.y || pose.root.y) continue
        const slide = pose[leg].z - previous[leg].z + stride[name] / 120
        assert.ok(Math.abs(slide) < 1e-6, `${name} ${leg} at step ${i}`)
        planted.add(leg)
      }
      previous = pose
    }
    assert.equal(planted.size, 2)
    assert.equal(airborne, name === 'run')
  }
})

test('kicks keep the support foot down and show the impact only after contact', () => {
  select('wooper')
  for (const [name, support] of [['pawLeft', 'legFR'], ['pawRight', 'legFL'], ['pawBoth', null]]) {
    const clip = CatClips.clips[name]
    for (let i = 0; i < 40; i++) {
      const p = clip.pose(clip.hit * i / 40)
      assert.equal(p.fx.impactL, 0)
      assert.equal(p.fx.impactR, 0)
      if (support) assert.equal(CatRig.solve(p)[support].floor.y, 0)
    }
    const contact = clip.pose(clip.hit)
    const rig = CatRig.solve(contact)
    assert.ok(legs.every(leg => rig[leg].floor.y === 0))
    assert.equal(contact.fx.impactL > 0, support !== 'legFL')
    assert.equal(contact.fx.impactR > 0, support !== 'legFR')
    assert.ok(clip.pose(clip.hit + .065).head.y < contact.head.y)
  }
})

test('looping clips keep the same joint positions across the seam', () => {
  select('wooper')
  for (const name of CatClips.names) {
    const clip = CatClips.clips[name]
    if (!clip.loop) continue
    const joints = t => {
      const r = CatRig.solve(clip.pose(t, 0))
      return [r.head, r.chest, r.legFL.toe, r.legFR.toe, r.earL.tip, r.earR.tip, ...r.tail]
    }
    const first = joints(0)
    for (const [i, point] of joints(1).entries()) {
      for (const axis of ['x', 'y', 'z']) assert.ok(Math.abs(first[i][axis] - point[axis]) < 1e-6, name)
    }
  }
})

test('a click hits once, with the kicking foot or the midpoint of both feet on target', () => {
  const { controller, advance } = stage()
  const hits = []
  controller.on('hit', event => hits.push(event))
  for (const side of ['left', 'right', 'both']) {
    controller.press(side)
    let checked = false
    for (let i = 0; i < 45; i++) {
      const frame = advance()
      if (!hits.length) continue
      assert.equal(checked, false)
      checked = true
      const hit = hits.shift()
      assert.equal(hit.side, side)
      const rig = CatRig.solve(frame.pose)
      const feet = side === 'both' ? legs : [side === 'left' ? 'legFL' : 'legFR']
      let x = frame.x, y = frame.y
      for (const leg of feet) {
        const foot = rig[leg].foot
        x += foot.x * frame.scale / feet.length
        y += foot.z * Math.sin(CatRig.ELEVATION) * frame.scale / feet.length
      }
      assert.ok(Math.hypot(hit.x - x, hit.y - y) < 1, side)
    }
    assert.ok(checked, side)
  }
})

test('fast changes of direction and dragging the ball cannot stretch the legs', () => {
  const { controller, advance } = stage()
  let carried = false
  for (let i = 0; i < 600; i++) {
    if (i === 180) assert.ok(controller.grab({ height: 28, dy: 18 }))
    if (i === 540) controller.drop()
    if (i < 180 && i % 20 === 0) controller.press(i % 40 ? 'left' : 'right')
    if (i < 500) controller.pointerMove(640 + 490 * Math.sin(i * .07), 400 + 260 * Math.sin(i * .11))
    const frame = advance()
    if (frame.grip?.on && frame.grip.g > .8) carried = true
    const rig = CatRig.solve(frame.pose)
    for (const leg of legs) {
      const { hip, toe } = rig[leg]
      assert.ok(Math.hypot(hip.x - toe.x, hip.y - toe.y, hip.z - toe.z) < 24, frame.state)
    }
  }
  assert.ok(carried)
  assert.equal(advance().grip, null)
})

test('rest progresses through sitting and sleeping, then movement wakes the character', () => {
  const { controller, advance } = stage()
  const states = []
  controller.on('state', event => states.push(event.state))
  const sleeping = advance(360)
  assert.deepEqual(states.slice(-3), ['sit', 'lieDown', 'sleep'])
  assert.equal(sleeping.pose.eyes.open, 0)
  controller.pointerMove(780, 440)
  const awake = advance(50)
  assert.ok(states.includes('wake'))
  assert.ok(awake.pose.eyes.open > .9)
})

test('reduced motion suppresses spins even while blending back to idle', () => {
  const { controller, advance } = stage({ reducedMotion: true })
  for (const name of ['spinFall', 'roll', 'purr360']) {
    controller.trigger(name)
    let started = false
    for (let i = 0; i < 210; i++) {
      const { state, pose } = advance()
      if (state === name) started = true
      assert.equal(pose.root.yaw, controller._.yaw)
      assert.equal(pose.root.pitch, 0)
      assert.equal(pose.root.roll, 0)
      assert.equal(pose.root.y, 0)
    }
    assert.ok(started, name)
  }
})

test('resting in any corner keeps the face and gills visible at mobile size', () => {
  const width = 390, height = 844
  const { controller, advance } = stage({ width, height, scale: 1.3 })
  for (const x of [0, width]) for (const y of [0, height]) {
    controller.pointerMove(x, y)
    const frame = advance(145)
    const rig = CatRig.solve(frame.pose)
    for (const point of [rig.head, rig.earL.tip, rig.earR.tip]) {
      const p = CatRig.project(point)
      const cx = frame.x + p.x * frame.scale, cy = frame.y + p.y * frame.scale
      assert.ok(cx > 5 && cx < width - 5 && cy > 5 && cy < height - 5)
    }
  }
})

test('switching species restores the right toy and planted feet', () => {
  const { controller, advance } = stage()
  for (const coat of ['black', 'wooper', 'fox', 'wooper', 'orange']) {
    controller.pointerMove(520, 420)
    advance(2)
    select(coat)
    const { toy } = CatRig.ANIMALS[CatRig.animal]
    if (coat === 'wooper') {
      assert.equal(toy.dragLabel, '拖精灵球')
      assert.equal(typeof toy.draw, 'function')
    } else assert.equal(toy, undefined)
    const rig = CatRig.solve(advance().pose)
    const expected = coat === 'wooper' ? legs : [...legs, 'legBL', 'legBR']
    assert.deepEqual(Object.keys(controller._.feet).sort(), [...expected].sort())
    assert.ok(expected.every(leg => Number.isFinite(rig[leg].toe.x)))
  }
})
