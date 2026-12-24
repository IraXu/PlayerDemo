<script setup lang="ts">
import { onMounted, onBeforeUnmount, ref } from 'vue'
import { createSnowGestures, enterHeight, leaveHeight } from '../companion/snowGestures'
import { columnStep, snowDepth, useSnowballs, type SnowPiece } from '../companion/snowballs'

const emit = defineEmits<{ invite: [target: HTMLElement] }>()

const flakeCanvas = ref<HTMLCanvasElement | null>(null)
const driftCanvas = ref<HTMLCanvasElement | null>(null)
const sceneRef = ref<HTMLDivElement | null>(null)
const invitedId = ref<number>()
const seeds: Seed[] = []
const fallenHats: { x: number; age: number }[] = []
const snowballs = useSnowballs((x, layers) => {
  const collapse = layers >= 4
  if (collapse) fallenHats.push({ x, age: 0 })
  for (let i = 0; i < (collapse ? 46 : 12); i++) {
    seeds.push(createSeed(x + (Math.random() - .5) * 36, collapse ? 36 : 24, (Math.random() - .5) * 1.8))
  }
  trimSeeds()
})
const { pieces, rolling, dragging, dropTarget } = snowballs

function trimSeeds() {
  if (seeds.length > SNOW.burstCap) seeds.splice(0, seeds.length - SNOW.burstCap)
}

// 飘雪和雪粒参数取自 svglogo.top 的下雪/积雪效果。
const SNOW = {
  driftHeight: 200,
  driftGain: 3.4,
  driftSpread: 3,
  driftKernel: 6,
  pointerSpan: 26,
  pointerDip: 10,
  pointerCurve: 18,
  burstCap: 240,
  burstEmit: 5,
  burstDrag: 3,
  burstGravity: 490,
  burstGravityRadius: 115,
  burstRadiusBase: 0.7,
  burstRadiusSpread: 2.7,
  burstLifeBase: 0.32,
  burstLifeSpread: 0.4,
  flakeSpacing: 16,
  flakeCap: 110,
  flakeFall: 37,
  flakeSway: 14,
  flakeDrift: 6,
  flakeDriftCycle: 3500,
  flakeRadius: 7,
  flakeBranch: 5,
  flakeElbow: 3,
  flakeFork: 2,
  flakeStrokeWidth: 1.35,
  flakeAlphaLight: 0.38,
  flakeAlphaDark: 0.46,
  flakeColorLight: '#8297ad',
  flakeColorDark: '#f5faff',
  driftFillLight: '#ffffffed',
  driftFillDark: '#d3e3f1cc',
  driftStrokeLight: '#cad8e5',
  driftStrokeDark: '#ffffff',
  burstFill: '#ffffff',
  burstStrokeLight: '#88a5bf',
  burstStrokeDark: '#e3f1ff',
  frameInterval: 1000 / 30,
  maxDelta: 0.08,
}

const DRIFT_HEIGHT = SNOW.driftHeight

interface Flake {
  x: number
  y: number
  scale: number
  angle: number
  spin: number
  phase: number
}
interface Seed {
  x: number
  height: number
  vx: number
  vy: number
  radius: number
  life: number
  angle: number
}

