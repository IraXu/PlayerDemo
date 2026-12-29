/**
 * 移植自 kurocat.cc 的暹罗猫渲染器（官方 KuroRenderer / KuroSpec）。
 * 保留官网除「键盘、拖动」以外的全部行为：
 * 鼠标追随（头/眼）、摸头反应、快速晃动时的狩猎兴奋、尾巴甩动、
 * 24 秒不动犯困、呼吸、眨眼、耳朵抖动、常驻大圆瞳。
 */
// renderer 在初始化时读取 window.KuroSpec，须保持加载顺序。
import './spec.js'
import './renderer.js'
import siamese from './siamese.json'

interface KuroCatHandle {
  pause(): void
  resume(): void
  destroy(): void
}

const clamp = (v: number, lo: number, hi: number) => (v < lo ? lo : v > hi ? hi : v)

export function mountKuroCat(canvas: HTMLCanvasElement): KuroCatHandle {
  const win = window as unknown as { KuroSpec?: any; KuroRenderer?: any }
  const Spec = win.KuroSpec
  const Renderer = win.KuroRenderer
  if (!Spec || !Renderer) throw new Error('KuroCat 渲染器未加载')

  const skin = Spec.resolveSkin(siamese.skin)
  Renderer.preloadDecorations?.(skin.decorations || [])

  // 画布本身已经 2x 超采样，3x 屏再放大只会多出 2.25 倍像素而观感差异很小。
  const res = 2
  canvas.width = 360 * res
  canvas.height = 320 * res
  const ctx = canvas.getContext('2d')
  if (!ctx) throw new Error('canvas 2d 不可用')

  const state: any = Renderer.createDefaultState()
  state.huntLocked = true
  state.huntIntensity = 1
  state.marqueeEnabled = false
  state.time = Math.random() * 6

  // 官网 live 状态：鼠标朝向、摸头、狩猎兴奋度
  const live = {
    lastActivity: performance.now(),
    petHead: 0,
    petBody: 0,
    huntEnergy: 0,
    pointerActive: false,
    yaw: 0,
    pitch: 0,
    gazeX: 0,
    gazeY: 0,
    prevX: null as number | null,
    prevY: null as number | null,
    prevTime: 0,
    shakeEnergy: 0,
  }

  const springVel: Record<string, number> = {}
  function spring(key: string, target: number, dt: number, stiffness: number, damping: number) {
    let v = springVel[key] || 0
    let x = state[key]
    const h = dt / 2
    for (let n = 0; n < 2; n++) {
      v += (stiffness * (target - x) - damping * v) * h
      x += v * h
    }
    springVel[key] = v
    state[key] = x
  }

  // pointermove 很密集，布局没变时复用同一个 rect，避免每次移动都触发布局查询。
  let cachedRect: DOMRect | null = null
  const invalidateRect = () => { cachedRect = null }
  function canvasRect() {
    return cachedRect ?? (cachedRect = canvas.getBoundingClientRect())
  }

  function canvasPos(clientX: number, clientY: number) {
    const rect = canvasRect()
    if (!rect.width || !rect.height) return { x: 180, y: 160 }
    return {
      x: ((clientX - rect.left) / rect.width) * 360,
      y: ((clientY - rect.top) / rect.height) * 320,
    }
  }

  let running = false
  let wanted = false
  let raf = 0
  let last = 0
  let nextBlink = 2.4
  let nextEar = 3.2

  function onPointerMove(e: PointerEvent) {
    if (!running || e.pointerType === 'touch') return
    const now = performance.now()
    const rect = canvasRect()
    if (!rect.width || !rect.height) return

    // 头/眼追随鼠标（官网全局鼠标跟踪）
    const cx = rect.left + rect.width * 0.5
    const cy = rect.top + rect.height * 0.42
    const nx = clamp((e.clientX - cx) / Math.max(220, window.innerWidth * 0.42), -1, 1)
    const ny = clamp((e.clientY - cy) / Math.max(180, window.innerHeight * 0.42), -1, 1)
    live.pointerActive = true
    live.yaw = nx
    live.pitch = ny * 0.85
    live.gazeX = nx
    live.gazeY = ny
    live.lastActivity = now

    // 快速晃动鼠标 → 尾巴甩动 + 狩猎兴奋
    if (live.prevX !== null && live.prevY !== null && now - live.prevTime < 120) {
      const dist = Math.hypot(e.clientX - live.prevX, e.clientY - live.prevY)
      const dtSec = Math.max(0.008, (now - live.prevTime) / 1000)
      const speed = dist / dtSec
      if (speed > 1350) {
        live.huntEnergy = clamp(live.huntEnergy + (speed - 1100) / 3600, 0, 1)
        live.shakeEnergy = clamp(live.shakeEnergy + (speed - 1100) / 3600, 0, 1)
      }
      if (speed > 700) {
        state.tailFlickXVel = (state.tailFlickXVel || 0) + clamp((e.clientX - live.prevX) * 0.9, -40, 40)
        state.tailAgility = Math.min(1, (state.tailAgility || 0) + 0.06)
      }
    }
    live.prevX = e.clientX
    live.prevY = e.clientY
    live.prevTime = now

    // 鼠标蹭到猫 → 摸头 / 摸身子
    if (e.target === canvas) {
      const pos = canvasPos(e.clientX, e.clientY)
      const hit = Renderer.hitTestCat(pos, skin, state)
      if (hit === 'head') {
        live.petHead = Math.min(1, live.petHead + 0.14)
        live.lastActivity = now
      } else if (hit === 'body') {
        live.petBody = Math.min(1, live.petBody + 0.1)
        live.lastActivity = now
      }
      Renderer.updateTailHover?.(state, skin, pos)
    }
  }

  function onPointerDown(e: PointerEvent) {
    if (!running) return
    invalidateRect()
    const pos = canvasPos(e.clientX, e.clientY)
    const hit = Renderer.hitTestCat(pos, skin, state)
    live.lastActivity = performance.now()
    if (hit === 'head') live.petHead = 1
    else if (hit === 'body') live.petBody = 0.9
  }

  function step(dt: number) {
    state.time += dt

    const idleSec = (performance.now() - live.lastActivity) / 1000
    const isSleeping = idleSec > 24

    if (!isSleeping && live.petHead < 0.35) {
      if (state.time >= nextBlink) {
        const elapsed = state.time - nextBlink
        if (elapsed < 0.08) state.blinkProgress = elapsed / 0.08
        else if (elapsed < 0.17) state.blinkProgress = 1 - (elapsed - 0.08) / 0.09
        else {
          state.blinkProgress = 0
          nextBlink = state.time + 2.6 + Math.random() * 2.4
        }
      }
    } else {
      state.blinkProgress += (0 - state.blinkProgress) * Math.min(1, dt * 10)
    }

    if (state.time >= nextEar) {
      state.earTwitch = (Math.random() < 0.5 ? -1 : 1) * 1.6
      nextEar = state.time + 2.4 + Math.random() * 4.2
    }

    const yaw = live.pointerActive ? live.yaw : Math.sin(state.time * 0.75) * 0.14
    const pitch = live.pointerActive ? live.pitch : 0

    let huntTarget = 0
    let petHeadTarget = 0
    let petBodyTarget = 0
    let sleepTarget = 0
    let earFold = 0
    let squash = 1
    let headY = 0

    if (live.petHead > 0.08) {
      petHeadTarget = live.petHead
      earFold = Math.max(earFold, live.petHead * 0.78)
      squash = Math.min(squash, 1 - live.petHead * 0.05)
      headY = Math.max(headY, live.petHead * 3)
    }
    if (live.petBody > 0.08) {
      petBodyTarget = live.petBody
      earFold = Math.max(earFold, live.petBody * 0.45)
      squash = Math.min(squash, 1 - live.petBody * 0.04)
    }
    if (live.huntEnergy > 0.12 && live.petHead < 0.25) {
      huntTarget = live.huntEnergy
      squash = Math.min(squash, 1 - live.huntEnergy * 0.1)
      headY = Math.max(headY, live.huntEnergy * 7)
      earFold = Math.max(earFold, live.huntEnergy * 0.45)
    }
    if (isSleeping) {
      sleepTarget = Math.min(1, (idleSec - 24) / 3)
      earFold = Math.max(earFold, 0.32 * sleepTarget)
      headY = Math.max(headY, 6 * sleepTarget)
    }

    live.petHead = Math.max(0, live.petHead - dt * 0.55)
    live.petBody = Math.max(0, live.petBody - dt * 0.55)
    live.huntEnergy = Math.max(0, live.huntEnergy - dt * 0.85)
    live.shakeEnergy = Math.max(0, live.shakeEnergy - dt * 0.85)

    state.tailPhase += dt * (live.huntEnergy > 0.25 ? 5.2 : 2.9)

    state.huntLocked = true
    state.shakeHunt = live.shakeEnergy
    huntTarget = Math.max(huntTarget, 1)

    const k = Math.min(1, dt * 9)
    const lerp = (a: number, b: number) => a + (b - a) * k

    state.huntIntensity = lerp(state.huntIntensity, huntTarget)
    const hunt = clamp(state.huntIntensity, 0, 1)
    const headK = 88 + hunt * 75
    const headC = 14.5 + hunt * 4.5

    spring('headYaw', clamp(yaw, -1, 1), dt, headK, headC)
    spring('headPitch', clamp(pitch + 0.35 * sleepTarget, -1, 1), dt, headK, headC)
    spring('bodyTilt', yaw * 0.04, dt, 90, 14)
    spring('headTilt', state.bodyTilt * 0.45 + state.headYaw * (0.11 + hunt * 0.05) - state.headYaw * state.headPitch * 0.04, dt, 130, 16)
    spring('eyeGazeX', (live.pointerActive ? live.gazeX : yaw) * 0.88, dt, 210 + hunt * 80, 21)
    spring('eyeGazeY', (live.pointerActive ? live.gazeY : pitch) * 0.85, dt, 210 + hunt * 80, 21)

    state.petHead = lerp(state.petHead, petHeadTarget)
    state.petBody = lerp(state.petBody, petBodyTarget)
    state.sleepiness = lerp(state.sleepiness, sleepTarget)
    state.earFold = lerp(state.earFold, earFold)
    state.earTwitch = lerp(state.earTwitch, 0)
    state.bodySquash = lerp(state.bodySquash, squash)
    state.headOffsetY = lerp(state.headOffsetY, headY)

    Renderer.stepPhysicsExtras(state, skin, 'idle', dt)

    if (!state.leftPawActive) {
      state.leftPaw.x = lerp(state.leftPaw.x, Renderer.LEFT_PAW_REST.x)
      state.leftPaw.y = lerp(state.leftPaw.y, Renderer.LEFT_PAW_REST.y)
    }
    if (!state.rightPawActive) {
      state.rightPaw.x = lerp(state.rightPaw.x, Renderer.RIGHT_PAW_REST.x)
      state.rightPaw.y = lerp(state.rightPaw.y, Renderer.RIGHT_PAW_REST.y)
    }
  }

  function draw() {
    Renderer.drawScene(ctx, skin, state, {
      kbTheme: 'retroCream',
      eyeTheme: siamese.eyeTheme,
      whiteOutline: false,
      eyeScale: 1.14,
    })
  }

  function frame(now: number) {
    const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000))
    last = now
    step(dt)
    draw()
    raf = requestAnimationFrame(frame)
  }

  function startLoop() {
    if (running || !wanted || document.hidden) return
    running = true
    last = performance.now()
    live.lastActivity = last
    raf = requestAnimationFrame(frame)
  }

  function stopLoop() {
    if (!running) return
    running = false
    cancelAnimationFrame(raf)
  }

  function resume() {
    invalidateRect()
    wanted = true
    startLoop()
  }

  function pause() {
    wanted = false
    stopLoop()
  }

  function onVisibilityChange() {
    if (document.hidden) stopLoop()
    else startLoop()
  }

  window.addEventListener('pointermove', onPointerMove, { passive: true })
  window.addEventListener('resize', invalidateRect, { passive: true })
  window.addEventListener('scroll', invalidateRect, { passive: true, capture: true })
  document.addEventListener('visibilitychange', onVisibilityChange)
  canvas.addEventListener('pointerdown', onPointerDown)

  draw()

  return {
    pause,
    resume,
    destroy() {
      pause()
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('resize', invalidateRect)
      window.removeEventListener('scroll', invalidateRect, { capture: true })
      document.removeEventListener('visibilitychange', onVisibilityChange)
      canvas.removeEventListener('pointerdown', onPointerDown)
    },
  }
}
