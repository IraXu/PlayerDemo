<template>
  <Modal v-model:open="open" variant="winter" title="猫爪气象" :width="440">
    <div class="wx">
      <div v-if="state === 'loading'" class="wx-state" role="status" aria-live="polite">
        <span class="state-sun" aria-hidden="true"></span>
        <p>猫猫正趴在窗边看天色…</p>
      </div>

      <div v-else-if="state === 'error'" class="wx-state" role="status" aria-live="polite">
        <WeatherGlyph kind="fog" :size="52" />
        <p>猫猫没看清天色，等会儿再试试。</p>
      </div>

      <template v-else-if="report">
        <section class="hero">
          <div class="hero-flakes" aria-hidden="true">
            <i v-for="n in 6" :key="n"></i>
          </div>
          <div class="hero-top">
            <span class="hero-place">{{ report.place }}</span>
            <span class="hero-date">{{ report.days[0].dateLabel }}</span>
          </div>
          <div class="hero-main">
            <div class="hero-copy">
              <p class="hero-temp">{{ report.current.temp }}<i>°</i></p>
              <p class="hero-desc">{{ report.current.text }}<em>体感 {{ report.current.feels }}°</em></p>
            </div>
            <span class="hero-glyph"><WeatherGlyph :kind="report.current.icon" :size="56" /></span>
          </div>
        </section>

        <div class="days">
          <section v-for="day in report.days" :key="day.label" class="day">
            <header class="day-head">
              <h3>{{ day.label }}</h3>
              <span class="day-date">{{ day.dateLabel }}</span>
            </header>

            <div class="day-weather">
              <WeatherGlyph :kind="day.icon" :size="24" />
              <b>{{ day.max }}°<i>/{{ day.min }}°</i></b>
              <span class="day-rain">雨 {{ day.rain }}%</span>
            </div>

            <p class="day-title">{{ day.outfit.title }}</p>

            <div class="pieces">
              <figure v-for="piece in pieces(day)" :key="piece.key" class="piece">
                <OutfitIcon :kind="piece.icon" />
                <figcaption>{{ piece.label }}</figcaption>
              </figure>
            </div>

            <div v-if="cautions(day).length" class="tips">
              <span v-for="tip in cautions(day)" :key="tip" class="tip">{{ tip }}</span>
            </div>
          </section>
        </div>

        <div class="wx-geo">
          <svg class="geo-pin" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>
            <circle cx="12" cy="10" r="2.6" stroke="currentColor" stroke-width="1.6"/>
          </svg>
          <span class="geo-hint">{{ geoHint }}</span>
          <button
            v-if="gpsReady && geoState !== 'gps'"
            class="geo-btn"
            type="button"
            :disabled="geoState === 'locating'"
            @click="useGps"
          >
            {{ geoState === 'locating' ? '定位中…' : geoState === 'ip' ? '用 GPS 精确定位' : '再试一次' }}
          </button>
        </div>

        <p class="wx-foot">出门前照着穿，回头看看窗外。</p>
      </template>
    </div>

    <template #footer>
      <Button v-if="state === 'error'" @click="load(true)">再试一次</Button>
      <Button type="primary" @click="open = false">{{ state === 'ready' ? '知道了' : '先关掉' }}</Button>
    </template>
  </Modal>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { Button, Modal } from '../ui'
import WeatherGlyph from './WeatherGlyph.vue'
import OutfitIcon, { type OutfitIconKind } from './OutfitIcon.vue'
import { gpsAvailable, loadWeather, locateWithGps, type WeatherDay, type WeatherReport } from '../weather'

const open = ref(false)
const state = ref<'idle' | 'loading' | 'ready' | 'error'>('idle')
const report = ref<WeatherReport | null>(null)
let requestId = 0

const gpsReady = gpsAvailable()
const geoState = ref<'ip' | 'locating' | 'gps' | 'denied' | 'failed'>('ip')
const geoHint = computed(() => {
  switch (geoState.value) {
    case 'locating':
      return '正在读取 GPS 定位…'
    case 'gps':
      return '已用 GPS 精确定位'
    case 'denied':
      return '没拿到定位权限，仍按 IP 估算'
    case 'failed':
      return '这次没定位成功，仍按 IP 估算'
    default:
      return '当前按 IP 估算位置'
  }
})

interface Piece {
  key: string
  icon: OutfitIconKind
  label: string
}

