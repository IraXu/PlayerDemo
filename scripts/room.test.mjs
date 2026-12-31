import { test, before, after } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { createServer } from 'vite'
import { chromium } from 'playwright-core'

let server, browser, origin
before(async () => {
  const executablePath =
    process.env.CHROMIUM_PATH ||
    [
      '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
      '/Applications/Helium.app/Contents/MacOS/Helium',
      '/usr/bin/chromium',
      '/usr/bin/google-chrome',
    ].find((path) => existsSync(path))
  browser = await chromium.launch({ executablePath })
  server = await createServer({ server: { port: 0, hmr: false, open: false } })
  await server.listen()
  origin = new URL(server.resolvedUrls.local[0]).origin
})
after(async () => {
  await browser?.close()
  await server?.close()
})

// Exercise the real UI without requests to the camera, geolocation, reports or messaging services.
const api = `
  export const LIGHT_DURATION_MS = 6000
  export function clearStreamCache() {}
  export async function interact() { window.teases++ }
  export async function queryStream(signal) {
    window.queries++
    window.streamSignal = signal
    if (window.failStream) throw Error('模拟断网')
    if (window.holdStream) await new Promise(resolve => window.release = resolve)
    return {}
  }
`
const weather = `
  export const readCachedWeather = () => null
  export const gpsAvailable = () => true
  export const locateWithGps = () => { window.located = true }
  export const loadWeather = async () => {
    window.weatherLoads = (window.weatherLoads || 0) + 1
    if (window.failWeather) throw Error('模拟断网')
    return {
      validUntil: Date.now()+60000, place:window.located ? '上海市 · 浦东新区' : '上海',
      source:window.located ? 'gps' : 'ip',
      current:{temp:18,feels:17,humidity:50,wind:9,icon:'sun',text:'晴'},
      days:['今天','明天'].map((label,i) => ({
        label, dateLabel:i?'12/31 周四':'12/30 周三', text:i?'阵雨':'晴间多云', icon:i?'rain':'partly',
        min:i?8:10, max:i?16:19, feelsMin:9, feelsMax:18,
        rain:i?40:0, rainTimes:i?['07:00–09:00','14:00–16:00']:['今天余下时间预计无雨'],
        wind:10, trend:{diff:i?-3:2,vs:i?'今天':'昨天'},
        outfit:window.located && i
          ? {title:'毛衣配外套，暖和刚好',items:['外套','毛衣','长裤','运动鞋'],note:'早晚加衣'}
          : {title:'衬衫配薄外套，早晚不冷',items:['薄外套','衬衫','长裤','运动鞋'],note:'早晚加衣'}
      }))
    }
  }
`
const letters = ['2026-01-01', '2026-01-02'].map((date, i) => ({
  id: String(i + 1),
  text: '测试来信' + i,
  time: date + ' 12:00',
}))

async function room(t, mobile = true, firstVisit = false, reducedMotion = 'reduce') {
  const page = await browser.newPage({
    viewport: mobile ? { width: 390, height: 844 } : { width: 1440, height: 900 },
    isMobile: mobile,
    hasTouch: mobile,
    reducedMotion,
    serviceWorkers: 'block',
  })
  page.setDefaultTimeout(10000)
  page.setDefaultNavigationTimeout(45000)
  const errors = []
  page.on('pageerror', (e) => errors.push(e.message))
  t.after(async () => {
    await page.close()
    assert.deepEqual(errors, [])
  })
  await page.addInitScript(() => {
    window.framesReady = window.destroyed = window.queries = window.starts = window.teases = 0
    navigator.sendBeacon = () => false
    window.HMWebPlayer = class {
      constructor({ container }) {
        container.append(document.createElement('canvas'))
      }
      on(event, callback) {
        this[event] = callback
      }
      startHMLiveStream() {
        window.starts++
        this.updateOptions({ renderMode: 'mse' })
        const firstFrame = () => { window.framesReady++; this.stats({ vFramerate: 25 }) }
        if (window.holdFrame) window.releaseFrame = firstFrame
        else setTimeout(firstFrame, 15)
      }
      destroy() { window.destroyed++ }
      resizeView() {}
      screenshot() {
        return true
      }
      mute() {}
      unMute() {}
      setVolume() {}
    }
  })
  await page.route('**/*', (r) => {
    const { pathname, origin: host } = new URL(r.request().url())
    if (host !== origin || r.request().method() !== 'GET') return r.abort()
    if (pathname === '/src/api.ts') return r.fulfill({ contentType: 'text/javascript', body: api })
    if (pathname === '/src/weather.ts') return r.fulfill({ contentType: 'text/javascript', body: weather })
    if (pathname === '/messages.json') return r.fulfill({ json: { messages: letters } })
    return r.continue()
  })
  if (!firstVisit) {
    await page.addInitScript(() => {
      if (localStorage.getItem('shiqi-room-layout') === null) localStorage.setItem('shiqi-room-layout', 'seaside')
    })
  }
  await page.goto(origin, { waitUntil: 'domcontentloaded' })
  await page.waitForSelector(firstVisit ? '.site-header' : '.room-cover')
  const click = (selector) => page.locator(selector).click()
  const nav = (name) => click('.room-nav button[aria-label="' + name + '"]')
  const snap = async (name) => {
    if (process.env.ROOM_SHOTS) await page.screenshot({ path: process.env.ROOM_SHOTS + '/' + name + '.png' })
  }
  return { page, click, nav, snap }
}

for (const mobile of [true, false])
  test((mobile ? '手机' : '桌面') + '首次访问默认旧版，页头可切换到新版并记住选择', async (t) => {
    const { page, click, nav, snap } = await room(t, mobile, true)
    const entry = page.getByRole('button', { name: 'v2.0_UI_β', exact: true })
    assert.equal(await page.evaluate(() => localStorage.getItem('shiqi-room-layout')), null)
    for (const width of mobile ? [320, 390, 430] : [768, 1440]) {
      await page.setViewportSize({ width, height: mobile ? 844 : 900 })
      const beta = await entry.boundingBox()
      const cat = await page.locator('.page-cat').boundingBox()
      const settings = await page.locator('.settings-btn').boundingBox()
      assert.ok(beta.x >= settings.x + settings.width && beta.x + beta.width <= cat.x)
      assert.ok(beta.height >= 44 && beta.y < 50)
      await snap('entry-' + width)
    }
    const cafe = page.locator('.break-sheet')
    assert.equal(await cafe.isVisible(), false)
    await click('.break-trigger')
    await cafe.waitFor()
    await click('.sheet-close')
    await cafe.waitFor({ state: 'hidden' })
    await entry.click()
    await page.waitForSelector('.room-cover')
    assert.equal(await entry.count(), 0)
    await page.reload({ waitUntil: 'domcontentloaded' })
    await page.waitForSelector('.room-cover')
    await nav('设置')
    await click('.appearance')
    await entry.waitFor()
    assert.equal(await page.evaluate(() => localStorage.getItem('shiqi-room-layout')), 'classic')
  })

