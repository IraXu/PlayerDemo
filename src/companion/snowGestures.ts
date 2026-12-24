import type { SnowPiece, useSnowballs } from './snowballs'

type SnowPointer = Pick<PointerEvent,
  'pointerId' | 'isPrimary' | 'pointerType' | 'buttons' | 'button' | 'clientX' | 'clientY' | 'timeStamp' | 'type'>

type Gesture =
  | { kind: 'roll'; pointer: SnowPointer }
  | { kind: 'drag'; pointer: SnowPointer; x: number; bottom: number; moved: boolean }
  | { kind: 'wait'; pointer: SnowPointer }

// 贴着雪面才能起滚，滚起来后允许鼠标在整个球的高度内上下晃动。
export const enterHeight = 24
export const leaveHeight = 48

export function createSnowGestures(
  snow: ReturnType<typeof useSnowballs>,
  sweep: (from: SnowPointer, to: SnowPointer) => void,
) {
  let gesture: Gesture | undefined
  let dragged = false

  function press(event: SnowPointer, piece: SnowPiece) {
    if (!event.isPrimary || event.button !== 0 || !snow.pickUp(piece)) return false
    dragged = false
    gesture = { kind: 'drag', pointer: event, x: piece.x, bottom: piece.bottom, moved: false }
    return true
  }

  function drag(event: SnowPointer) {
    if (gesture?.kind !== 'drag') return
    const dx = event.clientX - gesture.pointer.clientX
    const dy = event.clientY - gesture.pointer.clientY
    if (!gesture.moved && Math.hypot(dx, dy) < 4) return
    gesture.moved = true
    snow.move(gesture.x + dx, gesture.bottom - dy)
  }

  function leave(event?: SnowPointer) {
    if (event && gesture?.pointer.pointerId !== event.pointerId) return
    // 拖拽由按下时捕获的指针控制，离开雪面或窗口边缘都不算松手。
    if (gesture?.kind === 'drag') return
    if (gesture?.kind === 'roll') snow.finishRoll()
    gesture = undefined
  }

  function move(event: SnowPointer, height: number, onEmptySnow: boolean) {
    if (!event.isPrimary || (gesture && event.pointerId !== gesture.pointer.pointerId)) return
    if (gesture?.kind === 'drag') return drag(event)
    const distance = height - event.clientY
    if (distance > leaveHeight) return leave()
    if (gesture?.kind === 'wait') return

    // 起点必须是空白积雪。滚动中越过其他雪球、停顿或折返都属于同一趟。
    if (!snow.rolling.value) {
      if (!onEmptySnow || distance > enterHeight || snow.occupied(event.clientX)) return leave()
      if (event.pointerType === 'mouse' && event.buttons !== 0) return leave()
      if (event.pointerType !== 'mouse' && !gesture && event.type !== 'pointerdown') return
    }
    const from = gesture?.pointer
    gesture = { kind: 'roll', pointer: event }
    if (!from || from.clientX === event.clientX) return
    sweep(from, event)
    snow.roll(event.clientX, event.clientX - from.clientX)
  }

  function up(event: SnowPointer, height: number) {
    if (!gesture || gesture.pointer.pointerId !== event.pointerId) return
    if (gesture.kind === 'roll') {
      // 鼠标靠移出雪面放下，触屏靠抬手放下。
      if (event.pointerType !== 'mouse' || height - event.clientY > leaveHeight) leave()
      return
    }
    if (gesture.kind !== 'drag') return
    drag(event)
    dragged = gesture.moved
    snow.release(dragged)
    // 松手后沿着地面继续移动是拖拽的余程，离开后才能再起滚。
    gesture = event.pointerType === 'mouse' && height - event.clientY <= leaveHeight
      ? { kind: 'wait', pointer: event } : undefined
  }

  function cancel(event?: SnowPointer) {
    if (!gesture || (event && gesture.pointer.pointerId !== event.pointerId)) return
    if (gesture.kind === 'drag') {
      snow.move(gesture.x, gesture.bottom)
      snow.release(false)
      dragged = true
    } else if (gesture.kind === 'roll') {
      // 系统接管滚屏、失焦等中断不应意外合并雪球。
      snow.finishRoll(false)
    }
    gesture = undefined
  }

  return { press, move, up, leave, cancel, wasDragged: () => dragged }
}
