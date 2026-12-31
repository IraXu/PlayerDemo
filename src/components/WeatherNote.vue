<template>
  <Modal
    v-model:open="open"
    :variant="legacy ? 'winter' : 'room-weather'"
    title="猫爪气象"
    :width="legacy ? 480 : 640"
    :show-footer="legacy && state === 'error'"
  >
    <RoomWeather
      v-if="!legacy"
      :report="forecast"
      :failed="state === 'error'"
      :geo-hint="geoHint"
      :gps-ready="gpsReady"
      :locating="geoState === 'locating'"
      @locate="useGps"
      @retry="load(true)"
    />
    <div v-else class="wx">
      <div v-if="state === 'loading'" class="wx-state" role="status" aria-live="polite">
        <span class="state-sun" aria-hidden="true"></span>
        <p>猫猫正趴在窗边看天色…</p>
      </div>

      <div v-else-if="state === 'error'" class="wx-state" role="status" aria-live="polite">
        <WeatherGlyph kind="fog" :size="52" />
        <p>猫猫没看清天色，等会儿再试试。</p>
      </div>

      <template v-else-if="report">
        <section class="sky" :class="`sky-${skyTone}`">
          <span class="sky-glow" aria-hidden="true"></span>

          <div class="sky-top">
            <span class="sky-place">
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11Z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/>
                <circle cx="12" cy="10" r="2.5" stroke="currentColor" stroke-width="1.7"/>
              </svg>
              <span class="sky-place-name">{{ report.place }}</span>
              <i class="sky-source">{{ report.source === 'gps' ? 'GPS 定位' : 'IP 估算' }}</i>
            </span>
            <span class="sky-date">{{ report.days[0].dateLabel }}</span>
          </div>

          <div class="sky-main">
            <span class="sky-temp">{{ report.current.temp }}°</span>
            <span class="sky-desc">
              {{ report.current.text }}
              <small>体感 {{ report.current.feels }}°</small>
            </span>
            <WeatherGlyph class="sky-glyph" :kind="report.current.icon" :size="56" />
          </div>

          <div class="sky-foot">
            <span class="trend-chip" :class="trendClass(report.days[0].trend)">
              <svg v-if="report.days[0].trend && report.days[0].trend.diff !== 0" class="trend-arrow" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                <path d="M6 10V2.4M2.7 5.6 6 2.3l3.3 3.3" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
              <svg v-else class="trend-arrow same" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                <path d="M2.4 6h7.2" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
              </svg>
              <b>{{ trendText(report.days[0].trend) }}</b>
            </span>
            <span class="sky-stat">湿度 {{ report.current.humidity }}%</span>
            <span class="sky-stat">风 {{ report.current.wind }} km/h</span>
          </div>
        </section>

        <div class="days">
          <section v-for="(day, index) in report.days" :key="day.label" class="day-card">
            <header class="day-head">
              <h3 :title="day.dateLabel">{{ day.label }}</h3>
              <span class="day-weather">
                <WeatherGlyph :kind="day.icon" :size="28" />
                {{ day.text }}
              </span>
              <span v-if="index === 1 && day.trend" class="trend-chip" :class="trendClass(day.trend)">
                <svg v-if="day.trend.diff !== 0" class="trend-arrow" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                  <path d="M6 10V2.4M2.7 5.6 6 2.3l3.3 3.3" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
                <svg v-else class="trend-arrow same" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                  <path d="M2.4 6h7.2" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
                </svg>
                <b>{{ trendShort(day.trend) }}</b>
              </span>
              <span class="temps"><b>{{ day.max }}°</b> / {{ day.min }}°</span>
            </header>

            <div class="rain-times" :class="{ many: day.rainTimes.length > 3 }">
              <span class="rain-label">
                <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" aria-hidden="true">
                  <path d="M10 2.6c2.9 3.6 5 6.3 5 8.8a5 5 0 0 1-10 0c0-2.5 2.1-5.2 5-8.8Z"/>
                </svg>
                降水 {{ day.rain }}%
              </span>
              <span class="rain-slots" role="group" aria-label="预计下雨时间">
                <span v-for="(slot, i) in day.rainTimes" :key="i">{{ rainSlot(slot, day.rainTimes.length) }}</span>
              </span>
            </div>

            <div v-if="sameOutfit(day, index)" class="outfit-col outfit-merged">
              <span class="outfit-same">
                <i class="outfit-same-seal" aria-hidden="true">同</i>
                照今天穿就行
              </span>
              <span v-if="cautions(day).length" class="outfit-tips">
                <span v-for="tip in cautions(day)" :key="tip.key" class="tip">
                  <svg v-if="tip.icon === 'umbrella'" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M4 12a8 8 0 0 1 16 0ZM12 12v6.5a2.5 2.5 0 0 1-5 0" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>
                  </svg>
                  <svg v-else-if="tip.icon === 'layers'" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="m12 4 8 4.5-8 4.5-8-4.5ZM4 13l8 4.5 8-4.5M4 17l8 4.5 8-4.5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>
                  </svg>
                  <svg v-else viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M3 8h10.5a2.5 2.5 0 1 0-2.4-3.2M3 12h14a2.6 2.6 0 1 1-2.4 3.6M3 16.4h8" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>
                  </svg>
                  {{ tip.label }}
                </span>
              </span>
            </div>
            <div v-else class="outfit-col">
              <div class="outfit-head">
                <span class="outfit-title">{{ day.outfit.title }}</span>
                <span class="outfit-tips">
                  <template v-if="cautions(day).length">
                    <span v-for="tip in cautions(day)" :key="tip.key" class="tip">
                      <svg v-if="tip.icon === 'umbrella'" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                        <path d="M4 12a8 8 0 0 1 16 0ZM12 12v6.5a2.5 2.5 0 0 1-5 0" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>
                      </svg>
                      <svg v-else-if="tip.icon === 'layers'" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                        <path d="m12 4 8 4.5-8 4.5-8-4.5ZM4 13l8 4.5 8-4.5M4 17l8 4.5 8-4.5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>
                      </svg>
                      <svg v-else viewBox="0 0 24 24" fill="none" aria-hidden="true">
                        <path d="M3 8h10.5a2.5 2.5 0 1 0-2.4-3.2M3 12h14a2.6 2.6 0 1 1-2.4 3.6M3 16.4h8" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>
                      </svg>
                      {{ tip.label }}
                    </span>
                  </template>
                  <span v-else class="outfit-note">{{ day.outfit.note }}</span>
                </span>
              </div>
              <ul class="pieces" aria-label="穿搭单品">
                <li v-for="piece in pieces(day)" :key="piece.key" class="piece">
                  <OutfitIcon :kind="piece.icon" />
                  <span>{{ piece.label }}</span>
                </li>
              </ul>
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
            v-if="gpsReady"
            class="geo-btn"
            type="button"
            :disabled="geoState === 'locating'"
            @click="useGps"
          >
            {{ geoState === 'locating' ? '定位中…' : geoState === 'gps' ? '重新定位' : '用 GPS 精确定位' }}
          </button>
        </div>
      </template>
    </div>

    <template #footer>
      <Button @click="load(true)">再试一次</Button>
    </template>
  </Modal>