for (const classic of [true, false])
  test((classic ? '旧版' : '新版') + '播放器缓存可补齐、确认重下、取消和重试', async (t) => {
    const { page, click, nav, snap } = await room(t, true, classic)
    const id = classic ? 'classic' : 'seaside'
    await page.setViewportSize({ width: 320, height: 740 })
    const files = [{ name: 'worker.js', size: 2048 }, { name: 'mms-worker.js', size: 1 }]
    await page.route('**/player-assets.json?*', (route) =>
      route.fulfill({ json: { version: 'test', totalBytes: 2049, files } }),
    )
    const requests = []
    let fail = false
    let hold
    for (const file of files) {
      await page.route('**/' + file.name + '?*refresh=*', async route => {
        requests.push(file.name)
        if (hold) await hold
        if (fail) return route.abort()
        return route.fulfill({ body: 'x'.repeat(file.size) })
      })
    }
    if (classic) await click('.settings-btn')
    else await nav('设置')
    const row = page.locator('.player-cache')
    const action = name => row.getByRole('button', { name, exact: true })
    const cacheEntry = () => page.evaluate(async () => (await (await caches.open('shiqi-cat-room-player-test')).match('/worker.js')).text())
    const check = async state => {
      await row.evaluate(el => el.scrollIntoView({ block: 'nearest' }))
      if (!classic) {
        const box = await row.boundingBox()
        assert.ok(box.y + box.height <= (await page.locator('.room-nav').boundingBox()).y)
      }
      assert.ok(await row.evaluate(el => el.scrollWidth <= el.clientWidth))
      assert.ok((await row.locator('.pc-action').boundingBox()).height >= 44)
      await snap(id + '-' + state)
    }
    await action('下载全部').waitFor()
    if (classic) assert.match(await row.innerText(), /播放器缓存/)
    else assert.equal(await page.locator('.preferences > section:last-child h3').innerText(), '播放器组件')
    await check('empty')
    await page.evaluate(async () => {
      const cache = await caches.open('shiqi-cat-room-player-test')
      await cache.put('/worker.js', new Response('old'))
    })
    await row.getByText(/99%/).waitFor()
    await check('partial')
    const sheet = page.getByRole('dialog', { name: '重新下载播放器组件？' })
    await action('重新下载').click()
    await sheet.getByText(/约 2 KB/).waitFor()
    await snap(id + '-confirm')
    await page.goBack()
    await sheet.waitFor({ state: 'detached' })
    assert.equal(requests.length, 0)
    await action('补全缓存').click()
    const complete = row.getByText('播放器组件已全部缓存。若遇到黑屏或加载异常，可尝试重新下载。')
    await complete.waitFor()
    assert.deepEqual(requests, ['mms-worker.js'])
    assert.equal(await cacheEntry(), 'old')
    assert.equal(await row.getByRole('progressbar').getAttribute('aria-valuenow'), '100')
    await check('full')
    await page.setViewportSize({ width: 390, height: 844 })
    await check('full390')
    const replace = async name => {
      await action(name).click()
      await sheet.getByRole('button', { name: '确认下载' }).click()
      await sheet.waitFor({ state: 'detached' })
    }
    let resume
    hold = new Promise(r => { resume = r })
    await replace('重新下载')
    await row.getByText('下载中 0%').waitFor()
    await check('busy')
    await action('取消').click()
    resume()
    hold = null
    await complete.waitFor()
    assert.equal(await cacheEntry(), 'old')
    fail = true
    await replace('重新下载')
    await action('重试').waitFor()
    assert.match(await row.innerText(), /已保留本地缓存/)
    assert.equal(await row.getByRole('progressbar').getAttribute('aria-valuenow'), '100')
    await check('retry')
    assert.equal(await cacheEntry(), 'old')
    fail = false
    await replace('重试')
    await complete.waitFor()
    assert.equal(await cacheEntry(), 'x'.repeat(2048))
    assert.deepEqual(requests.slice(-2), ['worker.js', 'mms-worker.js'])
  })

