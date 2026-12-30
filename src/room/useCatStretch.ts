import { computed, onBeforeUnmount, ref, watch } from 'vue'
import { track } from './teaseMotion'

const duration = 4380

export function useCatStretch(active: () => boolean, wakeTime: () => number) {
  const elapsed = ref(0)
  const motion = matchMedia('(prefers-reduced-motion: reduce)')
  let timer = 0
  let frame = 0
  let first = true

  function schedule() {
    // Leave a quiet interval after each stretch, including after returning to the tab.
    timer = window.setTimeout(
      () => {
        first = false
        const start = performance.now()
        function tick(now: number) {
          elapsed.value = Math.max(0, now - start)
          if (elapsed.value < duration) frame = requestAnimationFrame(tick)
          else {
            elapsed.value = 0
            schedule()
          }
        }
        frame = requestAnimationFrame(tick)
      },
      first ? 7200 : 18000 + Math.random() * 20000,
    )
  }

  function stop() {
    clearTimeout(timer)
    cancelAnimationFrame(frame)
  }
  function reset() {
    stop()
    // When the wand takes over, blend out the last pose during its wind-up.
    const visible = active() && !document.hidden && !motion.matches
    if (visible && wakeTime() > 0) return
    elapsed.value = 0
    if (visible) schedule()
  }
  watch([active, () => wakeTime() > 0], reset, { immediate: true })
  document.addEventListener('visibilitychange', reset)
  motion.addEventListener('change', reset)
  onBeforeUnmount(() => {
    stop()
    document.removeEventListener('visibilitychange', reset)
    motion.removeEventListener('change', reset)
  })

  return computed(() => {
    const t = elapsed.value
    const weight = t ? track(wakeTime(), [0, 1], [235, 0]) : 0
    return {
      arch: weight * track(t, [0, 0], [940, 1], [1850, 0.86], [3550, 0]),
      paw: weight * track(t, [240, 0], [1360, 1], [2140, 0.95], [3360, 0]),
      lift: weight * track(t, [0, 0], [740, -0.2], [1640, 1], [2370, 0.87], [3340, -0.13], [4000, 0]),
      yawn: weight * track(t, [970, 0], [1250, 0.18], [1780, 1], [2090, 0.94], [2630, 0]),
      tail: weight * track(t, [0, 0], [1190, -11], [2280, -8], [3370, 3], [duration, 0]),
    }
  })
}
