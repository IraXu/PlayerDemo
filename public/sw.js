/**
 * 十七的逗猫室 PWA 外壳缓存。
 * 接管导航请求、构建产物、图标、猫咖静态资源，以及播放器 SDK 的运行时文件（hmwebplayer / worker / wasm）。
 * 播放器文件使用独立的版本目录和缓存，升级时先验证新文件，再清理本站旧版本。
 * VERSION 在构建时由 scripts/minify-player.mjs 按产物内容自动注入，发版后旧缓存自动清理。
 * 播放器运行时单独按 PLAYER_VERSION 缓存：只改页面不改播放器时不用重新下载几 MB 解码器；
 * 保留根目录请求兼容升级前已打开的页面。
 */
const VERSION = '__BUILD_VERSION__'
const PLAYER_VERSION = '__PLAYER_VERSION__'
const PLAYER_MANIFEST = /* __PLAYER_MANIFEST__ */ null
const PREFIX = 'shiqi-cat-room-'
const PLAYER_PREFIX = PREFIX + 'player-'
const CACHE = PREFIX + VERSION
const PLAYER_CACHE = PLAYER_PREFIX + PLAYER_VERSION
const scope = self.registration.scope
const BASE = new URL(scope).pathname

const SHELL = [
  scope,
  `${scope}index.html`,
  `${scope}manifest.webmanifest`,
  `${scope}icons/icon-192.png`,
  `${scope}icons/icon-512.png`,
  `${scope}icons/icon-maskable-512.png`,
  `${scope}icons/apple-touch-icon.png`,
]

// 只有构建产物会注册 SW。旧版在根目录加载 SDK，新版连同 Worker、WASM 一起使用版本目录。
const playerFiles = PLAYER_MANIFEST?.files ?? []
const playerByPath = new Map()
for (const file of playerFiles) {
  playerByPath.set(BASE + file.name, file)
  playerByPath.set(BASE + file.name.split('/').pop(), file)
}

function oldProjectCache(key) {
  return key.startsWith(PREFIX) && key !== CACHE && key !== PLAYER_CACHE
}

async function hasOldPlayer() {
  for (const key of (await caches.keys()).filter(oldProjectCache)) {
    if (key.startsWith(PLAYER_PREFIX)) return true
    // 早期版本把播放器和页面放在同一份缓存中，哪怕只缓存过一个组件也需要迁移。
    const requests = await (await caches.open(key)).keys()
    if (requests.some((request) => {
      const url = new URL(request.url)
      return url.origin === self.location.origin && playerByPath.has(url.pathname)
    })) return true
  }
  return false
}

function playerRequest(file) {
  return new Request(scope + file.name, { cache: 'reload', integrity: file.integrity })
}

async function install() {
  const shell = await caches.open(CACHE)
  await shell.addAll(SHELL.map(url => new Request(url, { cache: 'reload' }))).catch(() => undefined)
  if (await hasOldPlayer()) {
    // addAll 整批写入。任何文件下载、校验或写入失败都让安装失败，
    // 保留原 SW 和旧缓存，恢复网络或下次访问时重新安装。
    const player = await caches.open(PLAYER_CACHE)
    await player.addAll(playerFiles.map(playerRequest))
  }
  await self.skipWaiting()
}

// 设置页查询当前激活 SW 使用的播放器缓存版本，避免 CDN 暂存旧清单导致写错缓存名。
self.addEventListener('message', (event) => {
  if (event.data?.type !== 'PLAYER_CACHE_INFO' || !event.ports[0]) return
  event.ports[0].postMessage({ version: PLAYER_VERSION, cacheName: PLAYER_CACHE, manifest: PLAYER_MANIFEST })
})

self.addEventListener('install', (event) => {
  event.waitUntil(install())
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter(oldProjectCache)
            .map((key) => caches.delete(key)),
        ),
      )
      .then(() => self.clients.claim()),
  )
})

// Worker 发起的解码器请求不一定带有窗口 ID。无法区分多个页面时跳过提示。
async function playerWindow(clientId) {
  const client = clientId && await self.clients.get(clientId)
  if (client?.type === 'window') return client
  const windows = await self.clients.matchAll({ type: 'window' })
  return windows.length === 1 ? windows[0] : undefined
}

// 游戏入口和脚本随构建版本一起失效。预取和 iframe 共用下载，避免慢网下重复请求。
// 直接打开时先将响应交给浏览器，不让缓存写入阻塞脚本解析。
const gameFiles = new Set(['index.html', 'style.css', 'app.js', 'wooper.js', 'wooper-art.js']
  .map(name => scope + 'cat-play/' + name))