</template>

<script setup lang="ts">
import RoomWeather from '../room/RoomWeather.vue'
import { legacy } from '../room/layout'
import { computed, ref } from 'vue'
import { Button, Modal } from '../ui'
import WeatherGlyph from './WeatherGlyph.vue'
import OutfitIcon, { type OutfitIconKind } from './OutfitIcon.vue'
import {
  gpsAvailable,
  readCachedWeather,
  loadWeather,
  locateWithGps,
  type WeatherDay,
  type WeatherIcon,
  type WeatherReport,
} from '../weather'

const open = ref(false)
const state = ref<'idle' | 'loading' | 'ready' | 'error'>('idle')
const report = ref<WeatherReport | null>(readCachedWeather())
let requestId = 0

const gpsReady = gpsAvailable()
const geoState = ref<'ip' | 'locating' | 'gps' | 'denied' | 'failed'>(gpsReady ? 'locating' : 'ip')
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

function toneOf(icon: WeatherIcon) {
  switch (icon) {
    case 'sun': return 'sun'
    case 'moon': return 'moon'
    case 'partly': return 'partly'
    case 'rain': return 'rain'
    case 'snow': return 'snow'
    case 'thunder': return 'thunder'
    case 'fog':
    case 'cloud':
    default:
      return 'cloud'
  }
}