test('手机主导航、返回键、信件翻页和设置', async (t) => {
  const { page, click, nav, snap } = await room(t)
  for (const [width, height] of [
    [320, 650],
    [540, 920],
    [844, 390],
    [390, 844],
  ]) {
    await page.setViewportSize({ width, height })
    await page.waitForSelector('.room-nav [aria-label="看猫"]')
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth))
    await snap('phone' + width)
  }
  assert.equal(await page.locator('.opening').count(), 0)
  assert.equal(await page.locator('.room-title').textContent(), '有猫在，一切都好。')
  assert.equal(await page.locator('.cover-wand').innerText(), '逗猫')
  await click('.brand-cat')
  await page.waitForSelector('.surprise-scene')
  await page.goBack()
  await page.waitForSelector('.surprise-scene', { state: 'detached' })
  await nav('小剧场')
  await page.waitForSelector('.show-grid')
  assert.equal(await page.locator('.room-tab > header button').count(), 0)
  assert.equal(await page.locator('.playhouse .notice').textContent(), '每次表演猫猫都能感知到喔～')
  await snap('theater')
  await page.setViewportSize({ width: 844, height: 390 })
  await snap('theater-wide')
  const barTop = (await page.locator('.room-nav').boundingBox()).y
  for (const selector of ['.playhouse', '.show-grid']) {
    const box = await page.locator(selector).boundingBox()
    assert.ok(box.y + box.height < barTop, '手机横屏时舞台和选项要避开底栏')
  }
  await page.setViewportSize({ width: 390, height: 844 })
  await page.locator('.show-grid button').nth(4).click()
  await page.waitForSelector('.actors [data-scene=grape]')
  await snap('grape')
  assert.equal(await page.evaluate(() => localStorage.getItem('cat-theater-choice')), 'random')
  await nav('信箱')
  await page.getByText('测试来信1').waitFor()
  assert.equal(await page.locator('.room-tab > header button').count(), 0)
  await click('[aria-label="上一个有信的日期"]')
  await page.getByText('测试来信0').waitFor()
  await snap('mail')
  await nav('设置')
  assert.equal(await page.locator('.room-tab > header button').count(), 0)
  await snap('settings')
  assert.ok(
    (await page.locator('.open-about').boundingBox()).y + 46 < (await page.locator('.room-nav').boundingBox()).y,
  )
  const choice = page.locator('.preferences .choice')
  const home = page.getByRole('switch', { name: '首页小剧场' })
  const dogs = page.getByRole('switch', { name: '狗狗来访' })
  const snow = page.getByRole('switch', { name: '冬日雪景' })
  const checkDefaults = async () => {
    for (const toggle of [home, dogs, snow]) assert.equal(await toggle.isChecked(), false)
    assert.equal(await choice.count(), 0)
    assert.equal(await page.locator('.companion').isVisible(), false)
    assert.equal(await page.locator('.dog-intruder').isVisible(), false)
  }
  await checkDefaults()
  await click('.outfit button')
  await page.waitForSelector('.outfit-preview')
  assert.equal(await home.isChecked(), false)
  await click('.outfit button')
  await dogs.click()
  assert.equal(await choice.count(), 2)
  assert.equal(await home.isChecked(), false)
  await home.click()
  await snap('settings-expanded')
  await choice.first().click()
  await snap('choices')
  await page.getByRole('button', { name: '葡萄味', exact: true }).click()
  assert.equal(await page.evaluate(() => localStorage.getItem('cat-theater-choice')), 'grape')
  await choice.nth(1).click()
  await page.getByRole('button', { name: '奶油垂耳狗', exact: true }).click()
  assert.equal(await page.evaluate(() => localStorage.getItem('dog-choice')), 'cream')
  await choice.last().click()
  await page.getByRole('button', { name: '30 秒' }).click()
  await click('[role=switch][aria-label="狗狗来访"]')
  assert.equal(await choice.count(), 1)
  await home.click()
  assert.equal(await choice.count(), 0)
  await home.click()
  await click('[role=switch][aria-label="狗狗来访"]')
  assert.match(await choice.last().innerText(), /30 秒/)
  await home.click()
  assert.equal(await dogs.isChecked(), true)
  assert.equal(await choice.count(), 2)
  assert.equal(await page.locator('.dog-intruder').isVisible(), true)
  await home.click()
  await snow.click()
  await click('.reset-room')
  await snap('confirm')
  await page.goBack()
  await page.waitForSelector('.settings-sheet', { state: 'detached' })
  assert.match(await choice.last().innerText(), /30 秒/)
  await click('.reset-room')
  await click('.confirm-reset')
  await checkDefaults()
  assert.equal(await page.evaluate(() => localStorage.getItem('dog-respawn-interval')), '0')
  assert.equal(await page.evaluate(() => localStorage.getItem('cat-theater-choice')), 'random')
  await click('.open-about')
  await page.getByText('更新日志').waitFor()
  await snap('about')
  assert.equal(await page.locator('header.nested h2').innerText(), '关于')
  const entries = page.locator('.about-project li')
  const latest = entries.first()
  assert.equal(await latest.locator('strong').innerText(), 'v2.0.2 · 摸摸小猫，看看海')
  assert.match(await latest.innerText(), /小爱心.*方框.*海景.*猫咖小憩.*连接直播.*按需加载.*全屏.*3 秒.*唤回/s)
  assert.equal(await entries.nth(1).locator('strong').innerText(), 'v2.0.1 · 优化播放体验')
  assert.match(await entries.nth(1).innerText(), /兼容模式.*重连.*播放器组件.*重新下载/s)
  const redesign = entries.filter({ hasText: '风格焕新' })
  assert.equal(
    await redesign.locator('p').innerText(),
    '超万行代码变更，逗猫室步入 2.0 时代～UI/UX和交互体验全面焕新！电脑端和手机端完全独立的布局。希望十七能喜欢，希望十七能多来逗猫！',
  )
  assert.equal(
    await page.locator('.letter p').textContent(),
    '从一段直播开始，隔着屏幕，十七也能陪猫猫一起晒太阳，等他喝水、睡觉、伸懒腰；希望十七能在陪猫、逗猫时忘却一切其他烦恼；祝愿十七一直开心～',
  )
  const back = await page.locator('header.nested button').boundingBox()
  const icon = await page.locator('header.nested button svg').boundingBox()
  for (const [axis, size] of [
    ['x', 'width'],
    ['y', 'height'],
  ]) {
    assert.ok(Math.abs(back[axis] + back[size] / 2 - icon[axis] - icon[size] / 2) < 1)
  }
  await page.setViewportSize({ width: 320, height: 650 })
  await snap('about320')
  await page.setViewportSize({ width: 390, height: 844 })
  assert.equal(await redesign.locator('strong').innerText(), '风格焕新')
  await page.locator('.about-project li').last().scrollIntoViewIfNeeded()
  assert.ok((await page.locator('header.nested button').boundingBox()).y >= 0)
  await page.goBack()
  await page.waitForSelector('.room-tab .preferences')
  await page.setViewportSize({ width: 960, height: 720 })
  await page.waitForSelector('.ui-modal .preferences')
  assert.ok(await page.locator('.ui-modal-header [aria-label="关闭"]').isVisible())
  await dogs.click()
  await choice.first().click()
  await page.keyboard.press('Escape')
  await page.waitForSelector('.settings-sheet', { state: 'detached' })
  await click('.open-about')
  await page.waitForSelector('.about-project')
  await snap('desktop-about')
  const history = page.locator('.about-project .history ol')
  const story = page.locator('.about-project .story')
  const storyBox = await story.boundingBox()
  assert.ok(storyBox.x + storyBox.width < (await history.boundingBox()).x)
  await history.focus()
  await page.keyboard.press('End')
  await page.waitForFunction(() => {
    const log = document.querySelector('.about-project .history ol')
    return log.scrollTop > 0 && log.scrollTop + log.clientHeight >= log.scrollHeight - 1
  })
  assert.deepEqual(await story.boundingBox(), storyBox)
  assert.equal(await page.locator('.ui-modal').evaluate((el) => el.scrollHeight - el.clientHeight), 0)
  await click('header.nested button')
  await page.setViewportSize({ width: 390, height: 844 })
  await page.waitForSelector('.room-tab .preferences')
  await nav('信箱')
  await page.getByText('测试来信1').waitFor()
  await page.goBack()
  await page.waitForSelector('.room-tab', { state: 'detached' })
  assert.equal(await page.evaluate(() => window.queries), 0)
  await nav('小剧场')
  await page.locator('.show-grid button').nth(1).click()
  await click('.room-tab .room-action')
  await page.waitForSelector('.playing .actors [data-scene=pet]')
  await page.waitForSelector('.program .room-action:enabled')
  await page.locator('.show-grid button').nth(2).click()
  await click('.room-tab .room-action')
  await page.waitForSelector('.playing .actors [data-scene=nuzzle]')
  await nav('看猫')
  await page.waitForSelector('.companion [data-scene=nuzzle]', { state: 'detached' })
  assert.equal(await page.locator('.companion').isVisible(), false)
  assert.equal(await page.evaluate(() => localStorage.getItem('cat-theater-enabled')), null)
  assert.equal(await page.evaluate(() => localStorage.getItem('cat-theater-choice')), 'nuzzle')
})

test('只开启狗狗时能保存选择、点击来访并在关闭首页小猫后继续互动', async (t) => {
  const { page, nav, click, snap } = await room(t)
  await nav('设置')
  await click('[role=switch][aria-label="狗狗来访"]')
  await page.locator('.preferences .choice').first().click()
  await page.getByRole('button', { name: '奶油垂耳狗', exact: true }).click()
  await page.reload({ waitUntil: 'domcontentloaded' })
  await page.waitForSelector('.dog-intruder[data-dog-style=cream]')
  assert.equal(await page.locator('.companion').isVisible(), false)
  await snap('dog-only')
  await click('.dog-intruder')
  await page.waitForSelector('.dog-show.walk')
  assert.ok((await page.locator('.walk-actors > g').first().boundingBox()).width > 0)
  await page.waitForSelector('.dog-show', { state: 'detached', timeout: 12000 })
  await nav('设置')
  await click('[role=switch][aria-label="首页小剧场"]')
  assert.equal(await page.locator('.companion').isVisible(), true)
  await page.locator('.preferences .choice').nth(1).click()
  await page.getByRole('button', { name: '西卡船长' }).click()
  await click('[role=switch][aria-label="首页小剧场"]')
  await nav('看猫')
  await click('.dog-intruder[data-dog-style=collie]')
  await page.waitForSelector('.collie-show')
  assert.equal(await page.locator('.companion').isVisible(), false)
})

