import { ref, watch, type Ref } from 'vue'

const seenKey = 'shiqi-seaside-opening'

export function useRoomOpening(legacy: Readonly<Ref<boolean>>, status: Readonly<Ref<string>>) {
  const opening = ref(false)
  let visited = false
  watch(
    [legacy, status],
    ([classic, state], _, onCleanup) => {
      if (classic || visited) return
      visited = true
      const motion = matchMedia('(prefers-reduced-motion: reduce)')
      if (state !== 'idle' || motion.matches || document.hidden) return
      try {
        if (sessionStorage.getItem(seenKey)) return
        sessionStorage.setItem(seenKey, '1')
      } catch {
        // In private contexts the per-page flag still prevents replay on return.
      }

      opening.value = true
      const events = ['pointerdown', 'keydown', 'wheel', 'visibilitychange']
      function finish() {
        opening.value = false
        clearTimeout(timer)
        for (const event of events) document.removeEventListener(event, finish, true)
        motion.removeEventListener('change', finish)
      }
      const timer = window.setTimeout(finish, 2800)
      for (const event of events) document.addEventListener(event, finish, { capture: true, passive: true })
      motion.addEventListener('change', finish)
      onCleanup(finish)
    },
    { immediate: true },
  )
  return opening
}
