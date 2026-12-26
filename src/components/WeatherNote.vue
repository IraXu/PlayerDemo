<template>
  <Modal v-model:open="open" variant="winter" title="猫爪气象" :width="480" :show-footer="state === 'error'">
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
            <div class="sky-copy">
              <p class="sky-temp">{{ report.current.temp }}<i>°</i></p>
              <p class="sky-desc">
                <b>{{ report.current.text }}</b>
                <em>体感 {{ report.current.feels }}°</em>
              </p>
            </div>
            <span class="sky-glyph"><WeatherGlyph :kind="report.current.icon" :size="56" /></span>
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
              <div class="day-name">
                <h3>{{ day.label }}</h3>
                <span>{{ day.dateLabel }} · {{ day.text }}</span>
              </div>
              <span v-if="index === 1 && day.trend" class="trend-chip" :class="trendClass(day.trend)">
                <svg v-if="day.trend.diff !== 0" class="trend-arrow" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                  <path d="M6 10V2.4M2.7 5.6 6 2.3l3.3 3.3" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
                <svg v-else class="trend-arrow same" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                  <path d="M2.4 6h7.2" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
                </svg>
                <b>{{ trendShort(day.trend) }}</b>
              </span>
            </header>

            <div class="rain-times">
              <span class="rain-label">
                <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true">
                  <path d="M2 10a8 7 0 0 1 16 0Q16 8 14 10Q12 8 10 10Q8 8 6 10Q4 8 2 10ZM10 2v1m0 7v5a2 2 0 0 0 4 0"/>
                </svg>
                预计下雨时间
              </span>
              <span class="rain-slots">
                <span v-for="(slot, i) in day.rainTimes" :key="i">{{ slot }}</span>
              </span>
            </div>

            <div class="day-body">
              <div class="weather-col">
                <span class="day-glyph"><WeatherGlyph :kind="day.icon" :size="44" /></span>
                <div class="day-reading">
                  <div class="temps">
                    <b>{{ day.max }}°</b>
                    <i>/ {{ day.min }}°</i>
                  </div>
                  <p class="day-sub">降水 {{ day.rain }}%</p>
                </div>
              </div>

              <div class="outfit-col">
                <p class="outfit-title">{{ day.outfit.title }}</p>
                <div class="pieces">
                  <figure v-for="piece in pieces(day)" :key="piece.key" class="piece">
                    <OutfitIcon :kind="piece.icon" />
                    <figcaption>{{ piece.label }}</figcaption>
                  </figure>
                </div>
                <div class="outfit-foot">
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
                </div>
              </div>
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

        <p class="wx-foot">出门前照着穿，回头看看窗外。</p>
      </template>
    </div>

    <template #footer>
      <Button @click="load(true)">再试一次</Button>
    </template>
  </Modal>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { Button, Modal } from '../ui'
import WeatherGlyph from './WeatherGlyph.vue'
import OutfitIcon, { type OutfitIconKind } from './OutfitIcon.vue'
import {
  gpsAvailable,
  loadWeather,
  locateWithGps,
  type WeatherDay,
  type WeatherIcon,
  type WeatherReport,
} from '../weather'

const open = ref(false)
const state = ref<'idle' | 'loading' | 'ready' | 'error'>('idle')
const report = ref<WeatherReport | null>(null)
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

function trendShort(trend: WeatherDay['trend']) {
  if (!trend) return ''
  if (trend.diff === 0) return `和${trend.vs}持平`
  return `比${trend.vs}${trend.diff > 0 ? '热' : '冷'} ${Math.abs(trend.diff)}°`
}

interface Piece {
  key: string
  icon: OutfitIconKind
  label: string
}

const RULES: { test: RegExp; icon: OutfitIconKind }[] = [
  { test: /羽绒/, icon: 'puffer' },
  { test: /大衣|外套/, icon: 'coat' },
  { test: /毛衣|卫衣/, icon: 'sweater' },
  { test: /衬衫/, icon: 'shirt' },
  { test: /短袖/, icon: 'tee' },
  { test: /长袖|内搭/, icon: 'top' },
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
    const icon = RULES.find((rule) => rule.test.test(item))?.icon ?? 'top'
    return [{ key: `${index}`, icon, label: item }]
  })
}