function resampleDrift(prev: number[], width: number) {
  const columns = Math.ceil(width / columnStep) + 1
  return Array.from({ length: columns }, (_, i) => prev[Math.floor((i * prev.length) / columns)] ?? snowDepth(i))
}
function buildFlakePath() {
  const { flakeRadius: r, flakeBranch: branch, flakeElbow: elbow, flakeFork: fork } = SNOW
  const path = new Path2D()
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI) / 3
    const cos = Math.cos(a)
    const sin = Math.sin(a)
    const arms: Array<[number, number, number, number]> = [
      [0, 0, cos * r, sin * r],
      [cos * branch - sin * fork, sin * branch + cos * fork, cos * elbow, sin * elbow],
      [cos * elbow, sin * elbow, cos * branch + sin * fork, sin * branch - cos * fork],
    ]
    for (const [x1, y1, x2, y2] of arms) {
      path.moveTo(x1, y1)
      path.lineTo(x2, y2)
    }
  }
  return path
}
function createFlake(width: number, y: number): Flake {
  const scale = 0.58 + Math.random() * 0.65
  return {
    x: Math.random() * width,
    y,
    scale,
    angle: Math.random() * Math.PI,
    spin: Math.random() - 0.5,
    phase: Math.random() * Math.PI * 2,
  }
}
function createFlakes(width: number, height: number) {
  const count = Math.min(SNOW.flakeCap, Math.ceil(width / SNOW.flakeSpacing))
  return Array.from({ length: count }, () => createFlake(width, Math.random() * height))
}
function pileSnow(drift: number[], column: number, weight = 1) {
  const from = Math.max(0, column - SNOW.driftKernel)
  const to = Math.min(drift.length - 1, column + SNOW.driftKernel)
  for (let i = from; i <= to; i++) {
    const rest = snowDepth(i)
    const falloff = Math.exp(-(((column - i) / SNOW.driftSpread) ** 2))
    drift[i] += (weight * SNOW.driftGain * falloff * (1 - drift[i] / rest))
  }
}
function createSeed(x: number, height: number, velocity: number): Seed {
  const radius = SNOW.burstRadiusBase + Math.random() ** 2 * SNOW.burstRadiusSpread
  return {
    x: x + (Math.random() - 0.5) * columnStep,
    height,
    vx: velocity * (65 + Math.random() * 145) + (Math.random() - 0.5) * 160,
    vy: 85 + Math.random() * 130 + Math.abs(velocity) * 75,
    radius,
    life: SNOW.burstLifeBase + Math.random() * SNOW.burstLifeSpread,
    angle: Math.random() * Math.PI,
  }
}
interface Swipe {
  firstColumn: number
  lastColumn: number
  fromX: number
  fromY: number
  toX: number
  toY: number
  viewportHeight: number
  pointerVelocity: number
  carried: number
}
function swipeSnow(drift: number[], swipe: Swipe) {
  const { firstColumn, lastColumn, fromX, fromY, toX, toY, viewportHeight, pointerVelocity } = swipe
  const spanX = toX - fromX
  let carried = swipe.carried
  const seeds: Seed[] = []
  const from = Math.max(0, firstColumn)
  const to = Math.min(drift.length - 1, lastColumn)
  for (let col = from; col <= to; col++) {
    const progress = spanX ? Math.max(0, Math.min(1, (col * columnStep - fromX) / spanX)) : 1
    const curve = (col * columnStep - fromX - progress * spanX) / SNOW.pointerSpan
    if (Math.abs(curve) >= 1) continue
    const surfaceY = viewportHeight - (fromY + progress * (toY - fromY))
    const target = Math.max(3, surfaceY - SNOW.pointerDip + SNOW.pointerCurve * curve ** 2)
    const prev = drift[col]
    if (!(target >= prev)) {
      drift[col] = target
      carried += prev - target
      while (carried >= SNOW.burstEmit) {
        carried -= SNOW.burstEmit
        seeds.push(createSeed(col * columnStep, prev, pointerVelocity))
      }
    }
  }
  return { carried, seeds }
}
function updateSeeds(seeds: Seed[], dt: number, drift: number[]) {
  for (let i = seeds.length - 1; i >= 0; i--) {
    const s = seeds[i]
    s.life -= dt
    s.vx *= Math.exp((-dt * SNOW.burstDrag) / s.radius)
    s.vy -= dt * (SNOW.burstGravity + SNOW.burstGravityRadius * s.radius)
    s.x += s.vx * dt
    s.height += s.vy * dt
    s.angle += s.vx * dt * 0.07
    if (s.life <= 0 || s.height <= (drift[Math.round(s.x / columnStep)] ?? 0)) seeds.splice(i, 1)
  }
}

