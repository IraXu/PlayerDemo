import { nextTick, onBeforeUnmount, shallowRef, watch, type Component, type Ref } from 'vue'

function panel<T extends Component>(load: () => Promise<{ default: T }>) {
  const component = shallowRef<T>()
  let loading: Promise<void> | undefined
  function prepare() {
    if (loading) return loading
    loading = load().then(module => {
      component.value = module.default
      return nextTick()
    }).catch(error => {
      loading = undefined
      throw error
    })
    return loading
  }
  return { component, prepare }
}

export function useRoomPanels(legacy: Readonly<Ref<boolean>>, showToast: (message: string) => void) {
  const panels = {
    options: panel(() => import('./RoomOptions.vue')),
    fortune: panel(() => import('../components/DailyFortune.vue')),
    weather: panel(() => import('../components/WeatherNote.vue')),
    tree: panel(() => import('../components/TreeHollow.vue')),
    play: panel(() => import('../components/CatPlayOverlay.vue')),
  }
  type Name = keyof typeof panels
  // 只让已接管页面的 SW 预取游戏文件。触屏点按时可以和弹窗模块并行下载。
  let playWarmed = false
  function warmPlay() {
    const worker = navigator.serviceWorker?.controller
    if (!worker || playWarmed || worker.state !== 'activated') return
    worker.postMessage({ type: 'WARM_CAT_PLAY' })
    playWarmed = true
  }
  function warmPanel(name: Name) {
    if (name === 'play') warmPlay()
    void panels[name].prepare().catch(() => { /* 点击时重试 */ })
  }

  // 主导航在新版首屏就能点。猫咖各弹窗等用户靠近对应入口再加载。
  watch(legacy, (classic, _, cleanup) => {
    if (classic) return
    const warm = () => warmPanel('options')
    if (typeof window.requestIdleCallback === 'function') {
      const id = window.requestIdleCallback(warm)
      cleanup(() => window.cancelIdleCallback(id))
    } else {
      const id = window.setTimeout(warm, 1000)
      cleanup(() => clearTimeout(id))
    }
  }, { immediate: true })

  // 等弹窗及其样式就绪后再打开，避免出现空壳或打断入场。慢网下只响应最后一次选择。
  let intent = 0
  function cancelPendingPanel() {
    intent++
  }
  onBeforeUnmount(cancelPendingPanel)
  function openPanel(name: Name, open: () => void) {
    if (name === 'play') warmPlay()
    const ticket = ++intent
    if (panels[name].component.value) return open()
    void panels[name].prepare().then(
      () => { if (intent === ticket) open() },
      () => { if (intent === ticket) showToast('加载失败，请检查网络后重试') },
    )
  }

  return {
    RoomOptions: panels.options.component,
    DailyFortune: panels.fortune.component,
    WeatherNote: panels.weather.component,
    TreeHollow: panels.tree.component,
    CatPlayOverlay: panels.play.component,
    warmPanel, openPanel, cancelPendingPanel,
  }
}
