import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch, type Ref } from 'vue'
import {
  clearStreamCache,
  interact,
  LIGHT_DURATION_MS,
  queryStream,
  type StreamInfo,
} from './api'
import { PLAYER_LOAD_ERROR, loadPlayerSdk, bridgeManagedMse, failManagedMseBridge, isManagedMseBridged } from './playerSdk'
import { copy, isBear } from './theme'

export function usePlayback(legacy: Readonly<Ref<boolean>>, catPlayOpen: Readonly<Ref<boolean>>) {
  const canWarm = computed(() => legacy.value && !catPlayOpen.value)
  const did = '1200010180ee9bea'

  const containerRef = ref<HTMLElement>()
  const stageRef = ref<HTMLElement>()
  const status = ref<'idle' | 'loading' | 'switching' | 'playing' | 'error'>('idle')
  const errorMsg = ref('')
  const QUALITY_KEY = 'cat-stream-quality'

  /** 记住上次清晰度；手机上默认高清，减少软解压力 */
  function initialQuality(): 0 | 1 {
    try {
      const saved = localStorage.getItem(QUALITY_KEY)
      if (saved === '0' || saved === '1') return saved === '1' ? 1 : 0
    } catch {
      /* 隐私模式下忽略 */
    }
    const coarse = window.matchMedia?.('(pointer: coarse)').matches ?? false
    const cores = navigator.hardwareConcurrency ?? 8
    const memory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 8
    return coarse || cores <= 4 || memory <= 4 ? 1 : 0
  }

  const stream = ref<0 | 1>(initialQuality())
  const muted = ref(true)
  const volumePercent = ref(60)
  const toast = ref('')
  const isFullscreen = ref(false)
  const pseudoFullscreen = ref(false)
  const rotated = ref(false)
  const rotateHint = ref(false)
  const interacting = ref(false)
  // 逗猫棒动画时长：和硬件侧的互动窗口保持一致
  const teasing = ref(false)
  const TEASE_DURATION_MS = LIGHT_DURATION_MS
  // 逗完歇一会儿，避免对面被反复打扰
  const cooldownLeft = ref(0)
  const COOLDOWN_MS = 30_000

  // 触屏设备不展示悬浮提示，避免提示浮层干扰点击
  const touchMode = ref(false)
  const warmFailed = ref(false)
  const playbackLoading = computed(() => status.value === 'loading' || status.value === 'switching'
    || (legacy.value && status.value === 'idle' && !firstFrameReady.value && !warmFailed.value))
  const playbackButtonLabel = computed(() => playbackLoading.value ? '猫猫准备中…'
    : status.value === 'error' || warmFailed.value ? '重新连接' : '开始逗猫')

  // 首帧可以比伸爪动画更早到，揭开封面前不开放控制栏和声音。
  const waking = ref(false)
  const isLive = computed(() => status.value === 'playing' && !waking.value)
  const fullActive = computed(() => isFullscreen.value || pseudoFullscreen.value)
  const controlsHidden = ref(false)
  watch([fullActive, isLive], ([full, live], _, cleanup) => {
    const stage = stageRef.value
    if (!full || !live || !stage) return

    const listeners = new AbortController()
    const options = { capture: true, signal: listeners.signal }
    let timer = 0
    function showControls() {
      controlsHidden.value = false
      clearTimeout(timer)
      timer = window.setTimeout(() => {
        // 拖动音量或用键盘操作时，保留控制栏，直到松手或移走焦点。
        if (stage?.querySelector('.playback-controls :is(:active, :focus-visible)')) return
        controlsHidden.value = true
      }, 3000)
    }
    // 控制栏会阻止点击冒泡，在捕获阶段统一重置计时。
    for (const event of ['click', 'input', 'focusin', 'focusout']) {
      stage.addEventListener(event, showControls, options)
    }
    // 触屏浏览器在松手之后才决定合成 click 的目标，不能提前露出手指下方的按钮。
    stage.addEventListener('pointermove', event => {
      if (event.pointerType === 'mouse' || !controlsHidden.value) showControls()
    }, options)
    for (const event of ['pointerup', 'pointercancel']) {
      window.addEventListener(event, () => {
        if (!controlsHidden.value) showControls()
      }, options)
    }
    window.addEventListener('keydown', showControls, options)
    showControls()
    cleanup(() => {
      listeners.abort()
      clearTimeout(timer)
      controlsHidden.value = false
    })
  })
  const statusLabel = computed(() => {
    if (status.value === 'playing') return copy.value.liveStatus
    if (status.value === 'error') return '未连接'
    if (status.value === 'idle') return copy.value.idleStatus
    return status.value === 'switching' ? '切换中' : '连接中'
  })
  const startup = ref<'connecting' | 'frame' | null>(null)
  const sdkPending = ref(false)
  const downloads = ref(new Set<number>())
  const showPreparation = ref(false)
  let playerStartedAt = 0

  // 每次下载单独防闪烁。已缓存时直接进入连接，切换清晰度保留原提示。
  watch(() => sdkPending.value || downloads.value.size > 0, (pending, _, onCleanup) => {
    showPreparation.value = false
    if (!pending) return
    const timer = setTimeout(() => { showPreparation.value = true }, 1000)
    onCleanup(() => clearTimeout(timer))
  })
  const preparing = computed(() => startup.value !== null && playbackLoading.value
    && status.value !== 'switching' && showPreparation.value)
  const placeholderTitle = computed(() => {
    if (status.value === 'error' || (status.value === 'idle' && warmFailed.value)) return copy.value.errorTitle
    if (preparing.value) return '正在准备播放器…'
    if (status.value === 'switching') return copy.value.switchingTitle
    if (startup.value === 'frame') return isBear.value ? '马上就能看到小熊啦～' : '马上就能看到猫猫啦～'
    if (status.value === 'idle' && !startup.value) return '猫猫忙着，等你捣乱'
    return copy.value.loadingTitle
  })
  const placeholderText = computed(() => {
    if (status.value === 'error' || (status.value === 'idle' && warmFailed.value)) return errorMsg.value || copy.value.errorText
    if (preparing.value) return slowConnect.value ? '组件下载比平时慢一点，请稍候…' : '首次播放需要下载部分组件，之后会更快哦～'
    if (status.value === 'switching') return copy.value.switchingText
    if (status.value === 'idle' && !startup.value) return '需求改了三遍，小鱼干还没加餐。\n来逗逗它，给这班添点可爱。'
    if (slowConnect.value) return '加载比平时久一点，请稍候…'
    if (startup.value === 'frame') return '已连接，正在等画面出现…'
    return copy.value.loadingText
  })
  const interactDisabled = computed(
    () => interacting.value || teasing.value || cooldownLeft.value > 0,
  )

  const MAX_RECONNECT_ATTEMPTS = 4
  const RECONNECT_MAX_DELAY = 12_000
  const HIDDEN_SUSPEND_MS = 3 * 60_000
  // 首帧超过这个时间还没出来就视为连接异常；软解 wasm 在弱网下可能要十几秒
  const FIRST_FRAME_TIMEOUT = 20_000
  // iPhone 桥接 MSE 一旦解不了会一直黑屏，缩短超时尽快退回 canvas 软解
  const BRIDGED_FIRST_FRAME_TIMEOUT = 8_000
  // 播放中超过这个时间没有新帧就认为画面卡死，主动重连
  const STALL_TIMEOUT_MS = 8_000
  const STALL_CHECK_INTERVAL_MS = 2_000
  // 等太久时换一句文案，避免用户以为页面卡死
  const SLOW_CONNECT_MS = 6_000
  const BRIDGED_SLOW_CONNECT_MS = 4_000
  // 后台预热如果一直没出图，就悄悄放弃，等用户点击时再正常连接
  const WARM_FIRST_FRAME_TIMEOUT = 25_000
  // 后台画面超过这个时间没有新帧，接管时重新拉一次
  const WARM_FRAME_STALE_MS = 20_000

  const slowConnect = ref(false)
  watch(() => startup.value !== null, (active, _, onCleanup) => {
    slowConnect.value = false
    if (!active) return
    const timer = setTimeout(() => { slowConnect.value = true },
      isManagedMseBridged() ? BRIDGED_SLOW_CONNECT_MS : SLOW_CONNECT_MS)
    onCleanup(() => clearTimeout(timer))
  })
  let warmupTimer: ReturnType<typeof setTimeout> | null = null

  let player: HMPlayerInstance | null = null
  // iPhone Safari 只能画中画真实 <video>；是否成功取决于 ManagedMediaSource 桥接
  const isIosDevice = /iPhone|iPod/i.test(navigator.userAgent)
    || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
  let resizeObserver: ResizeObserver | null = null
  let videoGuard: MutationObserver | null = null
  let watchdogTimer: ReturnType<typeof setTimeout> | null = null
  let stallTimer: ReturnType<typeof setInterval> | null = null
  let toastTimer: ReturnType<typeof setTimeout> | null = null
  let teaseEndTimer: ReturnType<typeof setTimeout> | null = null
  let cooldownTimer: ReturnType<typeof setInterval> | null = null
  let rotateHintTimer: ReturnType<typeof setTimeout> | null = null
  let reconnectTimer: ReturnType<typeof setTimeout> | null = null
  let hiddenSuspendTimer: ReturnType<typeof setTimeout> | null = null
  const redrawTimers: Array<ReturnType<typeof setTimeout>> = []
  // 用户是否还想继续看直播：手动关闭后不再自动重连
  let wantLive = false
  // 取消后即使马上再次点击，旧的取流请求和 SDK 回调也不能接管新会话。
  let generation = 0
  let streamRequest: AbortController | undefined
  let teardown: Promise<void> | undefined
  let reconnectAttempt = 0
  let reconnecting = false
  // 后台挂久了主动停流，回来时再恢复
  let suspendedByHidden = false

  // 经典版后台预热，静音出图藏在占位层后面
  let warmStart: Promise<void> | null = null
  let warmWatchdog: ReturnType<typeof setTimeout> | null = null
  const firstFrameReady = ref(false)
  let lastFrameAt = 0
  // 预热必须是静音的，点开始逗猫后再恢复用户之前的音量偏好
  let warmMutedBefore = true

  function showToast(message: string, duration = 2000) {
    toast.value = message
    if (toastTimer) clearTimeout(toastTimer)
    toastTimer = setTimeout(() => (toast.value = ''), duration)
  }

  // iPhone 桥接 MSE 降级到 canvas 时，每个页面会话只轻轻提示一次，避免反复打扰
  let bridgeFallbackNotified = false
  function fallbackToCanvas(notice = '画面已切换到兼容模式，继续看猫猫～') {
    if (!isManagedMseBridged()) return false
    failManagedMseBridge()
    if (wantLive && !bridgeFallbackNotified) {
      bridgeFallbackNotified = true
      showToast(notice, 2400)
    }
    return true
  }

  // ==================== 播放器 ====================
  function applyVideoFix(video: HTMLVideoElement) {
    video.controls = false
    if (video.hasAttribute('controls')) video.removeAttribute('controls')
    const silent = muted.value || waking.value
    video.muted = silent
    video.defaultMuted = silent
    video.setAttribute('playsinline', '')
    video.setAttribute('webkit-playsinline', '')
    video.setAttribute('autoplay', '')
    if (silent) video.setAttribute('muted', '')
    else video.removeAttribute('muted')
    video.style.setProperty('width', '100%', 'important')
    video.style.setProperty('height', '100%', 'important')
    // 允许这个直播画面被浏览器放进悬浮窗；
    // ManagedMediaSource 还要求关掉远程播放（AirPlay）才肯挂到 <video> 上
    video.disablePictureInPicture = false
    video.disableRemotePlayback = true
    bindPipEvents(video as PipVideo)
    bindVideoErrorGuard(video)
    const played = video.play()
    if (played) played.catch(() => undefined)
  }

  /** iPhone 桥接 MSE 的 <video> 报解码错误时立刻退回 canvas，不再等 SDK 黑屏重启 */
  function bindVideoErrorGuard(video: HTMLVideoElement) {
    if (video.dataset.errorGuard === '1') return
    video.dataset.errorGuard = '1'
    video.addEventListener('error', () => {
      if (!player || !wantLive || !isManagedMseBridged()) return
      if (status.value === 'switching' || reconnectTimer) return
      fallbackToCanvas()
      handleStreamInterruption('画面解码异常，已切换到兼容模式重连…')
    })
  }

  function setupVideoGuard(el: HTMLElement) {
    const existing = el.querySelector('video')
    if (existing) applyVideoFix(existing as HTMLVideoElement)

    videoGuard?.disconnect()
    videoGuard = new MutationObserver((mutations) => {
      for (const m of mutations) {
        if (m.type === 'attributes' && m.attributeName === 'controls') {
          applyVideoFix(m.target as HTMLVideoElement)
          continue
        }
        m.addedNodes.forEach((node) => {
          const target = node as HTMLElement
          if (target.nodeType !== 1) return
          if (target.tagName === 'VIDEO') {
            applyVideoFix(target as HTMLVideoElement)
          } else if (target.querySelector) {
            const video = target.querySelector('video')
            if (video) applyVideoFix(video as HTMLVideoElement)
          }
        })
      }
    })
    videoGuard.observe(el, { childList: true, subtree: true, attributes: true, attributeFilter: ['controls'] })
  }

  function resizePlayer() {
    if (!player || !containerRef.value) return
    const { clientWidth, clientHeight } = containerRef.value
    try {
      player.resizeView(0, 0, Math.max(1, clientWidth), Math.max(1, clientHeight))
    } catch {
      /* 播放器 worker 尚未初始化完成时忽略这次尺寸同步 */
    }
  }

  /** 首帧出来后再监听尺寸变化，避免向还没初始化的 worker 发送 resize */
  function attachResizeObserver(el: HTMLElement) {
    if (resizeObserver) return
    resizeObserver = new ResizeObserver(() => resizePlayer())
    resizeObserver.observe(el)
  }

  async function waitForStableSize(el: HTMLElement) {
    for (let i = 0; i < 24; i++) {
      if (el.clientWidth >= 240 && el.clientHeight >= 120) return
      await new Promise<void>((resolve) => requestAnimationFrame(() => resolve()))
    }
  }

  function clearRedrawTimers() {
    redrawTimers.forEach((timer) => clearTimeout(timer))
    redrawTimers.length = 0
  }

  function forceRedraw() {
    if (!player || !containerRef.value) return
    clearRedrawTimers()
    const run = () => {
      if (!player || !containerRef.value) return
      try {
        resizePlayer()
        const video = containerRef.value.querySelector('video') as HTMLVideoElement | null
        if (video && video.paused) {
          video.controls = false
          video.play().catch(() => undefined)
        }
      } catch {
        /* ignore */
      }
    }
    ;[0, 120, 320].forEach((delay) => redrawTimers.push(setTimeout(run, delay)))
  }

  function applyAudioState() {
    if (!player) return
    try {
      if (muted.value || waking.value) player.mute()
      else {
        player.unMute()
        player.setVolume(volumePercent.value)
      }
    } catch {
      /* ignore */
    }
  }

  async function startPlayer(info: StreamInfo, streamId: number, ticket: number, silent = false) {
    await nextTick()
    const el = containerRef.value
    if (!el) throw new Error('播放器容器未就绪')
    await waitForStableSize(el)

    await loadPlayerSdk()
    if (ticket !== generation) return
    if (silent && !wantLive && (!canWarm.value || document.hidden)) return
    // iPhone：把 iOS 17.1+ 的 ManagedMediaSource 桥接成 MediaSource，
    // 让 SDK 输出真实 <video>，系统画中画和后台播放才有落脚点
    bridgeManagedMse()

    playerStartedAt = Date.now()
    const instance = new window.HMWebPlayer({
      container: el,
      x: 0,
      y: 0,
      width: el.clientWidth || 960,
      height: el.clientHeight || 540,
      renderMode: 'mse',
      decoderMode: 'soft-simd',
      audioEngine: 'worklet',
      // 桥接到 ManagedMediaSource 时只能主线程 MSE；普通浏览器保持 worker MSE
      useWorkerForMSE: !isManagedMseBridged(),
      useOffScreenCanvasRender: false,
      retryCnt: 0,
    })
    player = instance
    firstFrameReady.value = false
    lastFrameAt = 0

    setupVideoGuard(el)

    // 后台预热和正式播放共用同一套回调：靠 wantLive 决定是出图还是继续藏着
    let gotFrame = false
    const markFrame = () => {
      if (gotFrame) return
      gotFrame = true
      finishStartup()
      firstFrameReady.value = true
      warmFailed.value = false
      lastFrameAt = Date.now()
      reconnectAttempt = 0
      stopWatchdog()
      stopWarmWatchdog()
      // SDK 可能内部降级成了 canvas：说明桥接的 MSE 解不了，别再尝试
      if (isManagedMseBridged() && !el.querySelector('video')) fallbackToCanvas()
      attachResizeObserver(el)
      forceRedraw()
      if (wantLive) {
        status.value = 'playing'
        applyAudioState()
      } else {
        // 预热期间保持静音，等用户点了开始逗猫再恢复声音
        try {
          instance.mute()
        } catch {
          /* ignore */
        }
      }
    }

    instance.on('state', ({ state }) => {
      if (player !== instance) return
      // 通道状态不能代表解码出图；由实际帧率确认就绪。
      if (state === 5) {
        if (wantLive) handleStreamInterruption('播放通道已中断，正在重连…')
        else discardWarmPlayer()
      }
    })

    // SDK 内部把渲染模式降级成 canvas 时立刻记住桥接失败，下次直接走软解
    instance.on('updateOptions', (options: { renderMode?: string } | undefined) => {
      if (player !== instance) return
      // SDK 在收到媒体参数并完成解码器初始化后才发出 updateOptions。
      if (!gotFrame) startup.value = 'frame'
      if (isManagedMseBridged() && options?.renderMode && options.renderMode !== 'mse') {
        fallbackToCanvas()
      }
    })

    instance.on('stats', (stats) => {
      if (player !== instance) return
      if (stats.vFramerate > 0 || stats.yuvFramerate > 0) {
        lastFrameAt = Date.now()
        // 首帧之后桥接 MSE 才降级成 canvas 的情况也要记住，避免下次仍然先黑一下
        if (isManagedMseBridged() && !el.querySelector('video')) fallbackToCanvas()
        if (!gotFrame) markFrame()
      }
    })

    instance.on('error', () => {
      if (player !== instance) return
      if (wantLive) handleStreamInterruption('拉流异常，正在重连…')
      else discardWarmPlayer()
    })

    resizeObserver?.disconnect()
    resizeObserver = null

    instance.startHMLiveStream(
      '',
      did,
      info.ws_url,
      info.resource_id,
      Number(info.enc_type) || 49,
      info.enc_key,
      info.enc_load,
      0,
      streamId,
      0,
      0,
    )

    if (silent) {
      try {
        instance.mute()
      } catch {
        /* ignore */
      }
    } else {
      applyAudioState()
    }
  }

  function destroyPlayer() {
    if (!teardown) teardown = releasePlayer().finally(() => { teardown = undefined })
    return teardown
  }

  async function releasePlayer() {
    streamRequest?.abort()
    const instance = player
    player = null
    finishStartup()
    stopWatchdog()
    stopWarmWatchdog()
    firstFrameReady.value = false
    lastFrameAt = 0
    clearRedrawTimers()
    resizeObserver?.disconnect()
    resizeObserver = null
    videoGuard?.disconnect()
    videoGuard = null

    // 移除 video 前先退出悬浮窗，避免留下一个黑掉的浮窗
    const pipVideo = pipVideoElement()
    if (pipVideo) {
      if (pipVideo.webkitPresentationMode === 'picture-in-picture') {
        pipVideo.webkitSetPresentationMode?.('inline')
      }
      if (document.pictureInPictureElement) {
        try {
          await document.exitPictureInPicture()
        } catch {
          /* ignore */
        }
      }
    }
    floating.value = false

    if (instance) {
      try {
        await instance.destroy()
      } catch {
        /* ignore */
      }
    }
    if (containerRef.value) containerRef.value.innerHTML = ''
  }

  /** 后台预热如果迟迟出不了图，就悄悄收掉，别一直占着摄像头 */
  function startWarmWatchdog() {
    stopWarmWatchdog()
    warmWatchdog = setTimeout(() => {
      warmWatchdog = null
      if (wantLive || !player || firstFrameReady.value) return
      discardWarmPlayer()
    }, WARM_FIRST_FRAME_TIMEOUT)
  }

  function stopWarmWatchdog() {
    if (warmWatchdog) {
      clearTimeout(warmWatchdog)
      warmWatchdog = null
    }
  }

  function discardWarmPlayer() {
    warmFailed.value = !document.hidden
    stopWarmWatchdog()
    const gotFrame = firstFrameReady.value
    firstFrameReady.value = false
    lastFrameAt = 0
    // 桥接后的 MSE 一直出不了图，说明这台设备解不了这路流，退回 canvas
    if (!gotFrame && isManagedMseBridged()) fallbackToCanvas()
    if (!player || wantLive) return
    // 预热断掉多半是地址或链路过期，下次重新取一次
    clearStreamCache()
    muted.value = warmMutedBefore
    void destroyPlayer()
  }

  function startWatchdog() {
    stopWatchdog()
    const bridged = isManagedMseBridged()
    watchdogTimer = setTimeout(() => {
      watchdogTimer = null
      if (status.value !== 'loading' && status.value !== 'switching') return
      // 桥接 MSE 超时说明这路流解不了，先退回 canvas 软解再重连
      const usedFallback = fallbackToCanvas()
      // 超清迟迟不出图：先自动降到高清重连，别让用户一直盯着黑屏等
      if (stream.value === 0) {
        stream.value = 1
        try {
          localStorage.setItem(QUALITY_KEY, '1')
        } catch {
          /* 隐私模式下忽略 */
        }
        reconnectAttempt = 0
        clearStreamCache()
        showToast(usedFallback ? '画面加载超时，已切到高清兼容模式重连…' : '网络有点慢，先切到高清模式重连…')
        void reconnectStream()
        return
      }
      handleStreamInterruption(bridged ? '画面加载超时，已切换到兼容模式重连…' : '连接超时，正在重试…')
    }, bridged ? BRIDGED_FIRST_FRAME_TIMEOUT : FIRST_FRAME_TIMEOUT)
  }

  watch(status, syncStallWatchdog)
  function syncStallWatchdog() {
    if (status.value !== 'playing' || document.hidden) return stopStallWatchdog()
    if (stallTimer) return
    stallTimer = setInterval(() => {
      if (!wantLive || !player || status.value !== 'playing' || document.hidden) return
      if (!lastFrameAt || Date.now() - lastFrameAt <= STALL_TIMEOUT_MS) return
      const usedFallback = fallbackToCanvas()
      handleStreamInterruption(usedFallback ? '画面卡住了，已切换到兼容模式重连…' : '画面卡住了，正在重连…')
    }, STALL_CHECK_INTERVAL_MS)
  }

  function stopStallWatchdog() {
    if (stallTimer) {
      clearInterval(stallTimer)
      stallTimer = null
    }
  }

  function stopWatchdog() {
    if (watchdogTimer) {
      clearTimeout(watchdogTimer)
      watchdogTimer = null
    }
  }

  function clearReconnectTimer() {
    if (reconnectTimer) {
      clearTimeout(reconnectTimer)
      reconnectTimer = null
    }
  }

  function clearHiddenSuspendTimer() {
    if (hiddenSuspendTimer) {
      clearTimeout(hiddenSuspendTimer)
      hiddenSuspendTimer = null
    }
  }

  /** 直播中途断开：保持“还想看”的意图，按指数退避自动重连 */
  function handleStreamInterruption(message: string) {
    if (!wantLive || reconnecting || reconnectTimer) return
    // 还没出图就失败：iPhone 的 ManagedMediaSource 解不了这路流，退回 canvas
    if (!firstFrameReady.value && isManagedMseBridged()) fallbackToCanvas()
    stopWatchdog()
    // 地址可能已经过期，重连时重新取一次
    clearStreamCache()
    miniFloating.value = false
    status.value = 'loading'
    errorMsg.value = ''
    showToast(message)
    void destroyPlayer()
    scheduleReconnect()
  }

  function scheduleReconnect() {
    if (!wantLive || reconnectTimer) return
    if (reconnectAttempt >= MAX_RECONNECT_ATTEMPTS) {
      status.value = 'error'
      errorMsg.value = '画面没有连上，稍后再试试吧'
      showToast(errorMsg.value)
      return
    }
    const delay = Math.min(RECONNECT_MAX_DELAY, 1500 * 2 ** reconnectAttempt)
    reconnectAttempt += 1
    reconnectTimer = setTimeout(() => {
      reconnectTimer = null
      void reconnectStream()
    }, delay)
  }

  async function reconnectStream() {
    if (!wantLive || reconnecting) return
    const ticket = ++generation
    reconnecting = true
    clearReconnectTimer()

    try {
      await destroyPlayer()
      if (ticket !== generation) return
      status.value = 'loading'
      errorMsg.value = ''

      await loadStream(ticket)
    } catch {
      if (ticket !== generation) return
      clearStreamCache()
      scheduleReconnect()
    } finally {
      if (ticket === generation) reconnecting = false
    }
  }

  function finishStartup() {
    startup.value = null
    // SDK 由多个播放请求共用，释放旧实例时不打断它的进度。
    downloads.value.clear()
  }

  function onPlayerDownload({ data, source }: MessageEvent) {
    if (source !== navigator.serviceWorker.controller || data?.type !== 'PLAYER_DOWNLOAD') return
    // 脚本可能在动画期间已经开始下载。加载失败由 script.onerror 处理。
    if (data.name.endsWith('/hmwebplayer.js')) {
      sdkPending.value = data.state === 'start' && typeof window.HMWebPlayer !== 'function'
      return
    }
    // 只追踪当前播放器出图前启动的 Worker 和解码器请求。
    if (!player || !startup.value || data.started < playerStartedAt) return
    if (data.state === 'start') {
      downloads.value.add(data.id)
      return
    }
    if (!downloads.value.delete(data.id) || data.state !== 'failed') return
    errorMsg.value = PLAYER_LOAD_ERROR
    if (wantLive) {
      status.value = 'error'
      wantLive = !navigator.onLine
    } else {
      warmFailed.value = true
      muted.value = warmMutedBefore
    }
    clearStreamCache()
    void destroyPlayer()
  }

  async function prepareStream(ticket: number) {
    startup.value = 'connecting'
    const request = new AbortController()
    streamRequest = request
    // 首次访问时 SW 可能尚未接管，直接跟踪脚本加载。接管后仅在缓存未命中时提示。
    if (!navigator.serviceWorker?.controller) sdkPending.value = typeof window.HMWebPlayer !== 'function'
    try {
      const sdk = loadPlayerSdk().finally(() => { sdkPending.value = false })
      const [info] = await Promise.all([queryStream(request.signal), sdk])
      return info
    } catch (error) {
      request.abort()
      if (ticket === generation) finishStartup()
      throw error
    } finally {
      if (streamRequest === request) streamRequest = undefined
    }
  }

  async function loadStream(ticket: number) {
    const info = await prepareStream(ticket)
    if (ticket !== generation || !wantLive) return
    await startPlayer(info, stream.value, ticket)
    if (ticket === generation && player && !firstFrameReady.value) startWatchdog()
  }

  async function connect() {
    if (status.value === 'loading' || status.value === 'switching') return
    const ticket = generation
    status.value = 'loading'
    errorMsg.value = ''
    clearReconnectTimer()
    clearHiddenSuspendTimer()
    wantLive = true
    reconnectAttempt = 0
    suspendedByHidden = false

    // 后台预热可能还在启动或收尾，等它稳定后再决定是接管还是重连
    if (warmStart) await warmStart
    if (teardown) await teardown
    if (ticket !== generation || !wantLive) return

    if (player) {
      stopWarmWatchdog()
      // 后台画面还活着：直接把占位层收起来，等同于秒开
      if (firstFrameReady.value && Date.now() - lastFrameAt < WARM_FRAME_STALE_MS) {
        muted.value = warmMutedBefore
        lastFrameAt = Date.now()
        status.value = 'playing'
        applyAudioState()
        forceRedraw()
        return
      }
      // 还在连：等同一个实例出图，不再重复拉一路流
      if (!firstFrameReady.value) {
        muted.value = warmMutedBefore
        status.value = 'loading'
        errorMsg.value = ''
        startWatchdog()
        return
      }
      // 后台画面已经僵住（很久没有新帧），换一个取流地址重新拉
      clearStreamCache()
    }

    await destroyPlayer()
    if (ticket !== generation) return
    status.value = 'loading'
    errorMsg.value = ''

    try {
      // 播放器加载和取流并行，首次点击播放时少等一个网络往返
      await loadStream(ticket)
    } catch (error) {
      if (ticket !== generation) return
      stopWatchdog()
      clearStreamCache()
      status.value = 'error'
      errorMsg.value = (error as Error).message || '连接失败'
      // 断网时保留观看意图，等网络恢复后自动重连
      if (navigator.onLine) {
        wantLive = false
      } else {
        errorMsg.value = '网络好像断开了，恢复后会自动重连'
      }
    }
  }

  /**
   * 进页面后在后台把整条播放链路跑起来：取流、连设备、解码，静音出图，
   * 但一直藏在占位层后面。点“开始逗猫”时只是把画面亮出来。
   */
  function warmConnect() {
    if (!canWarm.value || warmStart || player || status.value !== 'idle' || document.hidden) return
    if (!navigator.onLine) { warmFailed.value = true; return }
    warmFailed.value = false
    errorMsg.value = ''

    const ticket = generation
    warmStart = (async () => {
      try {
        // 上一次预热可能还在销毁，等它清空容器再重新建
        if (teardown) await teardown
        if (ticket !== generation || !canWarm.value || document.hidden) return
        const info = await prepareStream(ticket)
        if (ticket !== generation || !canWarm.value || player || status.value !== 'idle' || document.hidden) return
        warmMutedBefore = muted.value
        muted.value = true
        await startPlayer(info, stream.value, ticket, true)
        if (ticket === generation && !wantLive) {
          if (player) startWarmWatchdog()
          else muted.value = warmMutedBefore
        }
      } catch (error) {
        if (ticket !== generation) return
        if ((error as Error).message === PLAYER_LOAD_ERROR) errorMsg.value = PLAYER_LOAD_ERROR
        warmFailed.value = true
        // 失败后提供重试入口，避免按钮无限 loading。
        clearStreamCache()
        if (player) await destroyPlayer()
        muted.value = warmMutedBefore
      } finally {
        if (ticket === generation) {
          if (!player) finishStartup()
          warmStart = null
        }
      }
    })()
  }

  /**
   * 首屏稳定后在后台开始播放：静音拉流、解码出图都藏在占位层后面。
   * 用户点“开始逗猫”时只是把画面亮出来，不再等下载和连接。
   */
  function scheduleWarmup() {
    if (!canWarm.value || warmupTimer) return
    warmupTimer = setTimeout(() => {
      warmupTimer = null
      if (typeof window.requestIdleCallback === 'function') {
        window.requestIdleCallback(() => warmConnect(), { timeout: 3000 })
      } else {
        warmConnect()
      }
    }, 1500)
  }

  function startWake() {
    if (waking.value || status.value !== 'idle' || legacy.value) return
    waking.value = true
    void connect()
  }

  function revealPlayback() {
    if (!waking.value) return
    waking.value = false
    if (!player) return
    const video = containerRef.value?.querySelector('video')
    if (video && !muted.value) applyVideoFix(video)
    applyAudioState()
    if (firstFrameReady.value) forceRedraw()
  }

  async function onPlaybackButtonClick() {
    if (playbackLoading.value) return
    if (legacy.value && status.value === 'idle' && warmFailed.value) {
      warmConnect()
      return
    }
    if (status.value !== 'idle' && status.value !== 'error') return
    await connect()
  }

  // 播放中关闭：销毁播放器回到未播放状态
  async function closePlayback() {
    generation++
    reconnecting = false
    wantLive = false
    reconnectAttempt = 0
    suspendedByHidden = false
    miniFloating.value = false
    clearReconnectTimer()
    clearHiddenSuspendTimer()
    // 下次再打开时重新取一次地址，顺便重新预热
    clearStreamCache()
    warmStart = null
    const released = destroyPlayer()
    waking.value = false
    status.value = 'idle'
    const ticket = generation
    await released
    if (ticket !== generation || wantLive) return
    stopWatchdog()
    errorMsg.value = ''
    warmFailed.value = false
    if (document.fullscreenElement) await document.exitFullscreen().catch(() => undefined)
    if (pseudoFullscreen.value) exitPseudoFullscreen()
    scheduleWarmup()
  }

  async function switchStream(target: 0 | 1) {
    if (target === stream.value || status.value !== 'playing') return
    const ticket = ++generation
    stream.value = target
    wantLive = true
    reconnectAttempt = 0
    clearReconnectTimer()

    miniFloating.value = false
    status.value = 'switching'
    await destroyPlayer()
    if (ticket !== generation) return
    errorMsg.value = ''

    try {
      // 取流地址可能已过期，切换清晰度时重新取一次
      await loadStream(ticket)
    } catch (error) {
      if (ticket !== generation) return
      clearStreamCache()
      status.value = 'error'
      errorMsg.value = (error as Error).message || '切换码流失败'
    }
  }

  function onQualityChange(key: number) {
    const target = key === 1 ? 1 : 0
    try {
      localStorage.setItem(QUALITY_KEY, String(target))
    } catch {
      /* 隐私模式下忽略 */
    }
    void switchStream(target)
  }

  // ==================== 设备信息 / 互动 ====================
  function clearTeaseTimers() {
    if (teaseEndTimer) clearTimeout(teaseEndTimer)
    if (cooldownTimer) clearInterval(cooldownTimer)
    teaseEndTimer = null
    cooldownTimer = null
  }

  /** 逗猫棒在画面上挥 6 秒，和硬件侧的反应时间对齐 */
  function startTeaseWindow() {
    if (teaseEndTimer) clearTimeout(teaseEndTimer)
    teasing.value = true
    teaseEndTimer = setTimeout(() => {
      teaseEndTimer = null
      teasing.value = false
      showToast(copy.value.teaseEndToast)
    }, TEASE_DURATION_MS)
  }

  /** 从点亮那一刻开始计冷却，灯灭之后还剩 24 秒的休息 */
  function startCooldown() {
    if (cooldownTimer) clearInterval(cooldownTimer)
    const startedAt = Date.now()
    cooldownLeft.value = Math.ceil(COOLDOWN_MS / 1000)
    cooldownTimer = setInterval(() => {
      const remain = startedAt + COOLDOWN_MS - Date.now()
      cooldownLeft.value = Math.max(0, Math.ceil(remain / 1000))
      if (remain <= 0 && cooldownTimer) {
        clearInterval(cooldownTimer)
        cooldownTimer = null
      }
    }, 250)
  }

  async function triggerInteract() {
    if (!isLive.value || interactDisabled.value) return
    interacting.value = true
    try {
      await interact()
      startTeaseWindow()
      startCooldown()
    } catch (error) {
      showToast((error as Error).message || `${copy.value.interactLabel}指令下发失败`)
    } finally {
      interacting.value = false
    }
  }

  // ==================== 交互 ====================
  function toggleMute() {
    if (!player) return
    if (muted.value) {
      if (volumePercent.value === 0) volumePercent.value = 50
      muted.value = false
      try {
        player.unMute()
        player.setVolume(volumePercent.value)
      } catch {
        /* ignore */
      }
    } else {
      muted.value = true
      try {
        player.mute()
      } catch {
        /* ignore */
      }
    }
  }

  function onVolumeChange(value: number | number[]) {
    const next = Array.isArray(value) ? value[0] : value
    volumePercent.value = next
    if (!player) return
    try {
      if (next === 0) {
        muted.value = true
        player.mute()
      } else {
        muted.value = false
        player.unMute()
        player.setVolume(next)
      }
    } catch {
      /* ignore */
    }
  }

  async function takeScreenshot() {
    if (!player) return
    try {
      const result = player.screenshot()
      const failed = result instanceof Promise ? (await result) === null : result === null
      if (failed) throw new Error('截图失败')
      showToast('截图已保存，去浏览器下载里找找看～', 2600)
    } catch {
      showToast('截图没存上，再试一次吧')
    }
  }

  // ==================== 悬浮窗（画中画 / 页面小窗） ====================
  // MSE 播放时画面输出在真实的 <video> 里，可以交给浏览器原生画中画；
  // iPhone Safari 不支持 MSE，会降级为 canvas 软解，只能用页面内小窗悬浮。
  type PipVideo = HTMLVideoElement & {
    webkitPresentationMode?: string
    webkitSupportsPresentationMode?: (mode: string) => boolean
    webkitSetPresentationMode?: (mode: 'inline' | 'picture-in-picture') => void
    webkitEnterFullscreen?: () => void
  }

  const floating = ref(false)
  // canvas 渲染时的页面内小窗
  const miniFloating = ref(false)

  function pipVideoElement(): PipVideo | null {
    return (containerRef.value?.querySelector('video') as PipVideo | null) ?? null
  }

  function bindPipEvents(video: PipVideo) {
    if (video.dataset.pipBound === '1') return
    video.dataset.pipBound = '1'
    video.addEventListener('enterpictureinpicture', () => { floating.value = true })
    video.addEventListener('leavepictureinpicture', () => {
      floating.value = false
      // 悬浮窗关掉时如果页面还在后台，恢复“后台久了主动停流”的省流逻辑
      if (document.hidden) scheduleHiddenSuspend()
    })
    // Safari / iPadOS 走 webkit 的演示模式事件
    video.addEventListener('webkitpresentationmodechanged', () => {
      floating.value = video.webkitPresentationMode === 'picture-in-picture'
    })
  }

  async function leaveFloating(video: PipVideo | null) {
    try {
      if (document.pictureInPictureElement && typeof document.exitPictureInPicture === 'function') {
        await document.exitPictureInPicture()
      } else if (video?.webkitPresentationMode === 'picture-in-picture') {
        video.webkitSetPresentationMode?.('inline')
      }
    } catch {
      /* 已经退出时忽略 */
    } finally {
      floating.value = false
    }
  }

  function enterMini() {
    miniFloating.value = true
    // 小窗尺寸变化后让播放器重新适配一次
    setTimeout(() => {
      resizePlayer()
      forceRedraw()
    }, 160)
  }

  function exitMini() {
    if (!miniFloating.value) return
    miniFloating.value = false
    setTimeout(() => {
      resizePlayer()
      forceRedraw()
    }, 160)
  }

  async function toggleFloating() {
    // 退出页面小窗
    if (miniFloating.value) {
      exitMini()
      return
    }
    // 退出系统画中画
    if (floating.value) {
      await leaveFloating(pipVideoElement())
      return
    }

    // iOS 主屏幕应用（独立窗口）不允许网页唤起系统画中画，只能页面内小窗
    if (isIosDevice && isStandalonePwa()) {
      if (pseudoFullscreen.value) exitPseudoFullscreen()
      enterMini()
      showToast('主屏幕应用不支持系统画中画，用 Safari 打开本页即可悬浮')
      return
    }

    // 悬浮是独立窗口，先把页面里的全屏退掉，回来时层级更自然
    if (document.fullscreenElement) await document.exitFullscreen().catch(() => undefined)
    if (pseudoFullscreen.value) exitPseudoFullscreen()

    const video = pipVideoElement()
    // 软解到 canvas 时没有 <video> 可用，退回页面小窗
    if (!video) {
      enterMini()
      if (isIosDevice) showToast('当前系统不支持网页画中画，已换成页面小窗')
      return
    }

    try {
      // 部分浏览器默认禁止画中画，这里明确放开
      video.disablePictureInPicture = false
      if (typeof video.requestPictureInPicture === 'function') {
        await video.requestPictureInPicture()
        return
      }
      if (
        typeof video.webkitSetPresentationMode === 'function'
        && video.webkitSupportsPresentationMode?.('picture-in-picture')
      ) {
        video.webkitSetPresentationMode('picture-in-picture')
        return
      }
    } catch {
      /* 标准 API 失败时继续走兼容路径 */
    }

    // 网页唤不起画中画的浏览器：先打开原生播放器，
    // 用户点左上角的画中画按钮，就能得到同样的悬浮效果。
    if (typeof video.webkitEnterFullscreen === 'function') {
      try {
        video.webkitEnterFullscreen()
        showToast('点播放器左上角的画中画按钮，就能边看猫猫边做别的事')
        return
      } catch {
        /* 原生播放器也打不开时走页面小窗 */
      }
    }

    // 最后兜底成页面内小窗
    enterMini()
  }

  function isTouchDevice() {
    return window.matchMedia('(pointer: coarse)').matches || 'ontouchstart' in window
  }

  /** 从 iPhone 主屏幕启动的独立窗口（不支持系统画中画） */
  function isStandalonePwa() {
    const iosStandalone = (navigator as Navigator & { standalone?: boolean }).standalone === true
    return iosStandalone || window.matchMedia?.('(display-mode: standalone)').matches === true
  }

  function lockScroll(locked: boolean) {
    document.documentElement.style.overflow = locked ? 'hidden' : ''
    document.body.style.overflow = locked ? 'hidden' : ''
  }

  function showRotateHint() {
    rotateHint.value = true
    if (rotateHintTimer) clearTimeout(rotateHintTimer)
    rotateHintTimer = setTimeout(() => (rotateHint.value = false), 2600)
  }

  function enterPseudoFullscreen() {
    pseudoFullscreen.value = true
    // 竖屏手机进入全屏时旋转成横屏
    rotated.value = isTouchDevice() && window.innerHeight > window.innerWidth
    if (rotated.value) showRotateHint()
    lockScroll(true)
    setTimeout(() => {
      resizePlayer()
      forceRedraw()
    }, 160)
  }

  function exitPseudoFullscreen() {
    pseudoFullscreen.value = false
    rotated.value = false
    rotateHint.value = false
    lockScroll(false)
    setTimeout(() => {
      resizePlayer()
      forceRedraw()
    }, 160)
  }

  async function toggleFullscreen() {
    const stage = stageRef.value
    if (!stage) return
    // 从页面小窗直接进全屏时，先收起小窗
    exitMini()

    if (pseudoFullscreen.value) {
      exitPseudoFullscreen()
      return
    }
    if (document.fullscreenElement) {
      await document.exitFullscreen().catch(() => undefined)
      return
    }

    // 触屏设备统一走伪全屏：可稳定旋转为横屏，也不受 iOS 全屏 API 限制
    if (isTouchDevice()) {
      enterPseudoFullscreen()
      return
    }

    try {
      await stage.requestFullscreen()
      const orientation = screen.orientation as
        | (ScreenOrientation & { lock?: (o: 'landscape') => Promise<void> })
        | undefined
      await orientation?.lock?.('landscape').catch(() => undefined)
    } catch {
      enterPseudoFullscreen()
    }
  }

  function isToolbarEvent(event: Event) {
    const target = event.target as Element | null
    return Boolean(target?.closest?.('.toolbar, button, a, input, .ui-tooltip'))
  }

  function onStageTap(event: MouseEvent) {
    if (!isLive.value || !isTouchDevice() || isToolbarEvent(event)) return
    // 小窗里点一下画面，先回到正常位置
    if (miniFloating.value) {
      exitMini()
      return
    }
    // 全屏轻触只唤回控制栏，旧版非全屏仍可单击进入全屏。
    if (legacy.value && !fullActive.value) void toggleFullscreen()
  }

  function onStageDoubleClick(event: MouseEvent) {
    if (!isLive.value || isTouchDevice() || isToolbarEvent(event)) return
    if (miniFloating.value) {
      exitMini()
      return
    }
    // 桌面端：双击画面切换全屏
    void toggleFullscreen()
  }

  function onKeydown(event: KeyboardEvent) {
    if (event.key !== 'Escape') return
    if (pseudoFullscreen.value) exitPseudoFullscreen()
  }

  function onViewportResize() {
    if (!pseudoFullscreen.value) return
    const shouldRotate = isTouchDevice() && window.innerHeight > window.innerWidth
    if (shouldRotate !== rotated.value) {
      rotated.value = shouldRotate
      if (!shouldRotate) rotateHint.value = false
    }
    setTimeout(() => {
      resizePlayer()
      forceRedraw()
    }, 120)
  }

  function onFullscreenChange() {
    isFullscreen.value = Boolean(document.fullscreenElement)
    setTimeout(resizePlayer, 120)
  }

  function scheduleHiddenSuspend() {
    clearHiddenSuspendTimer()
    // 悬浮窗还在播时页面本来就是“后台”，不能停流
    if (!wantLive || status.value !== 'playing' || floating.value) return
    hiddenSuspendTimer = setTimeout(() => {
      hiddenSuspendTimer = null
      if (!document.hidden || !wantLive || status.value !== 'playing' || floating.value) return
      // 页面挂后台超过 3 分钟：主动停流，省设备和流量，回前台再拉
      suspendedByHidden = true
      status.value = 'idle'
      clearReconnectTimer()
      stopWatchdog()
      void destroyPlayer()
    }, HIDDEN_SUSPEND_MS)
  }

  function onVisibilityChange() {
    syncStallWatchdog()
    if (document.hidden) {
      scheduleHiddenSuspend()
      // 后台不再白占一路摄像头码流，回到前台会重新预热
      if (player && !wantLive) discardWarmPlayer()
      return
    }

    clearHiddenSuspendTimer()
    if (suspendedByHidden) {
      suspendedByHidden = false
      reconnectAttempt = 0
      showToast('猫猫重新连接中…')
      void reconnectStream()
      return
    }
    if (wantLive && status.value === 'error') {
      reconnectAttempt = 0
      void reconnectStream()
      return
    }
    if (player && status.value === 'playing') {
      // 后台期间不判定卡帧，回到前台先给画面恢复的时间
      lastFrameAt = Date.now()
      // 悬浮窗里画面还在播，不用再触发重绘
      if (!floating.value) forceRedraw()
      applyAudioState()
      return
    }
    if (!wantLive && !player && status.value === 'idle') scheduleWarmup()
  }

  function onOnline() {
    if (!wantLive) {
      // 进页面时断网没能预热，网络恢复后补上
      if (!player && status.value === 'idle') scheduleWarmup()
      return
    }
    if (status.value === 'playing' || document.hidden || (status.value !== 'error' && !reconnectTimer)) return
    reconnectAttempt = 0
    clearReconnectTimer()
    showToast('网络恢复了，正在重新连接…')
    void reconnectStream()
  }

  // 切换外观不替换播放容器。游戏打开期间释放经典版的后台预热流，保留用户主动播放的直播。
  watch(canWarm, enabled => {
    if (wantLive || status.value !== 'idle') return
    if (enabled) scheduleWarmup()
    else if (player || warmStart) {
      // 离开经典版时也取消还在取地址的预热，不能阻塞新版首次点击。
      generation++
      warmStart = null
      stopWarmWatchdog()
      muted.value = warmMutedBefore
      clearStreamCache()
      void destroyPlayer()
    }
  })

  onMounted(() => {
    touchMode.value = isTouchDevice()
    document.addEventListener('fullscreenchange', onFullscreenChange)
    document.addEventListener('visibilitychange', onVisibilityChange)
    window.addEventListener('resize', onViewportResize)
    window.addEventListener('orientationchange', onViewportResize)
    window.visualViewport?.addEventListener('resize', onViewportResize)
    window.addEventListener('keydown', onKeydown)
    window.addEventListener('online', onOnline)
    navigator.serviceWorker?.addEventListener('message', onPlayerDownload)
    scheduleWarmup()
  })

  onBeforeUnmount(() => {
    generation++
    wantLive = false
    if (toastTimer) clearTimeout(toastTimer)
    if (warmupTimer) clearTimeout(warmupTimer)
    clearTeaseTimers()
    if (rotateHintTimer) clearTimeout(rotateHintTimer)
    clearReconnectTimer()
    clearHiddenSuspendTimer()
    stopStallWatchdog()
    document.removeEventListener('fullscreenchange', onFullscreenChange)
    document.removeEventListener('visibilitychange', onVisibilityChange)
    window.removeEventListener('resize', onViewportResize)
    window.removeEventListener('orientationchange', onViewportResize)
    window.visualViewport?.removeEventListener('resize', onViewportResize)
    window.removeEventListener('keydown', onKeydown)
    window.removeEventListener('online', onOnline)
    navigator.serviceWorker?.removeEventListener('message', onPlayerDownload)
    lockScroll(false)
    void destroyPlayer()
  })

  return {
    containerRef, stageRef, status, isLive, touchMode, fullActive, controlsHidden, pseudoFullscreen, rotated,
    rotateHint, floating, miniFloating, stream, muted, volumePercent, interacting, teasing,
    cooldownLeft, TEASE_DURATION_MS, toast, showToast, playbackLoading, playbackButtonLabel,
    warmFailed, preparing, placeholderTitle, placeholderText, statusLabel, onStageTap, onStageDoubleClick,
    waking, startWake, revealPlayback, onPlaybackButtonClick, closePlayback, toggleMute, onVolumeChange, onQualityChange,
    takeScreenshot, toggleFullscreen, toggleFloating, triggerInteract, exitPseudoFullscreen,
  }
}
