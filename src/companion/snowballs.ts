import { computed, reactive, ref } from 'vue'

export const columnStep = 4
const ballRadius = 20
const startDistance = 10
const fullDistance = 220

export function snowDepth(column: number) {
  return 16 + 1.5 * Math.cos(column / 9) + 1.5 * Math.sin(column / 17)
}

// 第四个雪球压塌雪人，摊开的雪仍然是雪地的一部分，可以再次被卷起。
function spreadSnow(drift: number[], x: number) {
  const center = Math.round(x / columnStep)
  for (let i = Math.max(0, center - 16); i <= Math.min(drift.length - 1, center + 16); i++) {
    const dx = (i - center) / 16
    const weight = 1 - dx ** 2
    const base = Math.min(snowDepth(i), drift[i] + 24 * weight)
    const depth = weight ** 2 * (14 + 2 * Math.cos(13 * dx) + Math.sin(8 * dx))
    drift[i] = Math.max(drift[i], base + depth)
  }
}

type Layers = 1 | 2 | 3

export interface SnowPiece {
  id: number
  layers: Layers
  x: number
  bottom: number
  angle: number
  scale: number
  fallSpeed: number | null
}

// 坐标以视口底边为原点，x 是中心，bottom 是雪球或整座雪人的底部。
export function useSnowballs(onImpact: (x: number, layers: number) => void) {
  const pieces = reactive<SnowPiece[]>([])
  const rolling = ref<SnowPiece>()
  const dragging = ref<SnowPiece>()
  let nextId = 0
  let travel = 0
  let width = 0
  let height = 0
  let snowmanWidth = 68
  let drift: number[] = []
  let atHome = true

  function makePiece(x: number, layers: Layers) {
    const piece = reactive<SnowPiece>({
      id: nextId++, x, layers, bottom: ground(x), angle: 0, scale: 1, fallSpeed: null,
    })
    pieces.push(piece)
    return piece
  }

  function ground(x: number) {
    return Math.max(0, Math.round(drift[Math.round(x / columnStep)] ?? 0) - 5)
  }

  function constrain(x: number, layers: Layers, scale = 1) {
    const margin = Math.min(width / 2, layers === 1 ? ballRadius * scale : snowmanWidth / 2)
    return Math.max(margin, Math.min(width - margin, x))
  }

  function pieceHeight(piece: SnowPiece) {
    if (piece.layers === 1) return 2 * ballRadius * piece.scale
    return (piece.layers === 2 ? 40 : 58) * snowmanWidth / 34
  }

  function resize(w: number, h: number, columns: number[], safeRight: number) {
    const ratio = width ? w / width : 1
    width = w
    height = h
    snowmanWidth = width <= 720 ? 54 : 68
    drift = columns
    if (!nextId) makePiece(0, 2)
    const homeX = width - safeRight - (width <= 620 ? 94 : 122) - snowmanWidth / 2
    for (const piece of pieces) {
      piece.x = constrain(piece.id === 0 && atHome ? homeX : piece.x * ratio, piece.layers, piece.scale)
      piece.bottom = ground(piece.x)
      piece.fallSpeed = null
    }
  }

  function nearest(piece: SnowPiece) {
    let target: SnowPiece | undefined
    let distance = Infinity
    for (const other of pieces) {
      if (other === piece || other === dragging.value || other === rolling.value || other.fallSpeed !== null) continue
      const dx = Math.abs(other.x - piece.x)
      const reach = other.layers === 1 ? 16 * (piece.scale + other.scale) : snowmanWidth / 2 + 2
      if (dx < reach && dx < distance) {
        target = other
        distance = dx
      }
    }
    return target
  }

  const dropTarget = computed(() => {
    const piece = dragging.value ?? rolling.value
    return piece && nearest(piece)
  })

  // 雪球下面露出的窄缝也算占用，方便从底边靠近后直接抓取。
  function occupied(x: number) {
    return pieces.some(piece => piece.fallSpeed === null &&
      Math.abs(x - piece.x) < (piece.layers === 1 ? ballRadius * piece.scale : snowmanWidth / 2) + 4)
  }

  function land(piece: SnowPiece, target?: SnowPiece) {
    if (!target) {
      piece.bottom = ground(piece.x)
      piece.fallSpeed = null
      return
    }
    const layers = target.layers + piece.layers
    pieces.splice(pieces.indexOf(piece), 1)
    if (layers >= 4) {
      pieces.splice(pieces.indexOf(target), 1)
      spreadSnow(drift, target.x)
    } else {
      target.layers = layers === 2 ? 2 : 3
      target.x = constrain(target.x, target.layers)
      target.scale = 1
      target.angle = 0
    }
    onImpact(target.x, layers)
  }

  function roll(x: number, dx: number) {
    if (dragging.value || !dx) return
    // 起步看净位移，避免原地抖动成球。成球后折返也能继续长大。
    if (!rolling.value) {
      travel += dx
      if (Math.abs(travel) < startDistance) return
      travel = Math.abs(travel)
    } else {
      travel += Math.abs(dx)
    }
    const oldX = rolling.value?.x ?? x - dx
    const ball = rolling.value ??= makePiece(x, 1)
    ball.scale = .36 + .64 * Math.min(1, travel / fullDistance)
    ball.x = constrain(x, 1, ball.scale)
    ball.bottom = ground(ball.x)
    ball.angle += (ball.x - oldX) / (ballRadius * ball.scale)
  }

  function finishRoll(commit = true) {
    const ball = rolling.value
    travel = 0
    rolling.value = undefined
    if (!ball) return
    if (commit) land(ball, nearest(ball))
    else pieces.splice(pieces.indexOf(ball), 1)
  }

  function pickUp(piece: SnowPiece) {
    if (rolling.value || dragging.value || piece.fallSpeed !== null) return false
    travel = 0
    dragging.value = piece
    return true
  }

  function move(x: number, bottom: number) {
    const piece = dragging.value
    if (!piece) return
    piece.x = constrain(x, piece.layers, piece.scale)
    piece.bottom = Math.max(ground(piece.x), Math.min(height - pieceHeight(piece), bottom))
  }

  function release(moved: boolean) {
    const piece = dragging.value
    if (!piece) return
    if (moved && piece.id === 0) atHome = false
    dragging.value = undefined
    if (moved) piece.fallSpeed = 0
  }

  function update(dt: number, instant = false) {
    for (const piece of pieces) {
      if (piece === dragging.value) continue
      if (piece.fallSpeed === null) {
        piece.bottom = ground(piece.x)
        continue
      }
      piece.fallSpeed += 2200 * dt
      piece.bottom -= piece.fallSpeed * dt
      const target = nearest(piece)
      const top = target ? target.bottom + pieceHeight(target) : ground(piece.x)
      if (instant || piece.bottom <= top) land(piece, target)
    }
  }

  return { pieces, rolling, dragging, dropTarget, resize, occupied, roll, finishRoll, pickUp, move, release, update }
}
