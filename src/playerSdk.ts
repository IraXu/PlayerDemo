/**
 * 播放器 SDK 按需加载：首屏不下载 172KB 的 hmwebplayer.js，
 * 第一次点播放时再加载，并和取流请求并行，避免增加首帧等待。
 */

let loading: Promise<void> | null = null

export function loadPlayerSdk(): Promise<void> {
  if (typeof window === 'undefined') {
    return Promise.reject(new Error('播放器加载失败，请刷新重试'))
  }
  if (typeof window.HMWebPlayer === 'function') return Promise.resolve()

  loading ??= new Promise<void>((resolve, reject) => {
    const script = document.createElement('script')
    script.src = `${import.meta.env.BASE_URL}hmwebplayer.js`
    script.async = true
    script.onload = () => {
      if (typeof window.HMWebPlayer === 'function') {
        resolve()
        return
      }
      loading = null
      reject(new Error('播放器加载失败，请刷新重试'))
    }
    script.onerror = () => {
      loading = null
      script.remove()
      reject(new Error('播放器加载失败，请刷新重试'))
    }
    document.head.appendChild(script)
  })

  return loading
}

// ==================== iPhone 的 ManagedMediaSource 桥接 ====================
// iPhone Safari 没有 window.MediaSource，只有 iOS 17.1+ 的 ManagedMediaSource。
// 播放器 SDK 只认 MediaSource，否则会降级成 canvas 软解——没有 <video>，
// 既不能进系统画中画，切到后台也会停。这里在创建播放器前桥接过去。

type MseCtor = typeof MediaSource

interface MmsWindow extends Window {
  ManagedMediaSource?: MseCtor
  MediaSource?: MseCtor
}

let bridged = false
let bridgeFailed = false
let originalWorker: typeof Worker | null = null

export function isManagedMseBridged(): boolean {
  return bridged
}

/** 桥接后的 MSE 播不了这路流：本次会话退回 canvas，别反复重试 */
export function failManagedMseBridge(): void {
  if (!bridged) return
  bridged = false
  bridgeFailed = true
  delete (window as MmsWindow).MediaSource
  if (originalWorker) {
    window.Worker = originalWorker
    originalWorker = null
  }
}

/**
 * 只在「没有 MediaSource + 有 ManagedMediaSource」的 iPhone/iPad 上生效。
 * SDK 的解封装 worker 也会检查 MediaSource，所以同时包一层 worker。
 */
export function bridgeManagedMse(): void {
  if (bridged || bridgeFailed) return
  if (typeof window.MediaSource !== 'undefined') return
  const ManagedMse = (window as MmsWindow).ManagedMediaSource
  if (typeof ManagedMse !== 'function') return

  // ManagedMediaSource 只能在主线程使用，创建播放器时会显式关掉 worker MSE
  ;(window as MmsWindow).MediaSource = ManagedMse
  wrapPlayerWorker()
  bridged = true
}

function wrapPlayerWorker() {
  if (originalWorker) return
  const Original = window.Worker
  originalWorker = Original
  window.Worker = class ManagedMseWorker extends Original {
    constructor(scriptURL: string | URL, options?: WorkerOptions) {
      const url = String(scriptURL)
      // 只替换播放器的解封装线程入口，其余 worker 保持原样。
      // 注意不能换成 blob URL：worker 里的 wasm 是按脚本位置相对加载的。
      super(isPlayerWorker(url) ? `${import.meta.env.BASE_URL}mms-worker.js` : scriptURL, options)
    }
  }
}

function isPlayerWorker(url: string) {
  return /(^|\/)worker\.js(\?|$)/.test(url)
}
