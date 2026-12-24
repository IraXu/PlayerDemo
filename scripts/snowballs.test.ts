import assert from 'node:assert/strict'
import test from 'node:test'
import { createSnowGestures } from '../src/companion/snowGestures.ts'
import { columnStep, snowDepth, useSnowballs, type SnowPiece } from '../src/companion/snowballs.ts'

function field() {
  const drift = Array.from({ length: 1200 / columnStep + 1 }, (_, i) => snowDepth(i))
  const impacts: number[] = []
  const play = useSnowballs((_, layers) => impacts.push(layers))
  play.resize(1200, 800, drift, 0)

  function rollTo(x: number) {
    play.roll(x, 110)
    const ball = play.rolling.value!
    play.finishRoll()
    return ball
  }

  function drop(piece: SnowPiece, x: number) {
    play.pickUp(piece)
    play.move(x, 250)
    play.release(true)
    for (let i = 0; i < 20; i++) play.update(1 / 30)
  }

  return { play, drift, impacts, rollTo, drop }
}

test('small movements do not make a ball and a continuous swipe grows just one', () => {
  const { play, drift } = field()
  assert.ok(drift.every(depth => depth >= 13 && depth <= 19))
  play.roll(100, 8)
  play.finishRoll()
  assert.equal(play.pieces.length, 1)
  play.roll(130, 30)
  const ball = play.rolling.value!
  const { angle, scale } = ball
  play.roll(260, 130)
  assert.ok(ball.scale > scale && ball.angle > angle)
  play.finishRoll()
  assert.equal(play.pieces.length, 2)
  assert.equal(ball.x, 260)
})

test('dragging across a ball only previews a stack until the drop lands', () => {
  const { play, impacts, rollTo } = field()
  const first = rollTo(200)
  const second = rollTo(400)
  play.pickUp(second)
  play.move(205, 250)
  assert.equal(play.dropTarget.value, first)
  play.roll(260, 80)
  assert.equal(play.pieces.length, 3)
  play.move(500, 250)
  play.release(true)
  play.update(1 / 30)
  assert.ok(second.bottom > first.bottom && second.bottom < 250)
  for (let i = 0; i < 20; i++) play.update(1 / 30)
  assert.equal(second.x, 500)
  assert.equal(second.fallSpeed, null)
  assert.deepEqual(impacts, [])
})

test('a pair becomes a snowman, three layers stand and the fourth spreads back into the drift', () => {
  const { play, drift, impacts, rollTo, drop } = field()
  const first = rollTo(300)
  drop(rollTo(520), 302)
  assert.equal(first.layers, 2)
  drop(rollTo(520), 300)
  assert.equal(first.layers, 3)
  drop(rollTo(520), 300)
  assert.deepEqual(impacts, [2, 3, 4])
  assert.equal(play.pieces.length, 1)
  assert.ok(drift[300 / columnStep] > snowDepth(300 / columnStep) + 10)
  assert.equal(drift[400 / columnStep], snowDepth(400 / columnStep))
  assert.equal(rollTo(300).layers, 1)
})

test('the initial snowman counts as two balls and stays gone after a collapse and resize', () => {
  const { play, drift, impacts, rollTo, drop } = field()
  const initial = play.pieces[0]
  const pair = rollTo(400)
  rollTo(404)
  assert.equal(pair.layers, 2)
  drop(pair, initial.x)
  play.resize(390, 844, drift, 0)
  assert.deepEqual(impacts, [2, 4])
  assert.equal(play.pieces.length, 0)
})

function interactions() {
  const world = field()
  const swipes: [number, number][] = []
  const gestures = createSnowGestures(world.play, (from, to) => swipes.push([from.clientX, to.clientX]))
  function pointer(x: number, above = 10, timeStamp = 0) {
    return {
      type: 'pointermove', pointerId: 1, isPrimary: true, pointerType: 'mouse',
      clientX: x, clientY: 800 - above, button: 0, buttons: 0, timeStamp,
    }
  }
  function glide(x: number, above = 10, timeStamp = 0) {
    gestures.move(pointer(x, above, timeStamp), 800, true)
  }
  function press(piece: SnowPiece, above = 18) {
    return gestures.press({ ...pointer(piece.x, above), type: 'pointerdown', buttons: 1 }, piece)
  }
  return { ...world, gestures, swipes, glide, pointer, press }
}

test('slow swipes, pauses, reversals and small changes in height keep the very same ball', () => {
  const { gestures, play, glide, pointer } = interactions()
  glide(100)
  glide(112, 15, 380)
  const ball = play.rolling.value!
  assert.ok(ball && ball.scale < .5)
  for (let i = 0; i < 180; i++) play.update(1 / 30)
  glide(205, 35, 6500)
  assert.equal(ball.x, 205)
  assert.ok(ball.scale > .5 && ball.scale < .8)
  const angle = ball.angle
  glide(145, 18, 6800)
  assert.ok(ball.angle < angle)
  glide(830, 10, 7400)
  gestures.up(pointer(830), 800)
  glide(640, 41, 9200)
  assert.equal(play.rolling.value, ball)
  assert.equal(ball.scale, 1)
  assert.equal(ball.x, 640)
  assert.equal(play.pieces.length, 2)
  glide(710, 70)
  assert.equal(play.rolling.value, undefined)
  assert.equal(ball.x, 640)
  glide(780)
  glide(820)
  assert.equal(play.pieces.length, 3)
})