const skyTone = computed(() => toneOf(report.value?.current.icon ?? 'cloud'))

function trendClass(trend: WeatherDay['trend']) {
  if (!trend || trend.diff === 0) return 'is-same'
  return trend.diff > 0 ? 'is-hot' : 'is-cold'
}

function trendText(trend: WeatherDay['trend']) {
  if (!trend) return '暂无前一天对比'
  if (trend.diff === 0) return `和${trend.vs}差不多`
  return `比${trend.vs}${trend.diff > 0 ? '热' : '冷'} ${Math.abs(trend.diff)}°`
}

function trendShort(trend: WeatherDay['trend'], high = '热', low = '冷') {
  if (!trend) return ''
  if (trend.diff === 0) return `和${trend.vs}持平`
  return `比${trend.vs}${trend.diff > 0 ? high : low} ${Math.abs(trend.diff)}°`
}

// 密集的整点雨段用小时表示，保留正在下雨等实时提示。
function rainSlot(slot: string, count: number) {
  return count > 3 ? slot.replace(/^(\d{2}):00–(\d{2}):00$/, '$1–$2时') : slot
}

interface Piece {
  key: string
  icon: OutfitIconKind
  label: string
}

const RULES: { test: RegExp; icon: OutfitIconKind }[] = [
  { test: /羽绒/, icon: 'puffer' },
  { test: /大衣|外套|夹克|风衣/, icon: 'coat' },
  { test: /毛衣|卫衣|针织/, icon: 'sweater' },
  { test: /衬衫/, icon: 'shirt' },
  { test: /短袖/, icon: 'tee' },
  { test: /长袖|内搭/, icon: 'top' },
  { test: /T恤/, icon: 'tee' },
  { test: /短裤/, icon: 'shorts' },
  { test: /裤/, icon: 'pants' },
  { test: /裙/, icon: 'skirt' },
  { test: /靴/, icon: 'boot' },
  { test: /防水鞋/, icon: 'boot' },
  { test: /凉鞋/, icon: 'sandal' },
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
        { key: `${index}-shorts`, icon: 'shorts', label: '短裤' },
        { key: `${index}-skirt`, icon: 'skirt', label: '裙装' },
      ] satisfies Piece[]
    }
    const icon = RULES.find((rule) => rule.test.test(item))?.icon ?? 'top'
    return [{ key: `${index}`, icon, label: item }]
  })
}

/** 把长句提醒压成几个短标签，扫一眼就知道要带什么。 */
function cautions(day: WeatherDay) {
  const tags: { key: string; label: string; icon: 'umbrella' | 'layers' | 'wind' }[] = []
  if (day.rain >= 60) tags.push({ key: 'rain', label: '记得带伞', icon: 'umbrella' })
  else if (day.rain >= 30) tags.push({ key: 'rain', label: '包里备把伞', icon: 'umbrella' })
  if (day.wind >= 28) {
    tags.push({
      key: 'wind',
      label: day.feelsMax <= 10 ? '外套选防风' : '风大注意防风',
      icon: 'wind',
    })
  }
  const swing = day.feelsMax - day.feelsMin
  if (swing >= 8) {
    tags.push({
      key: 'swing',
      label: day.feelsMax >= 26 ? '早晚带件薄衫' : '早晚加件外套',
      icon: 'layers',
    })
  } else if (swing >= 5) {
    tags.push({ key: 'swing', label: '早晚加一件', icon: 'layers' })
  }
  return tags
}