test('桌面气象请求失败可重试，重新定位后两天的穿搭分别更新', async (t) => {
  const { page, click, snap } = await room(t, false)
  await page.evaluate(() => { window.failWeather = true })
  await page.locator('.activity').nth(1).click()
  const dialog = page.getByRole('dialog', { name: '猫爪气象' })
  const retry = dialog.getByRole('button', { name: '再试一次' })
  await retry.waitFor()
  await page.evaluate(() => { window.failWeather = false })
  await retry.click()
  await dialog.getByRole('button', { name: '用 GPS 精确定位' }).click()
  await dialog.getByText('已用 GPS 精确定位').waitFor()
  assert.equal(await dialog.locator('.place').innerText(), '上海市 · 浦东新区')
  assert.deepEqual(await dialog.locator('th').allInnerTexts(), ['今天 12/30 周三', '明天 12/31 周四'])
  assert.deepEqual(await dialog.locator('.wardrobe strong').allInnerTexts(), [
    '衬衫配薄外套，早晚不冷',
    '毛衣配外套，暖和刚好',
  ])
  await snap('forecast-desktop')
  await click('.ui-modal-header button')
})

test('旧版气象保留原有两日卡片', async (t) => {
  const { page, click } = await room(t, true, true)
  await click('.break-trigger')
  await page.getByRole('button', { name: '猫爪气象', exact: true }).click()
  await page.waitForSelector('.wx .day-card')
  assert.deepEqual(await page.locator('.wx .day-card:visible h3').allInnerTexts(), ['今天', '明天'])
  assert.equal(await page.locator('.weather-sheet').count(), 0)
})

test('活动入口、签文打卡、今明天气对照、树洞草稿、小游戏', async (t) => {
  const { page, click, snap } = await room(t)
  const activity = (i) => page.locator('.activity').nth(i).click()
  const close = async () => {
    await click('.ui-modal-header button')
    await page.waitForFunction(() => !history.state?.roomLayer)
  }
  const captions = () => page.locator('.activity small').allTextContents()
  assert.deepEqual(await captions(), ['抽一支今日签', '天气与穿搭建议', '写下你的心事', '和小猫玩一会儿'])
  await activity(0)
  await click('.daily-ticket .room-action')
  assert.equal((await captions())[0], '已抽签 · 待打卡')
  await click('.daily-task')
  assert.equal((await captions())[0], '今日已打卡')
  await snap('fortune')
  await close()
  await activity(0)
  await page.waitForSelector('.daily-task[aria-pressed=true]')
  await close()
  await activity(1)
  const forecast = page.getByRole('table', { name: '今明天气与穿搭' })
  await forecast.waitFor()
  assert.equal(await forecast.getByRole('columnheader').count(), 2)
  assert.equal(await page.locator('.weather-sheet [role=tab],.forecast-picker').count(), 0)
  assert.deepEqual(await forecast.locator('.range:visible').allInnerTexts(), ['10°–19°', '8°–16°'])
  assert.match(await forecast.innerText(), /今天余下时间预计无雨/)
  assert.match(await forecast.innerText(), /07:00–09:00/)
  assert.equal(await forecast.locator('ul').count(), 1)
  assert.match(await forecast.locator('.advice').last().innerText(), /明天.*备把伞/)
  for (const width of [320, 390]) {
    await page.setViewportSize({ width, height: 700 })
    const [today, tomorrow] = await forecast.locator('.rain').evaluateAll((cells) =>
      cells.map((cell) => cell.getBoundingClientRect().toJSON()),
    )
    assert.equal(today.y, tomorrow.y)
    assert.ok(today.x >= 0 && tomorrow.right <= width && tomorrow.bottom <= 700)
    assert.ok(await page.locator('.ui-modal').evaluate((el) => el.scrollWidth <= el.clientWidth))
  }
  await page.setViewportSize({ width: 390, height: 844 })
  await snap('forecast')
  await close()
  assert.equal((await captions())[1], '18°C · 晴')
  await activity(2)
  const hollow = page.locator('.hollow-shell')
  assert.doesNotMatch(await hollow.innerText(), /企业微信|企微/)
  assert.match(await hollow.innerText(), /设备和网络信息/)
  await page.fill('textarea', '仅用于本地测试')
  assert.equal(await hollow.locator('.draft-status').innerText(), '文字已存本机')
  await snap('tree')
  await close()
  assert.equal((await captions())[2], '有一份草稿')
  await activity(2)
  assert.equal(await page.inputValue('textarea'), '仅用于本地测试')
  await click('.hollow-btn.primary')
  await page.waitForSelector('.hollow-helper.is-error')
  assert.equal(await page.inputValue('textarea'), '仅用于本地测试')
  await page.evaluate(() => (navigator.sendBeacon = () => true))
  await click('.hollow-btn.primary')
  await page.waitForSelector('.hollow-success')
  assert.doesNotMatch(await hollow.innerText(), /企业微信|企微/)
  assert.match(await hollow.innerText(), /无法确认是否送达/)
  assert.equal(await page.evaluate(() => localStorage.getItem('office-tree-draft')), null)
  await close()
  assert.equal((await captions())[2], '写下你的心事')
  await activity(3)
  await page.waitForSelector('.cat-play-overlay')
  await page.goBack()
  await page.waitForSelector('.cat-play-overlay', { state: 'hidden' })
  assert.equal((await captions())[3], '继续上次的游戏')
  await snap('captions')
})

test('动画并行取流，慢下载、连接和首帧各有提示，缓存命中不闪提示', async (t) => {
  const { page, click, snap } = await room(t)
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.evaluate(() => {
    window.Player = window.HMWebPlayer
    delete window.HMWebPlayer
    window.holdStream = window.holdFrame = true
  })
  let requests = 0
  const gate = Promise.withResolvers()
  await page.route('**/hmwebplayer.js', async route => {
    requests++
    await gate.promise
    await route.fulfill({ contentType: 'text/javascript', body: 'window.HMWebPlayer = window.Player' })
  })
  const download = page.waitForRequest('**/hmwebplayer.js')
  await click('.cover-wand')
  await download
  assert.ok(await page.locator('.waking').isVisible())
  assert.equal(await page.evaluate(() => window.queries), 1)
  await page.waitForFunction(() => !!window.release)
  const progress = page.locator('.player-progress')
  assert.equal(await progress.count(), 0)
  await progress.waitFor()
  await page.getByText('正在准备播放器…').waitFor()
  assert.doesNotMatch(await page.locator('.connection-info').innerText(), /%/)
  await snap('preparing')
  gate.resolve()
  await progress.waitFor({ state: 'detached' })
  await page.getByText(/正在连接猫猫|正在连接小熊/).waitFor()
  await page.evaluate(() => window.release())
  await page.getByText(/马上就能看到/).waitFor()
  await page.getByText(/加载比平时久/).waitFor()
  await page.evaluate(() => window.releaseFrame())
  await page.waitForSelector('.stage.live')
  assert.equal(await page.locator('.connection-info').count(), 0)
  await click('.stop-stream')
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.evaluate(() => { window.release = null })
  await click('.cover-wand')
  await page.waitForFunction(() => !!window.release)
  await page.waitForTimeout(1100)
  assert.equal(await progress.count(), 0)
  assert.equal(requests, 1)
  await click('.cancel-stream')
  await page.evaluate(() => window.release())
  await page.waitForSelector('.cover-wand')
  assert.equal(await page.evaluate(() => window.starts), 1)
})