/** 把长句提醒压成几个短标签，扫一眼就知道要带什么。 */
function cautions(day: WeatherDay) {
  const tags: { key: string; label: string; icon: 'umbrella' | 'layers' | 'wind' }[] = []
  if (day.rain >= 60) tags.push({ key: 'rain', label: '带伞', icon: 'umbrella' })
  else if (day.rain >= 30) tags.push({ key: 'rain', label: '带把折叠伞', icon: 'umbrella' })
  if (day.wind >= 28) {
    tags.push({
      key: 'wind',
      label: day.feelsMax <= 10 ? '风大，外套选防风' : '风大，注意防风',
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
  if (state.value !== 'loading' && (!report.value || report.value.validUntil <= Date.now() || state.value === 'error')) {
    void load(state.value === 'error')
  }
}

defineExpose({ openNote })
</script>

<style scoped>
.wx{text-align:left}
.wx-state{display:flex;flex-direction:column;align-items:center;gap:14px;padding:52px 0 42px;text-align:center}
.wx-state p{margin:0;font-size:11px;letter-spacing:.04em;color:#96A088}
.state-sun{width:24px;height:24px;border-radius:50%;background:#EFC06B;box-shadow:0 0 0 7px #F2E5C3,0 0 0 14px #F7EFDA;animation:wxPulse 1.6s ease-in-out infinite}

/* 顶部天气主卡：暖调深松绿 + 一层柔和光晕 */
.sky{--glow:#E8D9AE;position:relative;isolation:isolate;overflow:hidden;padding:14px 16px 13px;border-radius:18px;background:linear-gradient(142deg,#2F483A 0%,#3E5B4A 55%,#4B6855 100%);color:#FFF8E8;box-shadow:0 12px 28px #2C403333}
.sky-sun{--glow:#F4D08A}
.sky-partly{--glow:#E7D0A1}
.sky-cloud{--glow:#D2DCD0}
.sky-rain{--glow:#A8C3D3}
.sky-snow{--glow:#D5E5EF}
.sky-thunder{--glow:#D7C7A1}
.sky-moon{--glow:#C9D4E1}
.sky-glow{position:absolute;z-index:-1;right:-32px;top:-46px;width:170px;height:170px;border-radius:50%;background:radial-gradient(circle at 38% 38%,var(--glow),transparent 70%);opacity:.32;pointer-events:none}

.sky-top{display:flex;align-items:center;justify-content:space-between;gap:10px}
.sky-place{display:inline-flex;align-items:center;gap:5px;min-width:0;padding:4px 8px 4px 6px;border:1px solid #FFFFFF26;border-radius:999px;background:#1E2E282E;font-size:9.5px;letter-spacing:.04em;color:#FFF7E3D9;backdrop-filter:blur(4px)}
.sky-place svg{flex:none;width:11px;height:11px}
.sky-place-name{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.sky-source{flex:none;font-style:normal;font-size:7.5px;letter-spacing:.06em;padding:1.5px 5px;border-radius:999px;background:#FFFFFF1F;color:#FFF9E8}
.sky-date{flex:none;font-size:9.5px;letter-spacing:.08em;color:#FFF6E3B3}

.sky-main{display:flex;align-items:center;justify-content:space-between;gap:14px;margin-top:10px}
.sky-copy{min-width:0}
.sky-temp{margin:0;font:400 54px/.88 Georgia,'Songti SC','Noto Serif SC',serif;letter-spacing:-.02em;color:#FFFDF4;text-shadow:0 2px 10px #00000022}
.sky-temp i{position:relative;top:4px;font-style:normal;font-size:23px;line-height:1;vertical-align:top;color:#F5E6C2}
.sky-desc{display:flex;align-items:baseline;gap:8px;margin:8px 0 0;font-size:13px;letter-spacing:.05em;color:#FFF9EC}
.sky-desc b{font-weight:500}
.sky-desc em{font-style:normal;font-size:9.5px;letter-spacing:.02em;color:#F7EED8B3}
.sky-glyph{flex:none;display:grid;place-items:center;width:74px;height:74px;border:1px solid #FFFFFF2E;border-radius:50%;background:#FFFFFF17;box-shadow:inset 0 0 0 1px #FFFFFF0F,0 8px 18px #1E2E2529;backdrop-filter:blur(4px)}

.sky-foot{display:flex;flex-wrap:wrap;align-items:center;gap:5px 6px;margin-top:11px;padding-top:10px;border-top:1px solid #FFFFFF24;font-size:9.5px;letter-spacing:.02em;color:#F7EFDCBF}
.sky-stat{white-space:nowrap}
.sky-stat::before{content:'·';margin-right:6px;color:#FFFFFF59}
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

/* 今天 / 明天：整行展示，天气是主角，穿搭缩成右侧一行小注 */
.days{display:flex;flex-direction:column;gap:9px;margin-top:11px}
.day-card{padding:11px 13px 11px;border-radius:15px;background:#FFFDF6;box-shadow:0 3px 12px #3F513C0F,inset 0 0 0 1px #EEE6D1}
.day-head{display:flex;align-items:center;justify-content:space-between;gap:8px;min-height:17px}
.day-name{display:flex;align-items:baseline;gap:6px;min-width:0}
.day-name h3{flex:none;margin:0;font:500 15px/1 'Songti SC','Noto Serif SC',Georgia,serif;letter-spacing:.1em;color:#2F4230}
.day-name span{overflow:hidden;font-size:9.5px;line-height:1.4;letter-spacing:.02em;color:#A2A58D;text-overflow:ellipsis;white-space:nowrap}
.day-card .trend-chip{gap:3px;padding:3px 7px 3px 5px;border-radius:6px;font-size:9px}
.day-card .trend-arrow{width:8px;height:8px}

.rain-times {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 3px 10px;
  margin-top: 8px;
  padding: 6px 9px;
  border-radius: 8px;
  background: #edf3f3;
  color: #33576a;
  font-size: 11px;
  line-height: 1.5;
}
.rain-label { display: inline-flex; align-items: center; gap: 4px; color: #4c6b78 }
.rain-label svg { width: 14px; height: 14px }
.rain-slots { display: flex; flex-wrap: wrap; gap: 2px 10px; font-weight: 600; font-variant-numeric: tabular-nums }
.rain-slots span { white-space: nowrap }

.day-body{display:flex;align-items:center;gap:10px;margin-top:7px}
.weather-col{flex:none;display:flex;align-items:center;gap:8px;width:140px}
.day-glyph{flex:none;display:grid;place-items:center;width:44px;height:44px}
.day-reading{min-width:0}
.temps{display:flex;align-items:baseline;gap:3px}
.temps b{font:400 25px/1 Georgia,'Songti SC','Noto Serif SC',serif;color:#3F513C}
.temps i{font-style:normal;font-size:11.5px;line-height:1;color:#8F9D82}
.day-sub{margin:4px 0 0;font-size:9.5px;line-height:1.2;letter-spacing:.02em;color:#A0A58C;white-space:nowrap}

.outfit-col{flex:1;min-width:0;padding-left:12px;border-left:1px dashed #E8DFC9}
.outfit-title{margin:0;font:400 12px/1.4 Georgia,'Songti SC','Noto Serif SC',serif;letter-spacing:.01em;color:#41573D;overflow-wrap:anywhere}
.pieces{display:grid;grid-template-columns:repeat(auto-fit,minmax(42px,1fr));gap:4px 2px;margin-top:5px}
.piece{display:flex;flex-direction:column;align-items:center;gap:2px;min-width:0;margin:0}
.piece :deep(.outfit-icon){width:38px;height:38px}
.piece figcaption{max-width:100%;font-size:10px;line-height:1.25;letter-spacing:0;color:#7C836E;text-align:center;overflow-wrap:anywhere}

.outfit-foot{display:flex;flex-wrap:wrap;align-items:center;gap:2px 7px;margin-top:5px;min-height:12px}
.tip{display:inline-flex;align-items:center;gap:3px;font-size:9.5px;line-height:1.35;letter-spacing:.01em;color:#9C7C63;white-space:normal}
.tip svg{flex:none;width:9px;height:9px;color:#B48A6E}
.tip + .tip::before{content:'·';margin-right:5px;color:#D4C7AE}
.outfit-note{font-size:9.5px;line-height:1.4;letter-spacing:.01em;color:#A5A78F;overflow-wrap:anywhere}

.wx-geo{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:5px;margin-top:11px;padding-top:10px;border-top:1px dashed #E5DCC4;font-size:9px;letter-spacing:.03em;color:#A5A78F}
.geo-pin{flex:none;width:11px;height:11px;color:#B0AC8F}
.geo-btn{border:0;background:none;padding:0;font:inherit;color:#7B8A64;letter-spacing:.02em;text-decoration:underline;text-underline-offset:2px;cursor:pointer;transition:color .15s}
.geo-btn::before{content:'·';margin-right:5px;color:#C2C1A6;text-decoration:none}
.geo-btn:hover{color:#4E6348}
.geo-btn:disabled{color:#B4B49C;text-decoration:none;cursor:default}

.wx-foot{margin:9px 0 0;text-align:center;font-size:9.5px;letter-spacing:.04em;color:#A8A88E}

@keyframes wxPulse{50%{opacity:.5;transform:scale(.9)}}
@media(max-width:430px){
  .sky{padding:13px 14px 12px}
  .sky-temp{font-size:48px}
  .sky-glyph{width:64px;height:64px}
  .day-head{flex-wrap:wrap;row-gap:4px}
  .day-name{flex-wrap:wrap;row-gap:2px}
  .day-name span{white-space:normal;overflow:visible}
  .day-body{flex-direction:column;align-items:stretch;gap:8px}
  .weather-col{width:auto}
  .day-glyph{width:40px;height:40px}
  .outfit-col{padding-top:9px;padding-left:0;border-top:1px dashed #E8DFC9;border-left:0}
  .outfit-title{font-size:12.5px;line-height:1.5}
  .pieces{grid-template-columns:repeat(auto-fit,minmax(50px,1fr));gap:7px 4px;margin-top:7px}
  .piece :deep(.outfit-icon){width:44px;height:44px}
  .piece figcaption{font-size:11px;line-height:1.3;color:#6F7865}
  .outfit-foot{margin-top:7px;gap:3px 8px}
  .tip{font-size:10px}
  .outfit-note{font-size:10px;line-height:1.5}
}
@media(prefers-reduced-motion:reduce){
  .state-sun{animation:none}
}
</style>