// 帽子和胡萝卜落到塌开的雪上，短暂停留后被盖住。重新滚过这里会提前清掉它们。
function drawFallenHats(ctx: CanvasRenderingContext2D, dt: number, drift: number[]) {
  for (let i = fallenHats.length - 1; i >= 0; i--) {
    const hat = fallenHats[i]
    hat.age += dt
    const col = Math.round(hat.x / columnStep)
    const depth = drift[col]
    if (hat.age > 6 || depth < snowDepth(col) + 3) {
      fallenHats.splice(i, 1)
      continue
    }
    const fall = Math.min(1, hat.age / .32)
    ctx.save()
    ctx.globalAlpha = Math.min(1, 6 - hat.age)
    ctx.translate(hat.x, DRIFT_HEIGHT - depth - 28 * (1 - fall ** 2))
    ctx.fillStyle = '#eb802e'
    ctx.fillRect(12, 1, 10, 5)
    ctx.fillRect(22, 3, 10, 3)
    ctx.fillStyle = '#354653'
    ctx.fillRect(3, 8, 4, 4)
    ctx.fillRect(19, 12, 4, 4)
    ctx.translate(-17, 5)
    ctx.rotate(-.45 * fall)
    ctx.fillStyle = '#ec4437'
    ctx.fillRect(-12, -8, 24, 8)
    ctx.fillRect(-7, -12, 14, 5)
    ctx.fillStyle = '#b92828'
    ctx.fillRect(-16, -2, 32, 5)
    ctx.fillStyle = '#c1d1df'
    ctx.fillRect(-3, -17, 9, 7)
    ctx.fillStyle = '#fff'
    ctx.fillRect(-2, -16, 7, 5)
    ctx.restore()
  }
}

function updateFlakes(flakes: Flake[], dt: number, time: number, width: number, height: number, drift: number[]) {
  const wind = SNOW.flakeDrift * Math.sin(time / SNOW.flakeDriftCycle)
  for (let i = 0; i < flakes.length; i++) {
    const f = flakes[i]
    f.angle += f.spin * dt
    f.phase += dt * 0.9
    f.y += dt * SNOW.flakeFall * f.scale
    f.x = (f.x + dt * (SNOW.flakeSway * Math.sin(f.phase) + wind) + width) % width
    const column = Math.round(f.x / columnStep)
    const reach = f.scale * 0.6
    if (f.y + 4 * reach >= height - (drift[column] ?? 0)) {
      pileSnow(drift, column)
      flakes[i] = createFlake(width, -12)
    }
  }
}

let height = 0
let drift: number[] = []
let carried = 0
const gestures = createSnowGestures(snowballs, (from, to) => {
  const span = SNOW.pointerSpan
  const velocity = (to.clientX - from.clientX) / Math.max(4, to.timeStamp - from.timeStamp)
  const result = swipeSnow(drift, {
    firstColumn: Math.floor((Math.min(from.clientX, to.clientX) - span) / columnStep),
    lastColumn: Math.ceil((Math.max(from.clientX, to.clientX) + span) / columnStep),
    fromX: from.clientX,
    fromY: from.clientY,
    toX: to.clientX,
    toY: to.clientY,
    viewportHeight: height,
    pointerVelocity: Math.max(-1, Math.min(1, velocity)),
    carried,
  })
  carried = result.carried
  seeds.push(...result.seeds)
  trimSeeds()
})

let captured: { button: HTMLButtonElement; id: number } | undefined

function pickUp(event: PointerEvent, piece: SnowPiece) {
  if (!gestures.press(event, piece)) return
  const button = event.currentTarget as HTMLButtonElement
  button.setPointerCapture(event.pointerId)
  captured = { button, id: event.pointerId }
}

function lostCapture(event: PointerEvent) {
  if (captured?.id !== event.pointerId) return
  if (dragging.value) gestures.cancel(event)
  captured = undefined
}

function cancelInteraction() {
  gestures.cancel()
  if (captured?.button.hasPointerCapture(captured.id)) captured.button.releasePointerCapture(captured.id)
  captured = undefined
}

function invite(event: MouseEvent, piece: SnowPiece) {
  if (piece.layers === 1 || (event.detail && gestures.wasDragged())) return
  invitedId.value = piece.id
  emit('invite', event.currentTarget as HTMLElement)
}

let teardown: (() => void) | undefined

