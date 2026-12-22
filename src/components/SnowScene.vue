<script setup lang="ts">
import { onMounted, onBeforeUnmount, ref } from 'vue'

const emit = defineEmits<{ invite: [target: HTMLElement] }>()

const flakeCanvas = ref<HTMLCanvasElement | null>(null)
const driftCanvas = ref<HTMLCanvasElement | null>(null)
const snowmanRef = ref<HTMLButtonElement | null>(null)

function invite() {
  if (snowmanRef.value) emit('invite', snowmanRef.value)
}

// 参数取自 svglogo.top 的下雪/积雪效果，并加重了底部积雪厚度。
const SNOW = {
  columnStep: 4,
  driftHeight: 200,
  driftBaseline: 36,
  driftGain: 3.4,
  driftSpread: 3,
  driftKernel: 6,
  pointerReach: 18,
  pointerTravel: 12,
  pointerSpan: 32,
  pointerDip: 14,
  pointerCurve: 24,
  burstCap: 240,
  burstEmit: 3,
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

function seedRest(x: number) {
  return SNOW.driftBaseline + 2 * Math.cos(x / 9) + 2 * Math.sin(x / 17)
}
function resampleDrift(prev: number[], width: number) {
  const columns = Math.ceil(width / SNOW.columnStep) + 1
  return Array.from({ length: columns }, (_, i) => prev[Math.floor((i * prev.length) / columns)] ?? seedRest(i))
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
    const rest = seedRest(i)
    const falloff = Math.exp(-(((column - i) / SNOW.driftSpread) ** 2))
    drift[i] += (weight * SNOW.driftGain * falloff * (1 - drift[i] / rest))
  }
}
function createSeed(x: number, height: number, velocity: number): Seed {
  const radius = SNOW.burstRadiusBase + Math.random() ** 2 * SNOW.burstRadiusSpread
  return {
    x: x + (Math.random() - 0.5) * SNOW.columnStep,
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
    const progress = spanX ? Math.max(0, Math.min(1, (col * SNOW.columnStep - fromX) / spanX)) : 1
    const curve = (col * SNOW.columnStep - fromX - progress * spanX) / SNOW.pointerSpan
    if (Math.abs(curve) >= 1) continue
    const surfaceY = viewportHeight - (fromY + progress * (toY - fromY))
    const target = Math.max(0, surfaceY - SNOW.pointerDip + SNOW.pointerCurve * curve ** 2)
    const prev = drift[col]
    if (!(target >= prev)) {
      drift[col] = target
      carried += prev - target
      while (carried >= SNOW.burstEmit) {
        carried -= SNOW.burstEmit
        seeds.push(createSeed(col * SNOW.columnStep, prev, pointerVelocity))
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
    if (s.life <= 0 || s.height <= (drift[Math.round(s.x / SNOW.columnStep)] ?? 0)) seeds.splice(i, 1)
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
    const column = Math.round(f.x / SNOW.columnStep)
    const reach = f.scale * 0.6
    if (f.y + 4 * reach >= height - (drift[column] ?? 0)) {
      pileSnow(drift, column)
      flakes[i] = createFlake(width, -12)
    }
  }
}

let teardown: (() => void) | undefined

onMounted(() => {
  const flakeEl = flakeCanvas.value
  const driftEl = driftCanvas.value
  const snowmanEl = snowmanRef.value
  if (!flakeEl || !driftEl) return
  const flakeCtx = flakeEl.getContext('2d')
  const driftCtx = driftEl.getContext('2d')
  if (!flakeCtx || !driftCtx) return

  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)')
  const snowPath = buildFlakePath()
  let width = 0
  let height = 0
  let drift: number[] = []
  let flakes: Flake[] = []
  let seeds: Seed[] = []
  let carried = 0
  let raf = 0
  let last = 0
  let lastPointer: PointerEvent | undefined

  const resize = () => {
    width = document.documentElement.clientWidth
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
    updateSeeds(seeds, dt, drift)
    driftCtx.clearRect(0, 0, width, DRIFT_HEIGHT)
    driftCtx.fillStyle = dark ? SNOW.driftFillDark : SNOW.driftFillLight
    driftCtx.strokeStyle = dark ? SNOW.driftStrokeDark : SNOW.driftStrokeLight
    drawSnowField(driftCtx, drift, 0, DRIFT_HEIGHT, SNOW.columnStep)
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
    if (now - last < SNOW.frameInterval) return
    const dt = Math.min((now - last) / 1000, SNOW.maxDelta)
    last = now
    const dark = document.documentElement.classList.contains('dark')
    renderSnow(now, dt, dark)
    renderDrift(dt, dark)
  }

  const stop = () => cancelAnimationFrame(raf)
  const start = () => {
    stop()
    if (reducedMotion.matches || document.hidden) return
    if (!width) resize()
    raf = requestAnimationFrame(tick)
  }
  const onResize = () => {
    resize()
    start()
  }
  const onVisibility = () => {
    stop()
    if (!document.hidden) start()
  }

  // 鼠标贴近底部时拨开积雪并溅起雪粒。
  const onPointerMove = (event: PointerEvent) => {
    if (!event.isPrimary || reducedMotion.matches || !drift.length) return
    const { clientX, clientY } = event
    if (height - clientY > SNOW.pointerReach + SNOW.pointerTravel) {
      lastPointer = undefined
      return
    }
    const prev = lastPointer
    const samePointer = prev?.pointerId === event.pointerId
    const continuous = Boolean(prev && samePointer && event.timeStamp - prev.timeStamp < 120)
    const from = prev && continuous ? prev : event
    lastPointer = event
    const span = SNOW.pointerSpan
    const firstColumn = Math.max(0, Math.floor((Math.min(from.clientX, clientX) - span) / SNOW.columnStep))
    const lastColumn = Math.min(drift.length - 1, Math.ceil((Math.max(from.clientX, clientX) + span) / SNOW.columnStep))
    const pointerVelocity = Math.max(
      -1,
      Math.min(1, (clientX - from.clientX) / Math.max(4, event.timeStamp - from.timeStamp)),
    )
    const result = swipeSnow(drift, {
      firstColumn,
      lastColumn,
      fromX: from.clientX,
      fromY: from.clientY,
      toX: clientX,
      toY: clientY,
      viewportHeight: height,
      pointerVelocity,
      carried,
    })
    carried = result.carried
    seeds.push(...result.seeds)
    if (seeds.length > SNOW.burstCap) seeds.splice(0, seeds.length - SNOW.burstCap)
  }

  start()
  reducedMotion.addEventListener('change', start)
  document.addEventListener('visibilitychange', onVisibility)
  window.addEventListener('resize', onResize)
  window.addEventListener('pointermove', onPointerMove, { passive: true, capture: true })

  // 雪人跟随鼠标转动视线、歪头、伸出鼻子。
  let gazeCleanup: (() => void) | undefined
  if (snowmanEl) {
    const gazeMotion = matchMedia('(min-width: 1025px) and (prefers-reduced-motion: no-preference)')
    const resetGaze = () => {
      snowmanEl.style.removeProperty('--tilt')
      snowmanEl.style.removeProperty('--gaze')
      snowmanEl.style.removeProperty('--nose')
    }
    const onGaze = (event: PointerEvent) => {
      if (!gazeMotion.matches || event.pointerType === 'touch') return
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
    window.addEventListener('pointermove', onGaze, { passive: true })
    document.documentElement.addEventListener('pointerleave', resetGaze)
    gazeMotion.addEventListener('change', resetGaze)
    gazeCleanup = () => {
      window.removeEventListener('pointermove', onGaze)
      document.documentElement.removeEventListener('pointerleave', resetGaze)
      gazeMotion.removeEventListener('change', resetGaze)
    }
  }

  teardown = () => {
    stop()
    reducedMotion.removeEventListener('change', start)
    document.removeEventListener('visibilitychange', onVisibility)
    window.removeEventListener('resize', onResize)
    window.removeEventListener('pointermove', onPointerMove, true)
    gazeCleanup?.()
  }
})

onBeforeUnmount(() => teardown?.())
</script>

<template>
  <div class="snow-scene">
    <canvas ref="flakeCanvas" class="snow-canvas" aria-hidden="true"></canvas>
    <canvas
      ref="driftCanvas"
      class="snow-canvas snow-drift"
      aria-hidden="true"
      :style="{ height: DRIFT_HEIGHT + 'px' }"
    ></canvas>
    <button
      ref="snowmanRef"
      class="snowman"
      type="button"
      aria-label="邀请小猫来和雪人玩"
      title="邀请小猫来和雪人玩"
      @click="invite"
    >
      <svg aria-hidden="true" width="68" height="80" viewBox="0 0 34 40" shape-rendering="crispEdges">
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
.snow-scene{position:fixed;inset:0;z-index:16;pointer-events:none;overflow:hidden}
.snow-canvas{position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none;z-index:2}
.snow-drift{top:auto;bottom:0}
.snowman{
  position:absolute;right:calc(122px + env(safe-area-inset-right, 0px));
  bottom:env(safe-area-inset-bottom, 0px);
  width:68px;padding:0;border:0;background:none;cursor:pointer;z-index:1;
  pointer-events:auto;touch-action:manipulation;transform:scaleX(-1);transform-origin:50% 100%;
  -webkit-tap-highlight-color:transparent;
}
.snowman:focus-visible{outline:2px dashed #789eb4;outline-offset:3px;border-radius:6px}
.snowman svg{display:block;width:100%;height:auto;overflow:visible;transform-origin:50% 92%}
.snowman:active svg{scale:.95}
.snowman-head{transform-origin:17px 20px;transform:rotate(var(--tilt, 0deg));transition:transform .18s ease-out}
.snowman-face{transform:var(--gaze, translate(2.5px, -0.4px));transition:transform .18s ease-out}
.snowman-nose{transform-origin:17px 15px;transform:var(--nose, scaleX(1));transition:transform .18s ease-out}
.snow-scene:has(~ .snow-visit) .snowman svg{animation:wobble 1.4s .5s ease-in-out 2}
@keyframes wobble{15%{rotate:9deg}35%{rotate:-4deg}55%{rotate:2deg}75%{rotate:0deg}}
@media(max-width:720px){.snowman{width:54px}}
@media(max-width:620px){.snowman{right:calc(94px + env(safe-area-inset-right, 0px))}}
@media(prefers-reduced-motion:reduce){
  .snow-canvas{display:none}
  .snowman-head,.snowman-face,.snowman-nose{transition:none}
  .snowman svg{animation:none!important}
}
</style>
