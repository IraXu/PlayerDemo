import { onBeforeUnmount, ref } from 'vue'

// 窗景、日期和猫咖卡片使用同一份本机时间。切回页面时立即追上跨天或时区变化。
export function useRoomClock() {
  const now = ref(new Date())
  let timer: number
  function sync() {
    clearTimeout(timer)
    if (document.hidden) return
    now.value = new Date()
    timer = window.setTimeout(sync, 60_000 - (now.value.getTime() % 60_000))
  }
  sync()
  document.addEventListener('visibilitychange', sync)
  window.addEventListener('pageshow', sync)
  onBeforeUnmount(() => {
    clearTimeout(timer)
    document.removeEventListener('visibilitychange', sync)
    window.removeEventListener('pageshow', sync)
  })
  return now
}