onMounted(() => {
  const flakeEl = flakeCanvas.value
  const driftEl = driftCanvas.value
  const scene = sceneRef.value
  if (!flakeEl || !driftEl || !scene) return
  const flakeCtx = flakeEl.getContext('2d')
  const driftCtx = driftEl.getContext('2d')
  if (!flakeCtx || !driftCtx) return

  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)')
  const snowPath = buildFlakePath()
  let width = 0
  let flakes: Flake[] = []
  let raf = 0
  let lastSnow = 0
  let lastDrift = 0

  const resize = () => {
    cancelInteraction()
    const oldWidth = width
    width = document.documentElement.clientWidth
    if (oldWidth) for (const hat of fallenHats) hat.x *= width / oldWidth
    height = window.innerHeight
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    for (const [ctx, canvas, h] of [
      [flakeCtx, flakeEl, height],
      [driftCtx, driftEl, DRIFT_HEIGHT],
    ] as const) {
      canvas.width = width * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.lineJoin = 'round'
      ctx.lineCap = 'round'
    }
    drift = resampleDrift(drift, width)
    snowballs.resize(width, height, drift, parseFloat(getComputedStyle(scene).paddingRight))
    flakes = createFlakes(width, height)
  }

  const drawFlake = (ctx: CanvasRenderingContext2D, flake: Flake, dark: boolean) => {
    const scale = flake.scale * 0.6
    ctx.save()
    ctx.translate(flake.x, flake.y)
    ctx.rotate(flake.angle)
    ctx.scale(scale, scale)
    ctx.globalAlpha = flake.scale * (dark ? SNOW.flakeAlphaDark : SNOW.flakeAlphaLight)
    ctx.lineWidth = SNOW.flakeStrokeWidth
    ctx.stroke(snowPath)
    ctx.restore()
  }

  // 底部雪地：沿列高采样出起伏的雪面，填充后在裁剪区内描边形成积雪边缘。
  const drawSnowField = (ctx: CanvasRenderingContext2D, columns: number[], x0: number, bottom: number, step: number) => {
    const end = x0 + (columns.length - 1) * step
    ctx.save()
    ctx.beginPath()
    ctx.moveTo(x0, bottom)
    columns.forEach((h, j) => ctx.lineTo(x0 + j * step, bottom - h))
    ctx.lineTo(end, bottom)
    ctx.fill()
    ctx.clip()
    ctx.lineWidth = 2
    ctx.stroke()
    ctx.restore()
  }

  const renderSnow = (time: number, dt: number, dark: boolean) => {
    updateFlakes(flakes, dt, time, width, height, drift)
    flakeCtx.clearRect(0, 0, width, height)
    flakeCtx.strokeStyle = dark ? SNOW.flakeColorDark : SNOW.flakeColorLight
    for (const flake of flakes) drawFlake(flakeCtx, flake, dark)
  }

  const renderDrift = (dt: number, dark: boolean) => {
    // 浅浅的划痕逐渐被新雪盖住，塌下的雪堆则慢慢沉回雪面。
    for (let i = 0; i < drift.length; i++) {
      const rest = snowDepth(i)
      drift[i] += Math.max(-dt * .65, Math.min(dt * 1.6, rest - drift[i]))
    }
    snowballs.update(dt)
    updateSeeds(seeds, dt, drift)
    driftCtx.clearRect(0, 0, width, DRIFT_HEIGHT)
    driftCtx.fillStyle = dark ? SNOW.driftFillDark : SNOW.driftFillLight
    driftCtx.strokeStyle = dark ? SNOW.driftStrokeDark : SNOW.driftStrokeLight
    drawSnowField(driftCtx, drift, 0, DRIFT_HEIGHT, columnStep)
    drawFallenHats(driftCtx, dt, drift)
    driftCtx.save()
    driftCtx.fillStyle = SNOW.burstFill
    driftCtx.strokeStyle = dark ? SNOW.burstStrokeDark : SNOW.burstStrokeLight
    for (const seed of seeds) {
      driftCtx.globalAlpha = Math.min(1, seed.life / 0.22)
      driftCtx.beginPath()
      driftCtx.ellipse(
        seed.x,
        DRIFT_HEIGHT - seed.height,
        seed.radius,
        seed.radius * 0.8,
        seed.angle,
        0,
        Math.PI * 2,
      )
      driftCtx.fill()
      driftCtx.stroke()
    }
    driftCtx.restore()
  }

  const tick = (now: number) => {
    raf = requestAnimationFrame(tick)
    // 只有雪粒和落下中的雪球需要逐帧绘制，停在原地不必反复重画整屏飘雪。
    const snowFrame = now - lastSnow >= SNOW.frameInterval
    if (!snowFrame && !seeds.length && !pieces.some(piece => piece.fallSpeed !== null)) return
    const dark = document.documentElement.classList.contains('dark')
    if (snowFrame) {
      renderSnow(now, Math.min((now - lastSnow) / 1000, SNOW.maxDelta), dark)
      lastSnow = now
    }
    renderDrift(Math.min((now - lastDrift) / 1000, SNOW.maxDelta), dark)
    lastDrift = now
  }

  const stop = () => cancelAnimationFrame(raf)
  const start = () => {
    stop()
    cancelInteraction()
    if (!width) resize()
    if (reducedMotion.matches) return snowballs.update(0, true)
    if (document.hidden) return
    raf = requestAnimationFrame(tick)
  }
  const onResize = () => {
    resize()
    start()
  }

  const onPointerMove = (event: PointerEvent) => {
    if (!dragging.value && (reducedMotion.matches || !drift.length)) return
    const onEmptySnow = height - event.clientY <= enterHeight && event.target instanceof Element &&
      !event.target.closest('.ui-modal-backdrop, .stage.live, input, textarea, button, a, [contenteditable=true]')
    gestures.move(event, height, onEmptySnow)
  }

  const onPointerUp = (event: PointerEvent) => {
    gestures.up(event, height)
    if (reducedMotion.matches) snowballs.update(0, true)
  }

  const listeners = new AbortController()
  const { signal } = listeners
  start()
  reducedMotion.addEventListener('change', start, { signal })
  document.addEventListener('visibilitychange', start, { signal })
  document.documentElement.addEventListener('pointerleave', gestures.leave, { signal })
  window.addEventListener('blur', cancelInteraction, { signal })
  window.addEventListener('resize', onResize, { signal })
  window.addEventListener('pointerdown', onPointerMove, { passive: true, signal })
  window.addEventListener('pointermove', onPointerMove, { passive: true, capture: true, signal })
  window.addEventListener('pointerup', onPointerUp, { capture: true, signal })
  window.addEventListener('pointercancel', gestures.cancel, { capture: true, signal })

  // 雪人跟随鼠标转动视线、歪头、伸出鼻子。
  const gazeMotion = matchMedia('(min-width: 1025px) and (prefers-reduced-motion: no-preference)')
  const resetGaze = () => {
    for (const snowmanEl of scene.querySelectorAll<HTMLElement>('.snowman')) {
      snowmanEl.style.removeProperty('--tilt')
      snowmanEl.style.removeProperty('--gaze')
      snowmanEl.style.removeProperty('--nose')
    }
  }
  const onGaze = (event: PointerEvent) => {
    if (!gazeMotion.matches || event.pointerType === 'touch' || dragging.value || rolling.value) return
    for (const snowmanEl of scene.querySelectorAll<HTMLElement>('.snowman')) {
      const rect = snowmanEl.getBoundingClientRect()
      const dx = rect.left + rect.width / 2 - event.clientX
      const dy = event.clientY - (rect.top + 28)
      const dist = Math.max(36, Math.hypot(dx, dy))
      const g = dx / dist
      const s = Math.min(dy / dist, 0.25)
      snowmanEl.style.setProperty('--tilt', `${g * s * 8}deg`)
      snowmanEl.style.setProperty('--gaze', `translate(${g * 2.5}px, ${s * 1.2 - 0.4}px)`)
      snowmanEl.style.setProperty('--nose', `scaleX(${g})`)
    }
  }
  window.addEventListener('pointermove', onGaze, { passive: true, signal })
  document.documentElement.addEventListener('pointerleave', resetGaze, { signal })
  gazeMotion.addEventListener('change', resetGaze, { signal })

  teardown = () => {
    stop()
    cancelInteraction()
    listeners.abort()
  }
})