const RULES: { test: RegExp; icon: OutfitIconKind }[] = [
  { test: /羽绒|大衣|外套/, icon: 'coat' },
  { test: /毛衣|卫衣|衬衫|长袖|短袖|内搭/, icon: 'top' },
  { test: /长裤|短裤|裤/, icon: 'pants' },
  { test: /裙/, icon: 'skirt' },
  { test: /鞋/, icon: 'shoe' },
  { test: /围巾/, icon: 'scarf' },
  { test: /帽/, icon: 'beanie' },
  { test: /手套/, icon: 'gloves' },
]

/** 把「穿什么」的文案拆成带插画的衣服条目。 */
function pieces(day: WeatherDay): Piece[] {
  return day.outfit.items.flatMap((item, index) => {
    if (/短裤/.test(item) && /裙/.test(item)) {
      return [
        { key: `${index}-shorts`, icon: 'pants', label: '短裤' },
        { key: `${index}-skirt`, icon: 'skirt', label: '裙装' },
      ] satisfies Piece[]
    }
    if (/帽/.test(item) && /围巾/.test(item) && /手套/.test(item)) {
      return [
        { key: `${index}-hat`, icon: 'beanie', label: '帽子' },
        { key: `${index}-scarf`, icon: 'scarf', label: '围巾' },
        { key: `${index}-gloves`, icon: 'gloves', label: '手套' },
      ] satisfies Piece[]
    }
    const icon = RULES.find((rule) => rule.test.test(item))?.icon ?? 'top'
    return [{ key: `${index}`, icon, label: item }]
  })
}

/** 把长句提醒压成几个小标签，扫一眼就知道要带什么。 */
function cautions(day: WeatherDay) {
  const tags: string[] = []
  if (day.rain >= 60) tags.push('带伞')
  else if (day.rain >= 30) tags.push('带把折叠伞')
  if (day.max - day.min >= 8) tags.push(day.max >= 26 ? '早晚带件薄衫' : '带件外套')
  else if (day.max - day.min >= 5) tags.push('早晚加一件')
  return tags
}

async function load(force = false) {
  const id = ++requestId
  state.value = 'loading'
  try {
    const data = await loadWeather(force)
    if (id !== requestId) return
    report.value = data
    state.value = 'ready'
    if (geoState.value !== 'locating') geoState.value = data.source === 'gps' ? 'gps' : 'ip'
  } catch {
    if (id !== requestId) return
    state.value = 'error'
  }
}

/** 用户主动申请 GPS：拿到坐标后重新取一次天气。 */
async function useGps() {
  if (geoState.value === 'locating') return
  geoState.value = 'locating'
  try {
    await locateWithGps()
    const id = ++requestId
    const data = await loadWeather(true)
    if (id !== requestId) return
    report.value = data
    state.value = 'ready'
    geoState.value = 'gps'
  } catch (error) {
    const code = (error as GeolocationPositionError | undefined)?.code
    geoState.value = code === 1 ? 'denied' : 'failed'
  }
}

function openNote() {
  open.value = true
  if (state.value === 'idle' || state.value === 'error') void load(state.value === 'error')
}

defineExpose({ openNote })
</script>

