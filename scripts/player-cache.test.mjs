import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { basename } from 'node:path'
import { after, before, test } from 'node:test'
import { chromium } from 'playwright-core'
import { preview } from 'vite'

// 使用真实构建产物和浏览器 SW。在同一站点切换版本，不连接摄像头。
const manifest = JSON.parse(readFileSync('dist/player-assets.json', 'utf8'))
const current = 'shiqi-cat-room-player-' + manifest.version
const files = manifest.files.map(({ name }) => name)
const mixed = 'shiqi-cat-room-v8'
const separate = 'shiqi-cat-room-player-26d8a8ccf8ef'
const other = 'another-pages-project'
const sw = readFileSync('dist/sw.js', 'utf8')
let browser, server, base, deployed, failure, downloads
const assetRequests = []

before(async () => {
  const executablePath = process.env.CHROMIUM_PATH || [
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/Applications/Helium.app/Contents/MacOS/Helium',
    '/usr/bin/chromium',
    '/usr/bin/google-chrome',
  ].find((path) => existsSync(path))
  browser = await chromium.launch({ executablePath, args: ['--no-proxy-server'] })
  server = await preview({
    // 继续在子目录验证播放器缓存和 SW，确保没有错误地回退到站点根目录。
    base: '/PlayerDemo/',
    preview: { host: '127.0.0.1', port: 0 },
    plugins: [{
      name: 'simulate-player-deploy',
      configurePreviewServer({ middlewares }) {
        middlewares.use((req, res, next) => {
          const file = new URL(req.url, 'http://localhost').pathname.replace(/^\/PlayerDemo\//, '')
          if (file.startsWith('assets/') || file.startsWith('cat-play/')) {
            assetRequests.push(file)
            res.setHeader('Cache-Control', 'no-store')
          }
          if (file === 'test-decoder.js') {
            res.setHeader('Content-Type', 'application/javascript')
            return res.end("onmessage = async e => postMessage((await (await fetch(e.data)).arrayBuffer()).byteLength)")
          }
          if (file === 'seed.html') {
            res.setHeader('Content-Type', 'text/html')
            return res.end('<!doctype html><title>旧版</title>')
          }
          if (file === 'sw.js') {
            res.setHeader('Content-Type', 'application/javascript')
            res.setHeader('Cache-Control', 'no-store')
            return res.end(deployed)
          }
          if (files.includes(file)) {
            downloads.push(file)
            if (failure === 'slow-sdk' && file.endsWith('/hmwebplayer.js')) return setTimeout(next, 3500)
            if (failure === 'slow' && file.endsWith('.wasm')) return setTimeout(next, 1800)
            if (failure && file.endsWith('/worker.js')) {
              if (failure === 'offline') return req.socket.destroy()
              res.setHeader('Content-Type', 'application/javascript')
              return res.end('/* stale */')
            }
          }
          next()
        })
      },
    }],
  })
  base = server.resolvedUrls.local[0]
})
after(async () => {
  await browser?.close()
  await server?.close()
})

async function upgrade(t, oldKey, fail) {
  downloads = []
  failure = fail
  deployed = "self.addEventListener('activate', e => e.waitUntil(self.clients.claim()))"
  const page = await browser.newPage()
  t.after(() => page.close())
  page.setDefaultTimeout(60000)
  await page.addInitScript(() => {
    localStorage.setItem('shiqi-room-layout', 'seaside')
    navigator.sendBeacon = () => false
    const send = window.fetch
    window.fetch = (request, options) => {
      if (new URL(request.url || request, location.href).origin !== location.origin) return Promise.reject(new TypeError())
      return send(request, options)
    }
  })
  await page.goto(base + 'seed.html')
  await page.evaluate(async ({ oldKey, other }) => {
    await navigator.serviceWorker.register('./sw.js')
    await navigator.serviceWorker.ready
    await (await caches.open(other)).put('./other', new Response('preserve'))
    if (oldKey) await (await caches.open(oldKey)).put('./worker.js?old=1', new Response('old'))
  }, { oldKey, other })
  await page.waitForFunction(() => navigator.serviceWorker.controller !== null)
  deployed = sw
  // 仅打开新版页面，不点击播放或设置。
  await page.goto(base, { waitUntil: 'domcontentloaded' })
  return page
}

async function waitForCaches(page, predicate) {
  const deadline = Date.now() + 60000
  while (true) {
    const state = await page.evaluate(async () => {
      const reg = await navigator.serviceWorker.ready
      return { names: await caches.keys(), installing: !!reg.installing, waiting: !!reg.waiting, active: reg.active?.state }
    })
    if (predicate(state.names) && !state.installing && !state.waiting && state.active === 'activated') return
    if (Date.now() > deadline) assert.fail(JSON.stringify({ state, downloads }))
    await new Promise(resolve => setTimeout(resolve, 100))
  }
}

async function checkUpgrade(page, oldKey) {
  await waitForCaches(page, names => !names.includes(oldKey))
  const names = await page.evaluate(() => caches.keys())
  assert.ok(names.includes(other))
  assert.ok(names.includes(current))
  assert.equal(files.length, 6)
  assert.deepEqual([...downloads].sort(), [...files].sort())
  const sizes = await page.evaluate(async ({ current, files }) => {
    const cache = await caches.open(current)
    return Promise.all(files.map(async file => (await (await cache.match(file)).arrayBuffer()).byteLength))
  }, { current, files })
  assert.deepEqual(sizes, manifest.files.map(file => file.size))
  await page.evaluate(async files => {
    for (const name of files) await (await fetch(name)).arrayBuffer()
  }, files)
  assert.equal(downloads.length, 6)
}

// SDK 和 iPhone 桥接入口都必须从新目录启动。仅等 Worker 就绪，不发送取流指令。
async function checkPlayerWorkers(page) {
  const workerUrl = await page.evaluate(async () => {
    const directory = document.querySelector('meta[name="player-directory"]').content
    const sdk = document.createElement('script')
    sdk.src = directory + 'hmwebplayer.js'
    await new Promise((resolve, reject) => {
      sdk.onload = resolve
      sdk.onerror = () => reject(new Error('SDK 加载失败'))
      document.head.append(sdk)
    })
    let url
    const Original = window.Worker
    try {
      window.Worker = class { constructor(path) { url = path } }
      new window.HMWebPlayer({ container: document.createElement('div') }).start()
    } finally {
      window.Worker = Original
    }
    for (const path of [url, directory + 'mms-worker.js']) {
      const worker = new Worker(path)
      try {
        await new Promise((resolve, reject) => {
          const timer = setTimeout(() => reject(new Error('Worker 启动超时 ' + path)), 10000)
          worker.onmessage = () => { clearTimeout(timer); resolve() }
          worker.onerror = e => { clearTimeout(timer); reject(new Error(e.message)) }
        })
      } finally {
        worker.terminate()
      }
    }
    return url
  })
  assert.equal(workerUrl, new URL('player/' + manifest.version + '/worker.js', base).href)
}

for (const key of [mixed, separate]) {
  test('自动升级并复用播放器缓存 ' + key, async t => {
    const page = await upgrade(t, key)
    await checkUpgrade(page, key)
    if (key === mixed) await checkPlayerWorkers(page)
    // 只更新页面版本时，保留已验证的组件。
    const oldShell = await page.evaluate(async prefix => (await caches.keys()).find(k => k.startsWith(prefix) && !k.includes('player-')), 'shiqi-cat-room-')
    deployed = sw.replace(/const VERSION = '[^']+'/, "const VERSION = 'ui-only'")
    await page.evaluate(async () => (await navigator.serviceWorker.ready).update())
    await waitForCaches(page, names => !names.includes(oldShell))
    assert.equal(downloads.length, 6)
    assert.ok(await page.evaluate(name => caches.has(name), current))
  })
}

for (const fail of ['offline', 'corrupt']) {
  test('升级失败保留旧缓存，恢复联网自动重试 ' + fail, async t => {
    const page = await upgrade(t, mixed, fail)
    await waitForCaches(page, names => names.includes(current))
    assert.equal(await page.evaluate(async name => (await (await caches.open(name)).match('./worker.js?old=1')).text(), mixed), 'old')
    assert.equal(await page.evaluate(async name => (await (await caches.open(name)).keys()).length, current), 0)
    failure = null
    downloads = []
    await page.evaluate(() => window.dispatchEvent(new Event('online')))
    await checkUpgrade(page, mixed)
  })
}

test('播放器组件只发布到版本目录，不再保留根目录副本', () => {
  assert.equal(files.length, 6)
  for (const file of files) {
    assert.equal(file, `player/${manifest.version}/${basename(file)}`)
    assert.ok(existsSync('dist/' + file), file)
    assert.ok(!existsSync('dist/' + basename(file)), basename(file))
  }
})

test('没有旧播放器缓存时按需下载，旧路径和版本路径共用缓存', async t => {
  const page = await upgrade(t, null)
  await waitForCaches(page, names => names.some(k => k.startsWith('shiqi-cat-room-')))
  assert.equal(downloads.length, 0)
  assert.equal(await page.evaluate(() => document.querySelector('meta[name="player-directory"]').content), 'player/' + manifest.version + '/')
  const worker = manifest.files.find(file => file.name.endsWith('/worker.js'))
  const size = path => page.evaluate(async path => (await (await fetch(path)).arrayBuffer()).byteLength, path)
  assert.equal(await size('worker.js'), worker.size)
  assert.equal(await size(worker.name), worker.size)
  assert.deepEqual(downloads, [worker.name])
  assert.equal(await size('worker.js?refresh=1'), worker.size)
  assert.deepEqual(downloads, [worker.name, worker.name])
})

test('生产版动画期间预取的脚本仍在下载时延续提示，取消后不启动播放器', async t => {
  const page = await upgrade(t, null, 'slow-sdk')
  await waitForCaches(page, names => names.some(k => k.startsWith('shiqi-cat-room-')))
  await page.evaluate(() => {
    const localFetch = window.fetch
    window.fetch = (request, options) => options?.method === 'POST' ? new Promise(() => {}) : localFetch(request, options)
  })
  await page.locator('.cover-wand').click()
  await page.waitForSelector('.player-progress', { timeout: 7000 })
  await page.locator('.cancel-stream').click()
  await page.waitForFunction(() => typeof window.HMWebPlayer === 'function')
  assert.equal(await page.locator('.player-progress').count(), 0)
  assert.ok(await page.locator('.cover-wand').isVisible())
  assert.deepEqual(downloads, [files.find(name => name.endsWith('/hmwebplayer.js'))])
})

test('解码线程首次下载才显示准备提示，命中缓存直接等首帧', async t => {
  const page = await upgrade(t, null, 'slow')
  await waitForCaches(page, names => names.some(k => k.startsWith('shiqi-cat-room-')))
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.evaluate(name => {
    const localFetch = window.fetch
    window.fetch = (request, options) => {
      if (options?.method === 'POST' && String(request).includes('/GMModule/')) {
        return Promise.resolve(Response.json({ Code: '0', Data: { AccessToken: 'test', WSUrl: 'test' } }))
      }
      return localFetch(request, options)
    }
    window.testFile = name
    window.transfers = []
    navigator.serviceWorker.addEventListener('message', ({ data }) => {
      if (data?.type === 'PLAYER_DOWNLOAD') window.transfers.push(data.state)
    })
    window.HMWebPlayer = class {
      on(event, handler) { this[event] = handler }
      startHMLiveStream() {
        this.worker = new Worker('./test-decoder.js')
        this.worker.onmessage = () => this.updateOptions({ renderMode: 'mse' })
        this.worker.postMessage(window.testFile)
      }
      destroy() { this.worker.terminate() }
      mute() {}
    }
  }, files.find(name => name.endsWith('/hmbusiness.wasm')))
  await page.locator('.cover-wand').click()
  await page.waitForSelector('.player-progress', { timeout: 8000 })
  await page.getByText(/马上就能看到/).waitFor({ timeout: 8000 })
  assert.equal(await page.locator('.player-progress').count(), 0)
  await page.locator('.cancel-stream').click()
  await page.locator('.cover-wand').click()
  await page.getByText(/马上就能看到/).waitFor({ timeout: 8000 })
  assert.deepEqual(await page.evaluate(() => window.transfers), ['start', 'done'])
  assert.deepEqual(downloads, [files.find(name => name.endsWith('/hmbusiness.wasm'))])

  // 校验失败的文件不应卡在等待首帧，也不能污染重试。
  await page.locator('.cancel-stream').click()
  await page.evaluate(name => { window.testFile = name }, files.find(name => name.endsWith('/worker.js')))
  failure = 'corrupt'
  await page.locator('.cover-wand').click()
  await page.getByText(/播放器组件加载失败/).waitFor({ timeout: 8000 })
  failure = null
  await page.getByRole('button', { name: '重新连接' }).click()
  await page.getByText(/马上就能看到/).waitFor({ timeout: 8000 })
  assert.deepEqual(await page.evaluate(() => window.transfers), ['start', 'done', 'start', 'failed', 'start', 'done'])
})

test('生产版设置显示真实组件数量和大小，补齐后可重新下载', async t => {
  const page = await upgrade(t, null)
  await waitForCaches(page, names => names.some(k => k.startsWith('shiqi-cat-room-')))
  await page.evaluate(async name => (await fetch(name)).arrayBuffer(), files[0])
  await page.locator('.room-nav button[aria-label="设置"]').click()
  const row = page.locator('.player-cache')
  await row.getByText('1 / 6 项').waitFor()
  await row.getByRole('button', { name: '补全缓存' }).click()
  await row.getByText('已就绪').waitFor()
  await row.getByText('6 / 6 项').waitFor()
  await row.getByText((manifest.totalBytes / 1024 / 1024).toFixed(1) + ' MB', { exact: true }).waitFor()
  assert.deepEqual([...downloads].sort(), [...files].sort())
  if (process.env.ROOM_SHOTS) await page.screenshot({ path: process.env.ROOM_SHOTS + '/cache-desktop.png' })
  downloads = []
  await row.getByRole('button', { name: '重新下载' }).click()
  await page.getByRole('button', { name: '确认下载' }).click()
  await row.getByText('已就绪').waitFor()
  assert.deepEqual([...downloads].sort(), [...files].sort())
  await page.setViewportSize({ width: 390, height: 844 })
  await page.locator('.room-tab .player-cache').waitFor()
  await row.evaluate(el => el.scrollIntoView({ block: 'end' }))
  const box = await row.boundingBox()
  assert.ok(box.y + box.height < (await page.locator('.room-nav').boundingBox()).y)
  if (process.env.ROOM_SHOTS) await page.screenshot({ path: process.env.ROOM_SHOTS + '/cache-phone.png' })
})

test('同一静态包可从根目录和任意子目录的 index.html 启动，入口脚本缺失时给出提示', async t => {
  for (const prefix of ['/', '/oss/demo/']) {
    const page = await browser.newPage({ serviceWorkers: 'block', reducedMotion: 'reduce' })
    t.after(() => page.close())
    page.setDefaultTimeout(10000)
    const root = new URL(prefix, base).href
    const missing = []
    // 只提供对应目录下的真实文件，不让 SPA 回退或开发服务器掩盖路径错误。
    await page.route('**/*', route => {
      const url = new URL(route.request().url())
      if (url.origin !== new URL(root).origin || route.request().method() !== 'GET') return route.abort()
      const path = 'dist/' + url.pathname.slice(prefix.length)
      if (url.href.startsWith(root) && existsSync(path)) return route.fulfill({ path })
      missing.push(url.pathname)
      return route.fulfill({ status: 404 })
    })
    await page.addInitScript(() => {
      navigator.sendBeacon = () => false
      localStorage.setItem('shiqi-room-layout', 'seaside')
    })
    await page.goto(root + 'index.html')
    await page.locator('.cover-wand').waitFor()
    assert.deepEqual(missing, [])
    await page.route('**/assets/index-*.js', route => route.fulfill({ status: 404 }))
    await page.reload()
    await page.getByText('页面脚本加载失败', { exact: false }).waitFor()
    await page.close()
  }
})

test('两种界面只加载所选风格的脚本和样式，切换时不刷新播放器容器', async t => {
  for (const layout of ['seaside', 'classic']) {
    const page = await browser.newPage({ serviceWorkers: 'block', reducedMotion: 'reduce' })
    t.after(() => page.close())
    page.setDefaultTimeout(60000)
    const loaded = new Set()
    assetRequests.length = 0
    await page.route('**/*', route => {
      const url = new URL(route.request().url())
      if (url.origin !== new URL(base).origin || route.request().method() !== 'GET') return route.abort()
      if (url.pathname.includes('/assets/')) loaded.add(url.pathname.split('/').pop())
      return route.continue()
    })
    await page.addInitScript(layout => {
      localStorage.setItem('shiqi-room-layout', layout)
      navigator.sendBeacon = () => false
    }, layout)
    await page.goto(base, { waitUntil: 'domcontentloaded' })
    await page.waitForSelector(layout === 'classic' ? '.settings-btn' : '.cover-wand')
    const early = await page.evaluate(() => Array.from(document.querySelectorAll('link[rel=modulepreload],link[rel=preload]'),
      link => link.href.split('/').pop()))
    for (const ext of ['css', 'js']) {
      const file = early.find(f => f.startsWith(layout + '-') && f.endsWith('.' + ext))
      assert.ok(file, '预加载 ' + layout + '.' + ext)
      assert.equal(assetRequests.filter(name => name === 'assets/' + file).length, 1, file)
    }
    const other = layout === 'classic' ? 'seaside' : 'classic'
    const has = (name, ext) => [...loaded].some(f => f.startsWith(name + '-') && f.endsWith('.' + ext))
    for (const ext of ['js', 'css']) {
      assert.ok(has(layout, ext))
      assert.equal(has(other, ext), false)
    }
    for (const name of ['DailyFortune', 'WeatherNote', 'TreeHollow', 'CatPlayOverlay']) {
      assert.equal(has(name, 'js') || has(name, 'css'), false, name)
    }
    if (layout === 'seaside') {
      for (const name of ['DogIntruder', 'SnowScene', 'CatKeepsake']) assert.equal(has(name, 'js'), false)
      // 没有 SW 接管时，当前页面也应直接从版本目录启动两种 Worker。
      downloads = []
      await checkPlayerWorkers(page)
      assert.ok(downloads.includes(`player/${manifest.version}/worker.js`))
    }
    const video = await page.locator('.video').elementHandle()
    if (layout === 'seaside') {
      await page.locator('.room-nav button[aria-label="设置"]').click()
      await page.locator('.appearance').click()
      await page.waitForSelector('.settings-btn')
    } else {
      await page.locator('.beta-entry').click()
      await page.waitForSelector('.cover-wand')
    }
    assert.ok(has(other, 'css') && has(other, 'js'))
    assert.ok(await video.evaluate(el => el === document.querySelector('.video')))
    await page.close()
  }
})

test('页面缓存命中后不重复请求带内容哈希的脚本和样式', async t => {
  const page = await upgrade(t, null)
  await waitForCaches(page, names => names.some(k => k.startsWith('shiqi-cat-room-')))
  // 首次安装 SW 时入口已加载。再打开一次让当前版本的 SW 缓存全部首屏依赖。
  await page.reload({ waitUntil: 'domcontentloaded' })
  await page.waitForSelector('.cover-wand')
  const assets = await page.evaluate(async () => {
    const urls = performance.getEntriesByType('resource').map(entry => entry.name)
      .filter(url => url.includes('/assets/') && /\.(css|js)$/.test(url))
    // 此处只确认存在缓存条目。真实重访由下方 reload 验证，包括 Vary 请求头匹配。
    for (const url of urls) {
      if (!await caches.match(url, { ignoreVary: true })) throw Error('未缓存 ' + url)
    }
    return urls.map(url => 'assets/' + url.split('/').pop())
  })
  assert.ok(assets.some(file => file.startsWith('assets/seaside-')))
  assetRequests.length = 0
  await page.reload({ waitUntil: 'networkidle' })
  await page.waitForSelector('.cover-wand')
  assert.deepEqual(assetRequests.filter(file => assets.includes(file)), [])
})

test('游戏预取和点击共用一次请求，断网后 iframe 仍能打开游戏', async t => {
  const page = await upgrade(t, null)
  await waitForCaches(page, names => names.some(k => k.startsWith('shiqi-cat-room-')))
  const play = page.locator('.activity').nth(3)
  await play.waitFor()
  assetRequests.length = 0
  await play.click()
  await page.waitForSelector('.cat-play-frame:not([inert])', { timeout: 10000 })
  const files = ['app.js', 'index.html', 'style.css', 'wooper-art.js', 'wooper.js'].map(f => 'cat-play/' + f)
  assert.deepEqual(assetRequests.filter(f => f.startsWith('cat-play/')).sort(), files)
  await page.context().setOffline(true)
  // 用新的 iframe 导航，避免只改变 hash 而没有真正重新请求文档。
  await page.evaluate(() => {
    const frame = document.createElement('iframe')
    frame.id = 'offline'
    frame.src = './cat-play/index.html#play'
    document.body.append(frame)
  })
  await page.frameLocator('#offline').locator('html.live #cat').waitFor({ timeout: 5000 })
  assert.deepEqual(assetRequests.filter(f => f.startsWith('cat-play/')).sort(), files)
})