onBeforeUnmount(() => teardown?.())
</script>

<template>
  <div ref="sceneRef" class="snow-scene">
    <canvas ref="flakeCanvas" class="snow-canvas" aria-hidden="true"></canvas>
    <canvas
      ref="driftCanvas"
      class="snow-canvas snow-drift"
      aria-hidden="true"
      :style="{ height: DRIFT_HEIGHT + 'px' }"
    ></canvas>
    <div aria-hidden="true" class="snow-surface" :class="{ active: rolling }"
      :style="{ height: (rolling ? leaveHeight : enterHeight) + 'px' }"
    ></div>
    <button
      v-for="piece in pieces"
      :key="piece.id"
      class="snow-piece"
      :class="{
        snowball: piece.layers === 1,
        snowman: piece.layers > 1,
        rolling: piece === rolling,
        dragging: piece === dragging,
        receiving: piece === dropTarget,
        invited: piece.id === invitedId,
      }"
      :style="{ transform: `translate3d(calc(${piece.x}px - 50%), ${-piece.bottom}px, 0) scale(${piece.scale})` }"
      :data-layers="piece.layers"
      :inert="!!rolling || piece.fallSpeed !== null"
      type="button"
      :aria-label="piece.layers === 1 ? '雪球' : `${piece.layers} 层雪人`"
      @pointerdown="pickUp($event, piece)"
      @lostpointercapture="lostCapture"
      @click.stop="invite($event, piece)"
    >
      <svg
        v-if="piece.layers === 1"
        aria-hidden="true" viewBox="0 0 24 24" shape-rendering="crispEdges"
      >
        <path fill="#fff" stroke="#98b3c9" d="M8 1h8v1h2v1h2v2h1v2h1v2h1v6h-1v2h-1v2h-2v2h-2v1h-2v1H9v-1H7v-1H5v-2H3v-2H2v-2H1V9h1V7h1V5h1V3h2V2h2Z"/>
        <path fill="#dcebf5" d="M2 9h2v5h2v3h3v2h8v-1h3v1h-2v1h-2v1h-2v1H9v-1H7v-1H6v-2H4v-2H3v-2H2Z"/>
        <g :transform="`rotate(${piece.angle * 180 / Math.PI} 12 12)`">
          <path fill="#bad3e5" d="M5 10h2v2H5zm3 4h2v1H8zm6-10h2v1h-2zm3 11h2v2h-2z"/>
          <path fill="#e3f0fa" d="M12 6h2v2h2v2h-2v2h-2v-2h-2V8h2Z"/>
        </g>
      </svg>
      <svg
        v-else
        :key="piece.layers"
        aria-hidden="true" :viewBox="piece.layers === 3 ? '0 0 34 58' : '0 0 34 40'" shape-rendering="crispEdges"
      >
        <g v-if="piece.layers === 3">
          <path fill="#fff" stroke="#aabed0" d="M9 35h16v2h4v3h2v3h1v8h-2v3h-3v2h-4v2H11v-2H7v-2H4v-3H2v-8h1v-3h2v-3h4Z"/>
          <path fill="#dceaf4" d="M3 44h3v5h2v3h5v2h13v1h-4v2H12v-2H8v-2H5v-3H3Zm6-6h16v3H11v-1H9Z"/>
          <path fill="#27313c" d="M18 44h2v2h-2zm0 6h2v2h-2Z"/>
        </g>
        <g fill="none" stroke="#825239" stroke-width="1.5">
          <path d="M10 27 2 19m3 3v-5m-1 5H0M24 26l8-10m-3 4v-6m0 6h5"/>
        </g>
        <g fill="#fff" stroke="#aabed0">
          <path d="M10 20h14v2h3v4h2v9h-2v3h-3v2H10v-2H7v-3H5v-9h2v-4h3Z"/>
        </g>
        <path fill="#dceaf4" d="M6 27h2v5h2v3h4v2h11v1h-2v1H11v-2H8v-3H6Z"/>
        <path fill="#27313c" d="M18 25h2v2h-2zm0 5h2v2h-2zm0 5h2v2h-2Z"/>
        <g class="snowman-head">
          <path fill="#fff" stroke="#aabed0" d="M10 7h14v3h2v7h-2v3H10v-3H8v-7h2Z"/>
          <path fill="#dceaf4" d="M9 11h2v5h2v2h8v1H11v-3H9Z"/>
          <g class="snowman-face">
            <path fill="#27313c" d="M12.5 12h2v2h-2zm7 0h2v2h-2Z"/>
            <path fill="#f4a9a4" d="M11.5 15h2v1h-2zm9 0h2v1h-2Z"/>
            <path fill="#ff862f" d="M16 14h3v3h-3Z"/>
            <path class="snowman-nose" fill="#ff862f" d="M17 14h4v1h4v1h-4v1h-4Z"/>
          </g>
          <path fill="#ec4437" d="M9 8V5h2V3h3V2h6v1h3v2h2v3Z"/>
          <path fill="#b92828" d="M7 7h20v3H7Z"/>
          <path fill="#fff" stroke="#c1d1df" d="M13 1h4v3h-4Z"/>
        </g>
        <path fill="#b92828" d="M9 19h16v4H9zm3 4h4v5h-2v3h-4v-5h2Z"/>
        <path fill="#ec4437" d="M9 19h16v2H9zm1 8h4v2h-4Z"/>
      </svg>
    </button>
  </div>