<style scoped>
.wx{text-align:left}
.wx-state{display:flex;flex-direction:column;align-items:center;gap:14px;padding:52px 0 42px;text-align:center}
.wx-state p{margin:0;font-size:11px;letter-spacing:.04em;color:#96A088}
.state-sun{width:24px;height:24px;border-radius:50%;background:#EFC06B;box-shadow:0 0 0 7px #F2E5C3,0 0 0 14px #F7EFDA;animation:wxPulse 1.6s ease-in-out infinite}

.hero{position:relative;overflow:hidden;padding:14px 18px 16px;border-radius:16px;background:linear-gradient(142deg,#334C3F,#48634F 58%,#5E7C60);box-shadow:0 10px 26px #2C40332E;color:#F6F1DE}
.hero-flakes{position:absolute;inset:0;pointer-events:none}
.hero-flakes i{position:absolute;width:3px;height:3px;border-radius:50%;background:#F7F2DF;opacity:.45;animation:wxFlake 7s ease-in-out infinite}
.hero-flakes i:nth-child(1){left:12%;top:22%}
.hero-flakes i:nth-child(2){left:30%;top:58%;width:2px;height:2px;animation-delay:1.4s}
.hero-flakes i:nth-child(3){left:46%;top:16%;width:2px;height:2px;animation-delay:2.6s}
.hero-flakes i:nth-child(4){left:64%;top:64%;animation-delay:.7s}
.hero-flakes i:nth-child(5){left:78%;top:30%;width:2px;height:2px;animation-delay:3.4s}
.hero-flakes i:nth-child(6){left:90%;top:52%;animation-delay:2s}

.hero-top{display:flex;align-items:baseline;justify-content:space-between;gap:12px;font-size:9.5px;letter-spacing:.1em;color:#E4E4CCB8}
.hero-place{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.hero-date{flex:none;letter-spacing:.08em}
.hero-main{display:flex;align-items:center;justify-content:space-between;gap:14px;margin-top:6px}
.hero-copy{min-width:0}
.hero-temp{margin:0;font:400 52px/.92 Georgia,'Songti SC','Noto Serif SC',serif;letter-spacing:-.02em;color:#FFFDF2}
.hero-temp i{font-style:normal;font-size:22px;vertical-align:super;color:#DCE4C9}
.hero-desc{display:flex;align-items:baseline;gap:8px;margin:6px 0 0;font-size:13px;letter-spacing:.06em;color:#EFF1DD}
.hero-desc em{font-style:normal;font-size:9.5px;letter-spacing:.02em;color:#D5DCC2A8}
.hero-glyph{flex:none;display:grid;place-items:center;width:76px;height:76px;border-radius:50%;background:#26382E;box-shadow:inset 0 0 0 1px #FFFFFF1F,0 6px 16px #1E2E2538}

.days{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:12px}
.day{display:flex;flex-direction:column;padding:12px 11px 11px;border-radius:14px;background:#FFFDF6;box-shadow:0 3px 12px #3F513C12,inset 0 0 0 1px #F2EAD5}
.day-head{display:flex;align-items:baseline;gap:6px}
.day-head h3{margin:0;font:500 15px/1 'Songti SC','Noto Serif SC',Georgia,serif;letter-spacing:.1em;color:#2F4230}
.day-date{font-size:9px;letter-spacing:.02em;color:#AAA88D}
.day-weather{display:flex;align-items:center;gap:5px;margin-top:9px}
.day-weather b{font:400 18px/1 Georgia,'Songti SC','Noto Serif SC',serif;color:#3F513C}
.day-weather b i{font-style:normal;font-size:10px;color:#93A086}
.day-rain{margin-left:auto;font-size:9px;letter-spacing:.01em;color:#A5A88C}

.day-title{margin:8px 0 0;min-height:34px;font:400 12.5px/1.4 Georgia,'Songti SC','Noto Serif SC',serif;letter-spacing:.02em;color:#3C4E39;text-wrap:balance}

.pieces{display:flex;flex-wrap:wrap;justify-content:center;gap:5px;margin-top:8px}
.piece{display:flex;flex-direction:column;align-items:center;gap:3px;width:calc((100% - 10px) / 3);margin:0;padding:8px 2px 6px;border-radius:10px;background:#F8F3E3}
.piece figcaption{font-size:9px;line-height:1.3;letter-spacing:.01em;color:#7A8768;text-align:center;text-wrap:balance}

.tips{display:flex;flex-wrap:wrap;gap:4px;margin-top:auto;padding-top:8px}
.tip{padding:3px 7px;border-radius:6px;background:#F2E1DA;font-size:9px;line-height:1.2;letter-spacing:.02em;color:#9A5B4E;white-space:nowrap}

.wx-geo{display:flex;align-items:center;justify-content:center;gap:5px;margin-top:12px;padding-top:10px;border-top:1px dashed #E5DCC4;font-size:9px;letter-spacing:.03em;color:#A5A78F}
.geo-pin{flex:none;width:11px;height:11px;color:#B0AC8F}
.geo-btn{border:0;background:none;padding:0;font:inherit;color:#7B8A64;letter-spacing:.02em;text-decoration:underline;text-underline-offset:2px;cursor:pointer;transition:color .15s}
.geo-btn::before{content:'·';margin-right:5px;color:#C2C1A6;text-decoration:none}
.geo-btn:hover{color:#4E6348}
.geo-btn:disabled{color:#B4B49C;text-decoration:none;cursor:default}

.wx-foot{margin:10px 0 0;text-align:center;font-size:9.5px;letter-spacing:.04em;color:#A8A88E}

@keyframes wxPulse{50%{opacity:.5;transform:scale(.9)}}
@keyframes wxFlake{0%,100%{transform:translateY(-2px);opacity:.2}50%{transform:translateY(4px);opacity:.55}}
@media(max-width:400px){
  .hero{padding:13px 15px 14px}
  .hero-temp{font-size:46px}
  .hero-glyph{width:64px;height:64px}
  .days{gap:8px}
  .day{padding:11px 9px 10px}
  .piece{padding:7px 1px 5px}
  .piece figcaption{font-size:8.5px}
}
@media(prefers-reduced-motion:reduce){.state-sun,.hero-flakes i{animation:none}}
</style>
