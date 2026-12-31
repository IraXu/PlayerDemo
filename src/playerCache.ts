import { reactive } from 'vue'

/**
 * 播放器运行时缓存管理：
 * 与 public/sw.js 共用同一套 Cache Storage 命名，
 * 设置页读取缓存进度，支持补齐缺失组件和重新下载。
 */

const CACHE_PREFIX = 'shiqi-cat-room-player-'
const MANIFEST_URL = `${import.meta.env.BASE_URL}player-assets.json`
const FALLBACK_FILES = [
  'hmwebplayer.js',
  'worker.js',
  'mms-worker.js',
  'videodec_simd.wasm',
  'audiodec.wasm',
  'hmbusiness.wasm',
]

interface PlayerAssetFile {
  name: string
  size: number
  integrity?: string
}

interface PlayerAssetManifest {
  version: string
  totalBytes: number
  files: PlayerAssetFile[]
}

function fallbackManifest(): PlayerAssetManifest {
  return {
    version: 'dev',
    totalBytes: 0,
    files: FALLBACK_FILES.map((name) => ({ name, size: 0 })),
  }
}

let manifestTask: Promise<PlayerAssetManifest> | null = null

async function fetchManifest(signal?: AbortSignal): Promise<PlayerAssetManifest> {
  const response = await fetch(`${MANIFEST_URL}?t=${Date.now()}`, { cache: 'no-store', signal })
  if (!response.ok) throw new Error(`manifest ${response.status}`)
  const data = (await response.json()) as PlayerAssetManifest
  if (!data || typeof data.version !== 'string' || !Array.isArray(data.files) || !data.files.length) {
    throw new Error('invalid manifest')
  }
  const files = data.files
    .filter((file) => file && typeof file.name === 'string')
    .map((file) => ({ name: file.name, size: Math.max(0, Number(file.size) || 0), integrity: file.integrity }))
  if (!files.length) throw new Error('empty manifest')
  const totalBytes = Math.max(
    0,
    Number(data.totalBytes) || files.reduce((sum, file) => sum + file.size, 0),
  )
  return { version: data.version, totalBytes, files }
}

async function loadManifest(signal?: AbortSignal): Promise<PlayerAssetManifest> {
  if (signal) manifestTask = null
  if (!manifestTask) {
    manifestTask = fetchManifest(signal).catch((error) => {
      manifestTask = null
      throw error
    })
  }
  try {
    return await manifestTask
  } catch {
    if (!import.meta.env.DEV) {
      throw new Error('无法获取组件信息，请检查网络后重试。')
    }
    return fallbackManifest()
  }
}

function assetUrl(name: string): string {
  return new URL(`${import.meta.env.BASE_URL}${name}`, window.location.origin).href
}

// 旧版 SW 只返回版本号，仍可通过独立清单读取文件大小。
interface PlayerCacheInfo {
  version: string
  manifest?: PlayerAssetManifest
}

async function getServiceWorkerInfo(): Promise<PlayerCacheInfo | null> {
  if (import.meta.env.DEV || typeof navigator === 'undefined' || !('serviceWorker' in navigator)) return null
  const ask = (worker: ServiceWorker) =>
    new Promise<PlayerCacheInfo | null>((resolve) => {
      const channel = new MessageChannel()
      const timer = window.setTimeout(() => resolve(null), 800)
      channel.port1.onmessage = (event) => {
        window.clearTimeout(timer)
        const version = event.data?.version
        resolve(typeof version === 'string' && version ? event.data : null)
      }
      worker.postMessage({ type: 'PLAYER_CACHE_INFO' }, [channel.port2])
    })
  try {
    const controller = navigator.serviceWorker.controller
    if (controller) return await ask(controller)
    const registration = await Promise.race([
      navigator.serviceWorker.ready,
      new Promise<null>((resolve) => window.setTimeout(() => resolve(null), 800)),
    ])
    const active = registration?.active
    return active ? await ask(active) : null
  } catch {
    return null
  }
}

function calcPercent(cached: number, total: number, filesCached: number, filesTotal: number) {
  // 小文件未写入时，按字节四舍五入也可能达到 100%。
  if (!filesTotal) return 0
  if (filesCached === filesTotal) return 100
  const fraction = total > 0 ? cached / total : filesCached / filesTotal
  return Math.min(99, Math.round(fraction * 100))
}

export const playerCache = reactive({
  ready: false,
  supported: typeof caches !== 'undefined',
  busy: false,
  filesCached: 0,
  filesTotal: FALLBACK_FILES.length,
  cachedBytes: 0,
  totalBytes: 0,
  percent: 0,
  error: '',
  readError: false,
  replacing: false,
  phase: 'idle' as 'idle' | 'preparing' | 'downloading' | 'ready' | 'error',
})

let refreshSeq = 0