test('组件加载失败可直接重试，旧版预热也提示下载', async (t) => {
  const { page, click, snap } = await room(t, true, true)
  await page.evaluate(() => {
    window.Player = window.HMWebPlayer
    delete window.HMWebPlayer
  })
  const gate = Promise.withResolvers()
  let requests = 0
  await page.route('**/hmwebplayer.js', async route => {
    if (++requests === 1) {
      await gate.promise
      return route.abort()
    }
    return route.fulfill({ contentType: 'text/javascript', body: 'window.HMWebPlayer = window.Player' })
  })
  await page.waitForSelector('.waiting-copy .player-progress')
  await snap('classicPreparing')
  await page.setViewportSize({ width: 320, height: 640 })
  // 随机来访的小狗即使落在窗口中间也不能挡住加载说明或重试。
  await page.locator('.dog-intruder').evaluate(dog => {
    Object.assign(dog.style, { visibility: 'visible', left: '60px', top: '150px' })
  })
  await snap('classicPreparing320')
  gate.resolve()
  await page.getByText(/播放器组件加载失败/).waitFor()
  await snap('classicRetry320')
  await click('.play-btn')
  await page.getByText('开始逗猫', { exact: true }).waitFor()
  await page.locator('.dog-intruder').evaluate(dog => { dog.style.top = '420px' })
  assert.equal(requests, 2)
  await click('.play-btn')
  await page.waitForSelector('.stage.live')
  assert.equal(await page.evaluate(() => window.starts), 1)
})

for (const mobile of [true, false])
  test((mobile ? '手机' : '桌面') + '连接取消、重试、界面切换、清晰度、逗猫和小窗', async (t) => {
    const { page, click, nav, snap } = await room(t, mobile)
    const start = () => click('.start-stream')
    const live = () => page.waitForSelector('.stage.live')
    await page.evaluate(() => (window.holdStream = true))
    await start()
    await page.waitForFunction(() => !!window.release)
    await click('.cancel-stream')
    await page.evaluate(() => {
      window.release()
      window.holdStream = false
      window.failStream = true
    })
    await start()
    await page.getByText('模拟断网').waitFor()
    assert.equal(await page.evaluate(() => window.starts), 0)
    await page.evaluate(() => (window.failStream = false))
    await start()
    await live()
    assert.equal(await page.locator('.stream-overlay').getByText(/直播中|播放中/).count(), 0)
    for (const [width, height] of mobile ? [[320, 640], [430, 920], [844, 390], [390, 844]] : [[768, 900], [1440, 900]]) {
      await page.setViewportSize({ width, height })
      const stop = await page.locator('.stream-tools.docked .stop-stream').boundingBox()
      const stage = await page.locator('.stage.live').boundingBox()
      assert.ok(stop.y >= stage.y + stage.height - 1 && stop.x + stop.width <= width, JSON.stringify({ width, stage, stop }))
      const full = await page.getByRole('button', { name: '全屏', exact: true }).boundingBox()
      assert.ok(Math.abs(stop.y - full.y) < 1 && stop.x >= full.x + full.width, '关闭图标应在全屏右侧的同一排')
      assert.equal(stop.width, 44)
      assert.ok(stop.height >= 44)
      assert.equal(await page.locator('.stop-stream').innerText(), '')
      if (width === 320 || width === 844) await snap('controls-' + width)
    }
    await snap(mobile ? 'live' : 'desktopLive')
    await nav('设置')
    await click('.appearance')
    await page.waitForSelector('.stage.live canvas')
    await click('.settings-btn')
    await click('.to-seaside')
    await live()
    assert.equal(await page.evaluate(() => window.starts), 1)
    await click('.stream-tools button:first-child')
    await click('[aria-label="截图"]')
    await page.getByText(/截图已保存/).waitFor()
    await click('.wand-button')
    await page.waitForSelector('.live-wand .wand-bell')
    assert.equal(
      await page.locator('.live-wand .dance').evaluate((el) => getComputedStyle(el).animationName),
      'none',
    )
    assert.equal(await page.locator('.wand-button').isDisabled(), true)
    assert.equal(await page.evaluate(() => window.teases), 1)
    await click('.stream-tools button[title^="切换"]')
    await live()
    assert.equal(await page.evaluate(() => window.starts), 2)
    if (mobile) {
      await click('[aria-label="全屏"]')
      await page.waitForSelector('.stage.pseudo .stream-tools .stop-stream')
      await page.goBack()
      await page.waitForSelector('.stage.pseudo', { state: 'detached' })
    } else {
      await nav('设置')
      await page.waitForSelector('.ui-modal .preferences')
      await page.keyboard.press('Escape')
    }
    await click('[aria-label="悬浮窗观看"]')
    await page.waitForSelector('.stage.mini .stream-tools .stop-stream')
    await snap(mobile ? 'mini' : 'desktopMini')
    if (mobile) {
      const mini = await page.locator('.stage.mini').boundingBox()
      const bar = await page.locator('.room-nav').boundingBox()
      assert.ok(mini.y + mini.height < bar.y, '页面小窗须避开导航')
    }
    await click('.restore-player')
    await click('.stop-stream')
    await page.waitForSelector('.room-cover')
    await nav('设置')
    await click('.appearance')
    await page.waitForSelector('.settings-btn')
    await page.reload({ waitUntil: 'domcontentloaded' })
    await page.waitForSelector('.settings-btn')
    await page.waitForSelector('.play-btn:enabled')
    await snap(mobile ? 'classic' : 'desktopClassic')
    assert.equal(await page.evaluate(() => window.starts), 1)
    await page.waitForSelector('.companion')
    await page.waitForSelector('.dog-intruder')
    await click('.settings-btn')
    assert.equal(await page.getByRole('switch', { name: '首页小剧场开关' }).isChecked(), true)
    await click('.reset-room')
    await click('.dismiss-reset')
    await click('.open-about')
    await page.getByText('设计初衷').waitFor()
    assert.equal(await page.locator('header.nested h2').innerText(), '关于')
    if (mobile) await page.goBack()
    else await click('header.nested button')
    await click('.to-seaside')
    await page.waitForSelector('.room-cover')
    assert.equal(await page.locator('.companion').isVisible(), false)
    assert.equal(await page.locator('.dog-intruder').isVisible(), false)
  })