test('passing another piece cannot grab it or stack prematurely, leaving above it commits once', () => {
  const { play, impacts, gestures, pointer, glide, press, rollTo } = interactions()
  const resting = rollTo(400)
  glide(200)
  glide(300)
  const ball = play.rolling.value!
  gestures.move(pointer(400), 800, false)
  assert.equal(play.dropTarget.value, resting)
  assert.equal(press(ball), false)
  assert.equal(press(resting), false)
  assert.equal(play.dragging.value, undefined)
  assert.equal(play.rolling.value, ball)
  glide(510)
  assert.equal(play.dropTarget.value, undefined)
  assert.deepEqual(impacts, [])
  glide(400)
  glide(400, 80)
  gestures.leave()
  assert.deepEqual(impacts, [2])
})

test('dragging follows the grab offset and cannot sweep snow, including the glide after release', () => {
  const { play, gestures, pointer, glide, swipes, rollTo } = interactions()
  const ball = rollTo(220)
  const { angle, scale, bottom } = ball
  assert.ok(gestures.press({ ...pointer(226, 20), buttons: 1 }, ball))
  gestures.move({ ...pointer(485, 170), buttons: 1 }, 800, true)
  assert.equal(ball.x, 479)
  assert.equal(ball.bottom, bottom + 150)
  gestures.leave()
  gestures.move({ ...pointer(550, 12), buttons: 1 }, 800, true)
  gestures.up(pointer(556, 16), 800)
  play.update(1 / 30)
  assert.equal(gestures.wasDragged(), true)
  assert.equal(ball.x, 550)
  assert.equal(ball.angle, angle)
  assert.equal(ball.scale, scale)
  glide(640)
  glide(780)
  assert.deepEqual(swipes, [])
  assert.equal(play.rolling.value, undefined)
  glide(790, 80)
  glide(800)
  glide(960)
  assert.deepEqual(swipes, [[800, 960]])
  assert.equal(play.pieces.length, 3)
})

test('tiny jitter, moving over controls or holding a mouse button cannot start rolling', () => {
  const { gestures, play, pointer, glide } = interactions()
  for (const x of [200, 204, 199, 204, 201, 205, 200]) glide(x)
  gestures.move(pointer(310), 800, false)
  gestures.move({ ...pointer(400), buttons: 1 }, 800, true)
  gestures.move({ ...pointer(600), buttons: 1 }, 800, true)
  gestures.move({ ...pointer(720), isPrimary: false }, 800, true)
  glide(800)
  assert.equal(play.rolling.value, undefined)
  assert.equal(play.pieces.length, 1)
})

test('click and cancel are distinct from dropping a snowman', () => {
  const { play, gestures, pointer, press, impacts, rollTo } = interactions()
  const snowman = play.pieces[0]
  const start = snowman.x
  const ball = rollTo(400)
  assert.ok(press(snowman))
  gestures.up(pointer(start + 2, 18), 800)
  assert.equal(gestures.wasDragged(), false)
  assert.equal(snowman.x, start)
  assert.ok(press(snowman))
  gestures.move(pointer(ball.x), 800, true)
  gestures.cancel(pointer(ball.x))
  play.update(1 / 30)
  assert.equal(play.dragging.value, undefined)
  assert.equal(snowman.x, start)
  assert.equal(snowman.fallSpeed, null)
  assert.deepEqual(impacts, [])
})

test('touch needs a contact on snow, ignores other pointers and finishes on lift', () => {
  const { play, gestures, pointer } = interactions()
  const touch = (x: number, type = 'pointermove') => ({
    ...pointer(x), type, pointerType: 'touch', pointerId: 7, buttons: 1,
  })
  gestures.move(touch(120), 800, true)
  gestures.move(touch(230), 800, true)
  assert.equal(play.rolling.value, undefined)
  gestures.move(touch(240, 'pointerdown'), 800, true)
  gestures.move(touch(350), 800, true)
  gestures.move(pointer(500), 800, true)
  gestures.up(pointer(700), 800)
  const ball = play.pieces.at(-1)!
  assert.equal(play.rolling.value, ball)
  assert.equal(ball.x, 350)
  gestures.up(touch(350, 'pointerup'), 800)
  assert.equal(play.rolling.value, undefined)
  assert.equal(play.pieces.length, 2)
})

test('approaching the underside of a resting ball does not roll another one', () => {
  const { play, glide, press, rollTo, swipes } = interactions()
  const ball = rollTo(450)
  glide(426, 2)
  glide(450, 2)
  glide(469, 2)
  assert.deepEqual(swipes, [])
  assert.equal(play.rolling.value, undefined)
  assert.ok(press(ball))
})

test('interrupting a roll over a stack discards only the unfinished ball', () => {
  const { play, glide, gestures, pointer, impacts, rollTo } = interactions()
  const stack = rollTo(300)
  rollTo(300)
  rollTo(300)
  glide(520)
  glide(380)
  glide(300)
  assert.equal(play.dropTarget.value, stack)
  gestures.cancel(pointer(300))
  assert.equal(play.rolling.value, undefined)
  assert.equal(play.pieces.length, 2)
  assert.equal(stack.layers, 3)
  assert.deepEqual(impacts, [2, 3])
  glide(405)
  glide(550)
  assert.equal(play.pieces.at(-1)?.x, 550)
  assert.equal(play.rolling.value, play.pieces.at(-1))
})