export async function refreshPlayerCacheStatus() {
  if (playerCache.busy) return
  if (!playerCache.supported) {
    playerCache.ready = true
    return
  }
  const seq = ++refreshSeq
  try {
    const info = await getServiceWorkerInfo()
    const manifest = info?.manifest ?? await loadManifest()
    const swVersion = info?.version
    const version = swVersion || manifest.version
    const keys = await caches.keys()
    const preferred = `${CACHE_PREFIX}${version}`
    const cache = keys.includes(preferred) ? await caches.open(preferred) : null
    let filesCached = 0
    let cachedBytes = 0
    for (const file of manifest.files) {
      if (!cache) break
      const hit = await cache.match(assetUrl(file.name), { ignoreSearch: true })
      if (hit) {
        filesCached += 1
        cachedBytes += file.size
      }
    }
    if (seq !== refreshSeq || playerCache.busy) return
    playerCache.readError = false
    if (filesCached === manifest.files.length && !playerCache.replacing && playerCache.error) {
      playerCache.error = ''
      playerCache.phase = 'ready'
    }
    playerCache.filesCached = filesCached
    playerCache.filesTotal = manifest.files.length
    playerCache.cachedBytes = cachedBytes
    playerCache.totalBytes =
      manifest.totalBytes || manifest.files.reduce((sum, file) => sum + file.size, 0)
    playerCache.percent = calcPercent(
      cachedBytes,
      playerCache.totalBytes,
      filesCached,
      manifest.files.length,
    )
    playerCache.ready = true
  } catch {
    if (seq !== refreshSeq || playerCache.busy) return
    playerCache.readError = true
    playerCache.ready = true
  }
}

function downloadError(error: unknown) {
  if (error instanceof DOMException) {
    return error.name === 'QuotaExceededError'
      ? '设备空间不足，请清理一些空间后重试。'
      : '无法写入本地缓存，请检查浏览器存储权限。'
  }
  if (error instanceof TypeError) return '请检查网络连接后重试。'
  return error instanceof Error ? error.message : '请稍后重试。'
}

let download: AbortController | null = null

export function cancelPlayerDownload() {
  download?.abort()
}

// 补齐时复用已有文件。修复时先校验每个新文件，再替换对应的缓存，失败或取消不会清空原缓存。
export async function downloadPlayerAssets(replace = false) {
  if (playerCache.busy || !playerCache.supported) return
  download = new AbortController()
  const { signal } = download
  const previous = {
    filesCached: playerCache.filesCached,
    filesTotal: playerCache.filesTotal,
    cachedBytes: playerCache.cachedBytes,
    totalBytes: playerCache.totalBytes,
    percent: playerCache.percent,
  }
  playerCache.replacing = replace
  playerCache.busy = true
  playerCache.error = ''
  playerCache.phase = 'preparing'
  refreshSeq++

  try {
    const manifest = await loadManifest(signal)
    const info = await getServiceWorkerInfo()
    signal.throwIfAborted()
    if (info && info.version !== manifest.version) {
      throw new Error('播放器组件正在更新，请稍后重试。')
    }
    const files = manifest.files
    const totalBytes =
      manifest.totalBytes || files.reduce((sum, file) => sum + file.size, 0)
    const version = manifest.version
    const cache = await caches.open(`${CACHE_PREFIX}${version}`)
    const pending = []
    let completedBytes = 0
    for (const file of files) {
      if (!replace && await cache.match(assetUrl(file.name))) completedBytes += file.size
      else pending.push(file)
    }
    let completedFiles = files.length - pending.length
    playerCache.phase = 'downloading'
    playerCache.filesCached = completedFiles
    playerCache.filesTotal = files.length
    playerCache.cachedBytes = completedBytes
    playerCache.totalBytes = totalBytes
    playerCache.percent = calcPercent(completedBytes, totalBytes, completedFiles, files.length)

    for (const file of pending) {
      const url = assetUrl(file.name)
      const response = await fetch(`${url}?v=${version}&refresh=${Date.now()}`, {
        signal,
        cache: 'reload',
        integrity: file.integrity,
      })
      if (!response.ok) {
        throw new Error('暂时无法下载组件，请稍后重试。')
      }
      const copy = response.clone()
      let fileLoaded = 0
      if (response.body) {
        const reader = response.body.getReader()
        while (true) {
          const { done, value } = await reader.read()
          if (done) break
          fileLoaded += value?.byteLength ?? 0
          const loaded = completedBytes + fileLoaded
          playerCache.cachedBytes = loaded
          if (totalBytes > 0) {
            playerCache.percent = Math.min(99, Math.round((loaded / totalBytes) * 100))
          }
        }
      }
      signal.throwIfAborted()
      await cache.put(url, copy)
      completedFiles += 1
      completedBytes += file.size || fileLoaded
      playerCache.filesCached = completedFiles
      playerCache.cachedBytes = completedBytes
      playerCache.percent = calcPercent(
        completedBytes,
        totalBytes,
        completedFiles,
        files.length,
      )
    }

    playerCache.filesCached = files.length
    playerCache.cachedBytes = totalBytes || completedBytes
    playerCache.percent = 100
    playerCache.phase = 'ready'
  } catch (error) {
    // 下载进度与实际缓存占用不同。先恢复上一次读数，再核对中途已写入的文件。
    Object.assign(playerCache, previous)
    if (signal.aborted) {
      playerCache.phase = 'idle'
    } else {
      playerCache.phase = 'error'
      playerCache.error = downloadError(error)
    }
  } finally {
    download = null
    playerCache.busy = false
    if (playerCache.phase !== 'ready') await refreshPlayerCacheStatus()
  }
}