test('手机滑页、拖动底栏、切页取消取流，双击只启动一次', async (t) => {
  const { page, nav, click, snap } = await room(t)
  const client = await page.context().newCDPSession(page)
  async function swipe(x1, x2, y) {
    const touch = (type, x) =>
      client.send('Input.dispatchTouchEvent', { type, touchPoints: x === undefined ? [] : [{ x, y }] })
    await touch('touchStart', x1)
    for (let i = 1; i <= 7; i++) await touch('touchMove', x1 + ((x2 - x1) * i) / 7)
    await touch('touchEnd')
  }
  const active = (name) => page.waitForSelector('.room-nav [aria-current][aria-label="' + name + '"]')
  await swipe(280, 80, 250)
  await active('小剧场')
  await swipe(260, 80, 485)
  await active('信箱')
  await swipe(65, 86, 485)
  await active('信箱')
  await swipe(235, 328, 799)
  await active('设置')
  await swipe(320, 62, 799)
  await active('看猫')
  assert.equal(await page.locator('.room-tab').count(), 0)
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  // 扫过边界后松手时回移几像素，或斜着滑出底栏，均应停在已选中的页。
  async function dragBar(points) {
    for (const [i, [x, y]] of points.entries()) {
      await client.send('Input.dispatchTouchEvent', {
        type: i === 0 ? 'touchStart' : 'touchMove',
        touchPoints: [{ x, y }],
      })
    }
    await client.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] })
  }
  await dragBar([[66, 795], [85, 796], [112, 795], [119, 795], [107, 795]])
  await active('小剧场')
  await dragBar([[149, 795], [163, 808], [191, 817], [222, 824], [236, 834]])
  await active('信箱')
  await dragBar([[236, 795], [280, 795], [322, 795], [237, 795]])
  await active('信箱')
  await swipe(236, 66, 795)
  await active('看猫')
  await page.waitForTimeout(520)
  await active('看猫')
  await page.evaluate(() => { window.holdStream = true })
  await click('.cover-wand')
  await page.waitForFunction(() => !!window.release)
  await nav('设置')
  await page.waitForSelector('.waking', { state: 'detached' })
  assert.equal(await page.evaluate(() => window.streamSignal.aborted), true)
  await page.evaluate(() => { window.release(); window.holdStream = false })
  await nav('看猫')
  await page.locator('.cover-wand').dblclick()
  await page.waitForSelector('.waking')
  await page.waitForFunction(() => window.starts === 1)
  assert.equal(await page.evaluate(() => window.queries), 2)
  assert.equal(await page.locator('.stage.live').count(), 0)
  await page.waitForTimeout(350)
  await snap('awake')
  await page.waitForSelector('.stage.live')
  assert.deepEqual(await page.evaluate(() => [window.starts, window.queries, window.teases]), [1, 2, 0])
})

test('新版逗猫时爪尖拍到羽毛，横竖屏和桌面在同一拍对齐', async (t) => {
  const { page, snap } = await room(t)
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  const now = Date.now()
  await page.clock.install({ time: now })
  await page.clock.pauseAt(now + 1000)
  await page.locator('.cover-wand').evaluate((button) => button.click())
  await page.clock.runFor(1024)
  for (const [width, height] of [
    [390, 844],
    [320, 640],
    [844, 390],
    [1440, 900],
  ]) {
    await page.setViewportSize({ width, height })
    // ResizeObserver uses the rendering loop even when the test clock is paused.
    await page.evaluate(
      () =>
        new Promise((resolve) => {
          const observer = new ResizeObserver(() => {
            observer.disconnect()
            resolve()
          })
          observer.observe(document.querySelector('.room-cover'))
        }),
    )
    assert.ok(
      await page.evaluate(() => {
        const bell = document.querySelector('.wand-bell').getBoundingClientRect()
        const toes = document.querySelector('.reach path:last-child').getBoundingClientRect()
        return (
          document.querySelector('.tap-ink') &&
          Math.abs(bell.x - toes.x) < bell.width &&
          Math.abs(bell.y - toes.y) < bell.height * 1.7
        )
      }),
      '爪尖与铃铛应在同一位置，宽度 ' + width,
    )
    await snap('contact-' + width)
  }
  assert.deepEqual(await page.evaluate(() => [window.starts, window.queries, window.teases]), [1, 1, 0])
  assert.equal(await page.locator('.stage.live').count(), 0)
  await page.clock.runFor(1200)
  assert.deepEqual(await page.evaluate(() => [window.starts, window.queries, window.teases]), [1, 1, 0])
})

test('首次切换新版显示开场，首页伸懒腰时仍能直接逗猫', async (t) => {
  const { page, snap } = await room(t, true, true, 'no-preference')
  const now = Date.now()
  await page.clock.install({ time: now })
  await page.clock.pauseAt(now + 1000)
  await page.locator('.beta-entry').evaluate((button) => button.click())
  await page.waitForSelector('.opening')
  assert.ok(await page.evaluate(() => document.getAnimations().some((a) => a.animationName === 'room-unfold')))
  const paw = page.locator('.reach path:last-child')
  const start = await paw.getAttribute('transform')
  await page.clock.runFor(3000)
  assert.equal(await page.locator('.opening').count(), 0)
  await page.clock.runFor(6000)
  assert.equal(await page.locator('.yawn').count(), 1)
  assert.notEqual(await paw.getAttribute('transform'), start)
  await snap('stretch')
  const queries = await page.evaluate(() => window.queries)
  await page.locator('.cover-wand').evaluate((button) => button.click())
  await page.clock.runFor(320)
  assert.equal(await page.locator('.yawn').count(), 0)
  assert.equal(await page.locator('.waking').count(), 1)
  assert.equal(await page.evaluate(() => window.queries), queries + 1)
  await page.clock.runFor(1800)
  assert.equal(await page.locator('.stage.live').count(), 1)
  assert.equal(await page.evaluate(() => window.teases), 0)
})

test('新版每次刷新都播放开场，分栏和风格切换不重播', async (t) => {
  const { page, nav, click } = await room(t, true, false, 'no-preference')
  for (let i = 0; i < 2; i++) {
    assert.equal(await page.locator('.opening').count(), 1)
    await page.mouse.click(200, 200)
    assert.equal(await page.locator('.opening').count(), 0)
    await nav('信箱')
    await nav('看猫')
    assert.equal(await page.locator('.opening').count(), 0)
    await page.reload({ waitUntil: 'domcontentloaded' })
    await page.waitForSelector('.room-cover')
  }
  assert.equal(await page.locator('.opening').count(), 1)
  await page.keyboard.press('ArrowRight')
  await nav('设置')
  await click('.appearance')
  await click('.beta-entry')
  await page.waitForSelector('.room-cover')
  assert.equal(await page.locator('.opening').count(), 0)
})

test('旧版已保存的陪伴和装扮选项只在第一次进入新版时重置', async (t) => {
  const { page, nav, click } = await room(t, false, true)
  await page.evaluate(() => {
    const saved = {
      'cat-theater-enabled': '1',
      'dog-visits-enabled': '1',
      'winter-snow-enabled': '1',
      'holiday-theme-enabled': '0',
      'cat-theater-choice': 'grape',
      'dog-choice': 'cream',
      'dog-respawn-interval': '30000',
    }
    for (const [key, value] of Object.entries(saved)) localStorage.setItem(key, value)
  })
  await page.reload({ waitUntil: 'domcontentloaded' })
  await click('.settings-btn')
  assert.ok(await page.getByRole('switch', { name: '首页小剧场开关' }).isChecked())
  assert.equal(await page.evaluate(() => localStorage.getItem('cat-theater-choice')), 'grape')
  await click('.to-seaside')
  await nav('设置')
  const values = () =>
    page.locator('.preferences').evaluate(panel =>
      Array.from(panel.querySelectorAll('[role=switch]'), el => el.getAttribute('aria-checked')),
    )
  assert.deepEqual(await values(), ['false', 'false', 'false', 'true'])
  assert.deepEqual(
    await page.evaluate(() =>
      ['cat-theater-choice', 'dog-choice', 'dog-respawn-interval'].map((k) => localStorage.getItem(k)),
    ),
    ['random', 'random', '0'],
  )
  await click('[role=switch][aria-label="狗狗来访"]')
  await click('[role=switch][aria-label="节日限定"]')
  await click('.appearance')
  await click('.beta-entry')
  await nav('设置')
  assert.deepEqual(await values(), ['false', 'true', 'false', 'false'])
  await page.reload({ waitUntil: 'domcontentloaded' })
  await nav('设置')
  assert.deepEqual(await values(), ['false', 'true', 'false', 'false'])
})