const gameLoads = new Map()
function gameAsset(url, event) {
  let pending = gameLoads.get(url)
  if (!pending) {
    pending = (async () => {
      const cache = await caches.open(CACHE).catch(() => null)
      const hit = await cache?.match(url).catch(() => undefined)
      if (hit) return { response: hit }
      const response = await fetch(url, { cache: 'no-cache' })
      const write = response.status === 200 && cache
        ? cache.put(url, response.clone()).catch(() => undefined)
        : undefined
      return { response, write }
    })()
    gameLoads.set(url, pending)
    event.waitUntil(pending.then(result => result.write, () => undefined).finally(() => gameLoads.delete(url)))
  }
  return pending
}
self.addEventListener('message', event => {
  if (event.data?.type !== 'WARM_CAT_PLAY') return
  for (const url of gameFiles) gameAsset(url, event)
})

self.addEventListener('fetch', (event) => {
  const request = event.request
  if (request.method !== 'GET') return

  const url = new URL(request.url)
  if (url.origin !== self.location.origin) return

  // 子页面断网时不能回退到房间外壳，否则会在游戏里再次加载整站。
  url.hash = ''
  if (gameFiles.has(url.href)) {
    event.respondWith(gameAsset(url.href, event).then(({ response }) => response.clone()))
    return
  }

  // 页面导航：网络优先，断网时回退到缓存的壳
  if (request.mode === 'navigate') {
    event.respondWith(
      (async () => {
        try {
          const response = await fetch(request)
          if (response.status === 200) {
            const cache = await caches.open(CACHE)
            await cache.put(request, response.clone()).catch(() => undefined)
          }
          return response
        } catch {
          return (
            (await caches.match(request)) ||
            (await caches.match(`${scope}index.html`))
          )
        }
      })(),
    )
    return
  }

  // 带 Range 的媒体请求交给浏览器直接协商，避免把 206 分片写进缓存
  if (request.headers.has('range')) return

  const file = playerByPath.get(url.pathname)
  if (file) {
    // 手动重新下载由页面写入缓存。旧页面的根路径已不再发布，也要转到版本目录。
    if (url.searchParams.has('refresh')) {
      if (url.pathname !== BASE + file.name) event.respondWith(fetch(playerRequest(file)))
      return
    }
    event.respondWith(
      (async () => {
        const cache = await caches.open(PLAYER_CACHE)
        const key = scope + file.name
        const hit = await cache.match(key)
        if (hit) return hit
        // 仅上报播放时实际缺少的文件。设置页下载、安装迁移和命中缓存都不触发。
        const owner = playerWindow(event.clientId).catch(() => undefined)
        const transfer = { type: 'PLAYER_DOWNLOAD', id: Math.random(), started: Date.now(), name: file.name }
        function notify(state) {
          void owner.then(client => client?.postMessage({ ...transfer, state })).catch(() => undefined)
        }
        notify('start')
        let ok = false
        try {
          const response = await fetch(playerRequest(file))
          if (response.status === 200) {
            await cache.put(key, response.clone()).catch(() => undefined)
            ok = true
          }
          return response
        } finally {
          notify(ok ? 'done' : 'failed')
        }
      })(),
    )
    return
  }

  // 带内容哈希的构建产物优先使用缓存。图标、猫咖静态资源和留言图片仍在后台更新。
  // messages.json 本身每次轮询都带 ?t= 时间戳，不能按 URL 缓存，故意不在这里拦截。
  const isRuntimeAsset =
    url.pathname.startsWith(`${BASE}assets/`) ||
    url.pathname.startsWith(`${BASE}icons/`) ||
    url.pathname.startsWith(`${BASE}cat-play/`) ||
    url.pathname.startsWith(`${BASE}images/`)
  if (!isRuntimeAsset) return

  event.respondWith(
    (async () => {
      const cache = await caches.open(CACHE)
      const hit = await cache.match(request)
      if (hit && url.pathname.startsWith(`${BASE}assets/`) && /-[\w-]{8}\.[^/]+$/.test(url.pathname)) return hit
      const network = fetch(request)
        .then(async (response) => {
          if (response.status === 200) {
            await cache.put(request, response.clone()).catch(() => undefined)
          }
          return response
        })
        .catch(() => hit)
      return hit || network
    })(),
  )
})