</template>

<style scoped>
:global(.page:has(.snow-scene) .stage.live:not(.mini,.pseudo,:fullscreen)){z-index:17}
.snow-scene{position:fixed;inset:0;z-index:16;pointer-events:none;overflow:hidden;padding-right:env(safe-area-inset-right, 0px)}
.snow-scene:has(.dragging){z-index:25}
.snow-canvas{position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none;z-index:2}
.snow-drift{top:auto;bottom:0}
.snow-surface{position:absolute;inset:auto 0 0;touch-action:pan-y pinch-zoom;user-select:none}
.snow-surface.active{pointer-events:auto;z-index:4}
@media(any-pointer:coarse) and (prefers-reduced-motion:no-preference){
  .snow-surface{pointer-events:auto}
}
.snow-piece{
  position:absolute;left:0;bottom:0;z-index:1;width:68px;padding:0;border:0;background:none;
  pointer-events:auto;touch-action:none;user-select:none;-webkit-tap-highlight-color:transparent;
  cursor:grab!important;
}
.snow-piece:focus-visible{outline:2px dashed #789eb4;outline-offset:3px;border-radius:6px}
.snow-piece svg{display:block;width:100%;height:auto;overflow:visible;pointer-events:none}
.snow-piece.rolling,.snow-piece.dragging{z-index:3}
.snow-piece.dragging{cursor:grabbing!important;filter:drop-shadow(0 4px 3px #547e9e45)}
.snow-piece.receiving svg{filter:drop-shadow(0 0 3px #609ecb);translate:0 -3px}
.snowball{width:40px;border-radius:50%;transform-origin:50% 100%}
.snowball svg{transition:translate .12s}
.snowball.rolling{pointer-events:none;filter:drop-shadow(0 1px 2px #6896b84d)}
@media(hover:hover) and (pointer:fine){
  .snowball:not([inert]):hover svg{filter:drop-shadow(0 1px 2px #6896b86e)}
}
.snowman svg{scale:-1 1;transform-origin:50% 92%;animation:stack .32s ease-out;transition:translate .12s}
.snowman:active svg{scale:-.95 .95}
.snowman-head{transform-origin:17px 20px;transform:rotate(var(--tilt, 0deg));transition:transform .18s ease-out}
.snowman-face{transform:var(--gaze, translate(2.5px, -0.4px));transition:transform .18s ease-out}
.snowman-nose{transform-origin:17px 15px;transform:var(--nose, scaleX(1));transition:transform .18s ease-out}
.snow-scene:has(~ .snow-visit) .snowman.invited svg{animation:wobble 1.4s .5s ease-in-out 2}
@keyframes stack{0%{transform:scale(1.14,.7)}55%{transform:scale(.95,1.07)}100%{transform:scale(1)}}
@keyframes wobble{15%{rotate:9deg}35%{rotate:-4deg}55%{rotate:2deg}75%{rotate:0deg}}
@media(max-width:720px){.snowman{width:54px}}
@media(prefers-reduced-motion:reduce){
  .snow-canvas{display:none}
  .snowman-head,.snowman-face,.snowman-nose{transition:none}
  .snowman svg{animation:none!important}
}
</style>
