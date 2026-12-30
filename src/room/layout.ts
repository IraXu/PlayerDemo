import { computed, ref, watch, watchEffect } from 'vue'

const key = 'shiqi-room-layout'
function readLayout() {
  try {
    if (localStorage.getItem(key) === 'seaside') return 'seaside'
  } catch {
    /* 此浏览器只使用会话内偏好 */
  }
  return 'classic'
}

export const layout = ref<'classic' | 'seaside'>(readLayout())
export const legacy = computed(() => layout.value === 'classic')

/** 未选择时跟随风格，手动选择后两版共用。传入 null 可恢复当前风格的默认值。 */
export function createLayoutSwitch(key: string) {
  const choice = ref<boolean | null>(null)
  try {
    const saved = localStorage.getItem(key)
    if (saved === '1' || saved === '0') choice.value = saved === '1'
  } catch {
    /* 无法读取时沿用界面默认值 */
  }
  const enabled = computed(() => choice.value ?? legacy.value)
  function set(enabled: boolean | null) {
    choice.value = enabled
    try {
      if (enabled === null) localStorage.removeItem(key)
      else localStorage.setItem(key, enabled ? '1' : '0')
    } catch {
      /* 当前页面切换仍生效 */
    }
  }
  return { enabled, set }
}

const narrow = window.matchMedia('(max-width: 760px), (pointer: coarse) and (max-height: 540px)')
const mobile = ref(narrow.matches)
const resize = () => {
  mobile.value = narrow.matches
}
narrow.addEventListener('change', resize)
if (import.meta.hot) import.meta.hot.dispose(() => narrow.removeEventListener('change', resize))
export const tabbed = computed(() => mobile.value && !legacy.value)

watchEffect(() => {
  document.documentElement.dataset.layout = layout.value
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', legacy.value ? '#fafaf6' : '#0071b9')
})

export function toggleLayout() {
  layout.value = legacy.value ? 'seaside' : 'classic'
  try {
    localStorage.setItem(key, layout.value)
  } catch {
    /* 当前页面切换仍生效 */
  }
  window.scrollTo(0, 0)
}

// 手机返回键先收起当前面板。主动关闭也移除本次记录，避免返回键多按一次。
export function useBackLayer(open: () => boolean, close: () => void, { includeClassic = false } = {}) {
  watch(
    open,
    (visible, _, cleanup) => {
      if (
        !visible ||
        (legacy.value && !includeClassic) ||
        !window.matchMedia('(max-width: 760px), (pointer: coarse)').matches
      )
        return
      const id = Math.random().toString(36)
      try {
        history.pushState({ ...history.state, roomLayer: id }, '')
      } catch {
        return
      }
      function back() {
        if (history.state?.roomLayer !== id) close()
      }
      window.addEventListener('popstate', back)
      cleanup(() => {
        window.removeEventListener('popstate', back)
        if (history.state?.roomLayer === id) history.back()
      })
    },
    { immediate: true },
  )
}