test('本地时间切换四种窗景，跨日更新猫签，缓存到期不主动定位', async (t) => {
  const { page, click, snap } = await room(t)
  const setHour = async (hour, day = 8) => {
    const time = await page.evaluate(([hour, day]) => new Date(2026, 8, day, hour).getTime(), [hour, day])
    await page.clock.setFixedTime(time)
    await page.evaluate(() => document.dispatchEvent(new Event('visibilitychange')))
  }
  for (const [hour, period] of [[5, 'dawn'], [8, 'day'], [17, 'dusk'], [19, 'night']]) {
    await setHour(hour)
    await page.waitForSelector('.coast[data-period="' + period + '"]')
    await snap('coast-' + period)
    await page.setViewportSize({ width: 1440, height: 900 })
    await snap('coast-wide-' + period)
    await page.setViewportSize({ width: 390, height: 844 })
  }
  assert.equal(await page.evaluate(() => window.weatherLoads || 0), 0)
  await click('.activity:nth-child(1)')
  await click('.daily-ticket .room-action')
  await click('.daily-task')
  await click('.ui-modal-header button')
  await page.waitForFunction(() => !history.state?.roomLayer)
  await click('.activity:nth-child(2)')
  await page.waitForSelector('.weather-sheet table.forecast')
  await click('.ui-modal-header button')
  await page.waitForFunction(() => !history.state?.roomLayer)
  await setHour(0, 9)
  assert.deepEqual((await page.locator('.activity small').allTextContents()).slice(0, 2), ['抽一支今日签', '天气与穿搭建议'])
  assert.equal(await page.evaluate(() => window.weatherLoads), 1)
  assert.equal(await page.locator('.room-caption time').innerText(), '2026.09.09  WED')
})

test('动画期间首帧就绪仍可取消，返回首页不残留播放器', async t => {
  const { page, click, nav } = await room(t)
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await click('.cover-wand')
  await page.waitForFunction(() => window.framesReady === 1)
  assert.equal(await page.locator('.waking').count(), 1)
  await nav('信箱')
  await page.waitForFunction(() => window.destroyed === 1)
  await nav('看猫')
  await page.waitForSelector('.cover-wand')
  assert.equal(await page.locator('.video canvas').count(), 0)
  assert.equal(await page.evaluate(() => window.teases), 0)
})

test('旧版预热取流尚未返回时，切到新版可立刻重新连接', async t => {
  const { page, click } = await room(t, true, true)
  await page.evaluate(() => { window.holdStream = true })
  await page.waitForFunction(() => !!window.release)
  await page.evaluate(() => {
    window.oldSignal = window.streamSignal
    window.holdStream = false
  })
  await click('.beta-entry')
  await click('.cover-wand')
  await page.waitForSelector('.stage.live')
  assert.equal(await page.evaluate(() => window.oldSignal.aborted), true)
  await page.evaluate(() => window.release())
  assert.deepEqual(await page.evaluate(() => [window.queries, window.starts, window.teases]), [2, 1, 0])
})

test('首页摸猫只在本地回应，连点后能直接开始观看', async t => {
  const { page, click, snap } = await room(t, true, false, 'no-preference')
  await page.mouse.click(15, 15)
  const cat = page.getByRole('button', { name: /摸摸小[猫熊]/ })
  const heart = page.locator('.pet-heart')
  const head = await cat.locator('.nap').boundingBox()
  await page.touchscreen.tap(head.x + head.width / 2, head.y + head.height / 2)
  await heart.waitFor()
  assert.equal(await cat.evaluate(el => getComputedStyle(el).outlineStyle), 'none')
  assert.equal(await cat.locator('.nap').evaluate(el => getComputedStyle(el).webkitTapHighlightColor), 'rgba(0, 0, 0, 0)')
  await page.waitForTimeout(260)
  await snap('pet')
  assert.match(await page.locator('.nap').evaluate(el => getComputedStyle(el).animationName), /nuzzle/)
  await heart.waitFor({ state: 'detached' })
  await page.mouse.click(head.x + head.width / 2, head.y + head.height / 2)
  assert.equal(await cat.evaluate(el => getComputedStyle(el).outlineStyle), 'none')
  await page.locator('.cover-wand').focus()
  await page.keyboard.press('Shift+Tab')
  assert.ok(await cat.evaluate(el => el.matches(':focus-visible') && getComputedStyle(el).filter !== 'none'))
  await page.keyboard.press('Enter')
  await page.keyboard.press('Space')
  assert.equal(await heart.count(), 1)
  assert.deepEqual(await page.evaluate(() => [window.queries, window.teases]), [0, 0])
  await click('.cover-wand')
  await page.waitForSelector('.waking')
  assert.equal(await heart.count(), 0)
  await page.waitForSelector('.stage.live')
  assert.deepEqual(await page.evaluate(() => [window.queries, window.teases]), [1, 0])
})

for (const mobile of [true, false])
  test((mobile ? '手机' : '桌面') + '全屏闲置隐藏，唤回时不误触，退出全屏后常显', async t => {
    const { page, click } = await room(t, mobile)
    const cat = page.getByRole('button', { name: /摸摸小[猫熊]/ })
    await cat.evaluate(el => el.dispatchEvent(new MouseEvent('click')))
    assert.equal(await page.locator('.pet-heart').evaluate(el => getComputedStyle(el).animationName), 'none')
    await click('.cover-wand')
    await page.waitForSelector('.stage.live')
    await page.clock.install()
    await click('[aria-label="全屏"]')
    await page.waitForSelector(mobile ? '.stage.pseudo' : '.stage:fullscreen')
    const controls = page.locator('.stage .playback-controls')
    const opacity = () => controls.evaluate(el => getComputedStyle(el).opacity)
    const stop = await page.locator('.stop-stream').boundingBox()
    await page.clock.fastForward(2200)
    await click('.stream-tools button:first-child')
    await page.clock.fastForward(1500)
    assert.equal(await opacity(), '1')
    await page.clock.fastForward(1700)
    assert.equal(await opacity(), '0')
    assert.equal(await page.locator('.stop-stream').evaluate(el => getComputedStyle(el).pointerEvents), 'none')
    if (mobile) await page.touchscreen.tap(stop.x + stop.width / 2, stop.y + stop.height / 2)
    else await page.mouse.move(340, 330)
    assert.equal(await opacity(), '1')
    assert.equal(await page.locator('.immersive .stage.live').count(), 1)
    if (mobile) await click('[aria-label="退出全屏"]')
    else {
      await page.clock.fastForward(3200)
      assert.equal(await opacity(), '0')
      await page.keyboard.press('Tab')
      assert.equal(await opacity(), '1')
      await page.locator('.stop-stream').focus()
      await page.clock.fastForward(3200)
      assert.equal(await opacity(), '1')
      await page.mouse.dblclick(340, 330)
    }
    await page.waitForSelector('.stream-tools.docked')
    await page.clock.fastForward(4000)
    assert.equal(await opacity(), '1')
    assert.equal(await page.locator('.immersive').count(), 0)
  })