/** 两天穿法完全一致时，第二天只留合并提示，不重复列一遍衣签。 */
function sameOutfit(day: WeatherDay, index: number) {
  const today = report.value?.days[0]
  if (index === 0 || !today) return false
  return today.outfit.title === day.outfit.title
    && today.outfit.items.join('|') === day.outfit.items.join('|')
}

const forecast = computed(() => {
  if (state.value !== 'ready' || !report.value) return null
  const { current, place, source, days } = report.value
  return {
    current,
    place,
    source,
    days: days.map((day, index) => ({
      ...day,
      comparison: trendShort(day.trend, '高', '低'),
      rainSlots: day.rainTimes.map(slot => rainSlot(slot, day.rainTimes.length)),
      advice: cautions(day).map(tip => tip.label).join('，') || day.outfit.note,
      sameOutfit: sameOutfit(day, index),
    })),
  }
})

async function load(force = false) {
  const id = ++requestId
  state.value = 'loading'
  try {
    const data = await loadWeather(force)
    if (id !== requestId) return
    report.value = data
    state.value = 'ready'
    geoState.value = data.source === 'gps' ? 'gps' : 'ip'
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
  if (state.value !== 'loading' && (state.value !== 'ready' || !report.value || report.value.validUntil <= Date.now())) {
    void load(state.value === 'error')
  }
}

defineExpose({ open, openNote, report })
</script>

<style scoped>
.wx{text-align:left}
.wx-state{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;min-height:280px;padding:24px 0;text-align:center}
.wx-state p{margin:0;font-size:12.5px;letter-spacing:.04em;color:#6F7C66}
.state-sun{width:24px;height:24px;border-radius:50%;background:#EFC06B;box-shadow:0 0 0 7px #F2E5C3,0 0 0 14px #F7EFDA;animation:wxPulse 1.6s ease-in-out infinite}

/* 顶部天气主卡：暖调深松绿 + 一层柔和光晕 */
.sky{--glow:#E8D9AE;position:relative;isolation:isolate;overflow:hidden;padding:12px 16px;border-radius:18px;background:linear-gradient(142deg,#2F483A 0%,#3E5B4A 55%,#4B6855 100%);color:#FFF8E8;box-shadow:0 4px 12px #2C403315}
.sky-sun{--glow:#F4D08A}
.sky-partly{--glow:#E7D0A1}
.sky-cloud{--glow:#D2DCD0}
.sky-rain{--glow:#A8C3D3}
.sky-snow{--glow:#D5E5EF}
.sky-thunder{--glow:#D7C7A1}
.sky-moon{--glow:#C9D4E1}
.sky-glow{position:absolute;z-index:-1;right:-32px;top:-46px;width:170px;height:170px;border-radius:50%;background:radial-gradient(circle at 38% 38%,var(--glow),transparent 70%);opacity:.32;pointer-events:none}

.sky .trend-chip{background:#FFF4DC1F;border-color:#FFF4DC38;color:#FFF6E2}
.sky .trend-chip.is-hot{background:#F5D8A324;border-color:#F5D8A34D;color:#FFF2D9}
.sky .trend-chip.is-cold{background:#C6DEE624;border-color:#C6DEE64D;color:#F0F8FC}

.trend-chip{display:inline-flex;align-items:center;gap:4px;padding:4px 9px 4px 7px;border:1px solid transparent;border-radius:999px;font-size:10px;line-height:1.2;letter-spacing:.02em;white-space:nowrap}
.trend-chip b{font-weight:500}
.trend-arrow{flex:none;width:10px;height:10px}
.trend-chip.is-cold .trend-arrow:not(.same){transform:rotate(180deg)}
.trend-chip.is-hot{color:#B76446;background:#FAEDE3;border-color:#EFD7C6}
.trend-chip.is-cold{color:#4C7998;background:#EAF2F8;border-color:#D0E1EE}
.trend-chip.is-same{color:#7F8B71;background:#F1F1E4;border-color:#E0E2D1}

@keyframes wxPulse{50%{opacity:.5;transform:scale(.9)}}
@media(prefers-reduced-motion:reduce){
  .state-sun{animation:none}
}

.sky-top, .sky-main, .sky-foot, .sky-place {
  display: flex;
  align-items: center;
  gap: 6px;
}
.sky-top, .sky-foot { justify-content: space-between; font-size: 12px; }
.sky-place { min-width: 0; }
.sky-place svg, .geo-pin { flex: none; width: 14px; height: 14px; }
.sky-place-name { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.sky-source { flex: none; padding: 1px 6px; border-radius: 999px; background: #ffffff1c; font-style: normal; font-size: 10px; line-height: 1.4; color: #e8edde; }
.sky-date { flex: none; }
.sky-main { margin-block: 6px; gap: 16px; }
.sky-temp { font: 48px/1 Georgia, serif; }
.sky-desc { display: grid; gap: 2px; font-size: 15px; }
.sky-desc small { font-size: 12px; color: #e1e7d8; }
.sky-glyph { margin-left: auto; line-height: 0; }
.sky-foot { flex-wrap: wrap; border-top: 1px solid #ffffff30; padding-top: 8px; }

.days { display: grid; gap: 10px; margin-top: 10px; }
.day-card {
  min-width: 0;
  padding: 10px 14px;
  border: 1px solid #eae6d9;
  border-radius: 15px;
  background: #fffef9;
}
.day-head, .day-weather, .temps, .rain-times, .rain-label, .rain-slots {
  display: flex;
  align-items: center;
}
.day-head { gap: 10px; flex-wrap: wrap; }
.day-head h3 { margin: 0; font: 600 16px/1.3 'Songti SC', STSong, serif; color: #354d3d; }
.day-weather { gap: 3px; font-size: 13px; }
.day-head .trend-chip { padding: 3px 6px; }
.temps { margin-left: auto; gap: 5px; color: #72816e; font-size: 14px; align-items: baseline; }
.temps b { font: 22px/1 Georgia, serif; color: #354d3d; }
.rain-times {
  align-items: flex-start;
  gap: 10px;
  margin-top: 4px;
  font-size: 12px;
  line-height: 1.5;
  color: #496979;
}
.rain-label { gap: 4px; flex: none; }
.rain-label svg { width: 15px; height: 15px; }
.rain-slots { flex-wrap: wrap; gap: 0 10px; font-variant-numeric: tabular-nums; }
.rain-times.many { flex-wrap: wrap; font-size: 11px; gap: 0 6px; }
.many .rain-slots { display: contents; }
.rain-slots span { max-width: 100%; text-wrap: pretty; }

.outfit-col {
  margin-top: 8px;
  border-top: 1px solid #eeeade;
  padding-top: 7px;
  font-size: 12px;
  line-height: 1.4;
}
.outfit-head {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 2px 10px;
}
.outfit-title { font-weight: 500; color: #3f513f; }
.outfit-tips {
  display: inline-flex;
  flex-wrap: wrap;
  gap: 2px 10px;
  margin-left: auto;
  font-size: 11px;
  color: #885d3d;
}
.tip { display: inline-flex; align-items: center; gap: 3px; white-space: nowrap; }
.tip svg { width: 12px; height: 12px; }
.outfit-note { font-size: 11px; color: #687360; }
.pieces {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
  margin: 6px 0 0;
  padding: 0;
  list-style: none;
}
.piece {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  padding: 2px 8px 2px 3px;
  border: 1px solid #ece4d0;
  border-radius: 999px;
  background: #f7f3e8;
  color: #4c5749;
  font-size: 11.5px;
  line-height: 1.35;
  white-space: nowrap;
}
.piece .outfit-icon { width: 20px; height: 20px; }
.outfit-merged {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 3px 10px;
}
.outfit-same {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: #55654f;
  font-size: 11.5px;
  line-height: 1.4;
}
.outfit-same-seal {
  display: inline-grid;
  flex: none;
  place-items: center;
  width: 18px;
  height: 18px;
  border: 1px solid #e3cdae;
  border-radius: 50%;
  background: #f1e2cc;
  color: #9a5a3f;
  font: 600 10px/1 'Songti SC', STSong, serif;
  font-style: normal;
}
.wx-geo {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 0 5px;
  margin-top: 4px;
  font-size: 12px;
  color: #65725c;
}
.geo-btn {
  background: none;
  border: 0;
  min-height: 40px;
  padding: 0 6px;
  color: #315a43;
  font-size: 12px;
  text-decoration: underline;
  text-underline-offset: 3px;
}
.geo-btn:disabled { opacity: .65; text-decoration: none; }

@media (max-width: 360px) {
  .day-head { gap: 5px; }
  .day-card { padding-inline: 10px; }
  .outfit-tips { gap: 2px 6px; }
  .piece { padding-right: 6px; font-size: 11px; }
  .sky-foot, .rain-times { font-size: 11px; }
  .temps { font-size: 12px; gap: 3px; }
  .temps b { font-size: 19px; }
}
@media (max-height: 780px) {
  .sky { padding: 9px 12px; }
  .sky-main { margin-block: 2px; }
  .sky-temp { font-size: 40px; }
  .sky-glyph { max-width: 46px; max-height: 46px; }
  .sky-foot { padding-top: 4px; }
  .days { gap: 6px; margin-top: 6px; }
  .day-card { padding-block: 6px; }
  .rain-times { margin-top: 0; }
  .outfit-col { padding-top: 4px; margin-top: 4px; }
  .pieces { margin-top: 4px; gap: 4px; }
  .piece { padding: 1px 7px 1px 3px; }
  .piece .outfit-icon { width: 18px; height: 18px; }
  .wx-geo { margin-top: 0; }
}
@media (max-height: 640px) {
  .days { gap: 4px; margin-top: 4px; }
  .sky-glyph { max-width: 38px; max-height: 38px; }
  .sky-main { gap: 10px; }
  .sky { padding-block: 6px; }
  .sky-desc { font-size: 13px; }
  .day-card { padding-block: 4px; }
  .outfit-col { padding-top: 3px; margin-top: 2px; }
  .outfit-head { gap: 1px 8px; }
  .pieces { margin-top: 3px; }
  .rain-times { line-height: 1.35; font-size: 11px; }
  .day-weather .weather-glyph { max-width: 24px; max-height: 24px; }
}
@media (max-height: 520px) {
  .outfit-title { display: none; }
  .outfit-head { justify-content: flex-start; }
  .outfit-tips { margin-left: 0; }
  .outfit-col { padding-top: 0; }
}
@media (max-height: 480px) and (min-width: 560px) {
  .days { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .sky { display: grid; grid-template-columns: minmax(0, 1fr) 1fr; column-gap: 16px; }
  .sky-main { grid-area: 1 / 1 / 3; }
  .day-card { padding-inline: 8px; }
  .day-head, .outfit-head { gap: 4px; }
  .day-card:not(:has(.many)) .outfit-title { display: block; }
  .day-weather, .temps { font-size: 12px; }
  .temps b { font-size: 18px; }
  .day-head .trend-chip { padding-inline: 3px; }
  .rain-times.many { line-height: 1.25; }
}
</style>