test('旧版手机全屏隐藏整组控制，点画面唤回后仍可退出', async t => {
  const { page, click } = await room(t, true, true)
  await click('.play-btn:enabled')
  await page.waitForSelector('.stage.live')
  await page.clock.install()
  const screen = await page.locator('.stage.live').boundingBox()
  await page.touchscreen.tap(screen.x + screen.width / 2, screen.y + screen.height / 2)
  await page.waitForSelector('.stage.pseudo .control-deck')
  await page.clock.fastForward(3200)
  assert.equal(await page.locator('.playback-panel').evaluate(el => getComputedStyle(el).opacity), '0')
  await page.touchscreen.tap(180, 172)
  await page.waitForSelector('.stage.pseudo:not(.controls-hidden)')
  await click('.fullscreen-toggle')
  await page.waitForSelector('.control-deck.docked')
})

test('播放卡顿检测、首页猫咪自检只在可见且需要时运行', async t => {
  const { page, nav, click } = await room(t)
  await page.addInitScript(() => {
    const start = window.setInterval
    const stop = window.clearInterval
    const intervals = new Map()
    window.setInterval = (fn, ms, ...args) => {
      const id = start(fn, ms, ...args)
      if (ms === 2000 || ms === 4000) intervals.set(id, ms)
      return id
    }
    window.clearInterval = id => {
      intervals.delete(id)
      stop(id)
    }
    window.checks = () => [...intervals.values()].sort()
  })
  await page.reload({ waitUntil: 'domcontentloaded' })
  await page.waitForSelector('.cover-wand')
  const checks = async expected => assert.deepEqual(await page.evaluate(() => window.checks()), expected)
  const toggle = async () => {
    await nav('设置')
    await click('[role=switch][aria-label="首页小剧场"]')
    await nav('看猫')
    await page.waitForSelector('.preferences', { state: 'detached' })
  }
  await checks([])
  await toggle()
  await checks([4000])
  await click('.cover-wand')
  await page.waitForSelector('.stage.live')
  await checks([2000, 4000])
  for (const hidden of [true, false]) {
    await page.evaluate(value => {
      Object.defineProperty(document, 'hidden', { configurable: true, value })
      document.dispatchEvent(new Event('visibilitychange'))
    }, hidden)
    await checks(hidden ? [] : [2000, 4000])
  }
  await click('.stop-stream')
  await page.waitForSelector('.cover-wand')
  await checks([4000])
  await toggle()
  await checks([])
})

test('弹窗加载前即可读取本机摘要，慢网下切页不会弹出旧请求', async t => {
  const { page, nav } = await room(t)
  await page.evaluate(() => {
    const today = new Date()
    const id = document.documentElement.dataset.theme + ':' + [today.getFullYear(), today.getMonth() + 1, today.getDate()].join('-')
    localStorage.setItem('office-fortune:' + id, 'read')
    localStorage.setItem('office-fortune-todo:' + id, 'done')
    localStorage.setItem('office-tree-draft', '你好')
    const day = { outfit: { items: ['外套'] }, trend: null, rainTimes: [], feelsMax: 15, feelsMin: 9, wind: 6 }
    localStorage.setItem('cafe-weather-v5', JSON.stringify({
      at: Date.now(),
      report: { validUntil: Date.now() + 60000, current: { temp: 12, text: '晴' }, days: [day, day] },
    }))
  })
  await page.reload({ waitUntil: 'domcontentloaded' })
  await page.waitForSelector('.activity')
  assert.deepEqual((await page.locator('.activity small').allTextContents()).slice(0, 3),
    ['今日已打卡', '12°C · 晴', '有一份草稿'])
  let release
  const gate = new Promise(resolve => { release = resolve })
  await page.route('**/TreeHollow.vue', async route => {
    await gate
    await route.continue()
  })
  const loading = page.waitForRequest('**/TreeHollow.vue')
  await page.locator('.activity').nth(2).click()
  await loading
  await nav('设置')
  await page.waitForSelector('.preferences')
  release()
  await page.waitForLoadState('networkidle')
  assert.equal(await page.locator('.hollow-shell').count(), 0)
  await nav('看猫')
  await page.locator('.activity').nth(2).click()
  await page.waitForSelector('.hollow-shell')
})

test('手机和猫玩慢网可返回，脚本失败可重试，首帧后才撤下提示，后台和关闭均停止绘制', async t => {
  const { page } = await room(t, true, false, 'no-preference')
  const play = page.locator('.activity').nth(3)
  const wait = page.locator('.play-wait')
  const overlay = page.locator('.cat-play-overlay')
  const gate = Promise.withResolvers()
  let requests = 0
  await page.route('**/cat-play/app.js', async route => {
    if (++requests > 1) return route.continue()
    await gate.promise
    await route.abort()
  })
  await play.click()
  await wait.getByText('小猫正在准备玩具…').waitFor()
  await wait.getByText('返回猫咖').click()
  await overlay.waitFor({ state: 'hidden' })
  await page.waitForFunction(() => !history.state?.roomLayer)
  gate.resolve()
  await play.click()
  await wait.getByText('重新加载').click()
  await wait.waitFor({ state: 'detached' })
  assert.equal(requests, 2)
  assert.equal(await page.locator('.page').evaluate(el => el.inert), true)
  const game = page.frames().find(f => f.url().includes('/cat-play/'))
  await game.evaluate(() => {
    window.draws = 0
    const draw = CatRig.draw
    CatRig.draw = (...args) => { window.draws++; return draw(...args) }
    window.setHidden = value => {
      Object.defineProperty(document, 'hidden', { configurable: true, value })
      document.dispatchEvent(new Event('visibilitychange'))
    }
  })
  await game.waitForFunction(() => window.draws > 1)
  const paused = await game.evaluate(() => { window.setHidden(true); return window.draws })
  await page.waitForTimeout(180)
  assert.equal(await game.evaluate(() => window.draws), paused)
  await game.evaluate(() => window.setHidden(false))
  await game.waitForFunction(n => window.draws > n, paused)
  await game.click('#close')
  await overlay.waitFor({ state: 'hidden' })
  await page.waitForFunction(() => !history.state?.roomLayer)
  assert.equal(await page.locator('.page').evaluate(el => el.inert), false)
  const stopped = await game.evaluate(() => { window.setHidden(true); window.setHidden(false); return window.draws })
  await page.waitForTimeout(180)
  assert.equal(await game.evaluate(() => window.draws), stopped)
  await play.click()
  await game.waitForFunction(n => window.draws > n, stopped)
  assert.equal(requests, 2)
})

test('经典版和猫玩期间不再后台预热直播，返回恢复预热', async t => {
  const { page, click } = await room(t, true, true)
  await page.waitForFunction(() => window.starts > 0)
  await click('.break-trigger')
  await click('.hotspot[title^="和猫玩"]')
  await page.waitForSelector('.cat-play-frame:not([inert])')
  await page.waitForFunction(() => window.destroyed > 0)
  const previous = await page.evaluate(() => window.starts)
  await page.waitForTimeout(1800)
  assert.equal(await page.evaluate(() => window.starts), previous)
  await page.frameLocator('.cat-play-frame').locator('#close').click()
  await page.waitForFunction(n => window.starts > n, previous)
})
