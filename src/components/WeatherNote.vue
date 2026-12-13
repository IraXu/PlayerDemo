<template>
  <Modal v-model:open="open" variant="winter" title="猫爪气象" :width="436">
    <div class="cat-report">
      <div v-if="state === 'loading'" class="report-state" role="status" aria-live="polite">
        <span class="state-sun" aria-hidden="true"></span>
        <p>猫猫正趴在窗边看天色…</p>
      </div>

      <div v-else-if="state === 'error'" class="report-state" role="status" aria-live="polite">
        <WeatherGlyph kind="fog" :size="52" />
        <p>猫猫没看清天色，等会儿再试试。</p>
      </div>

      <article v-else-if="report" class="sheet">
        <div class="dateline">
          <span class="dateline-place">{{ report.place }}</span>
          <span class="dateline-now">此刻 {{ report.current.temp }}° · {{ report.current.text }}</span>
        </div>

        <div class="days">
          <section v-for="day in report.days" :key="day.label" class="day-col">
            <header class="day-head">
              <span class="day-label">{{ day.label }}</span>
              <span class="day-date">{{ day.dateLabel }}</span>
            </header>

            <div class="day-sky">
              <WeatherGlyph :kind="day.icon" :size="38" />
              <span class="day-text">{{ day.text }}</span>
            </div>
            <p class="day-temp">{{ day.max }}<i>°</i><span>/ {{ day.min }}°</span></p>
            <span class="day-rain">降雨 {{ day.rain }}%</span>

            <div class="day-outfit">
              <span class="outfit-kicker">穿什么出门</span>
              <p class="outfit-title">{{ day.outfit.title }}</p>
              <ul class="outfit-items">
                <li v-for="item in day.outfit.items" :key="item">{{ item }}</li>
              </ul>
              <div v-if="cautions(day).length" class="outfit-tips">
                <span v-for="tip in cautions(day)" :key="tip" class="outfit-tip">{{ tip }}</span>
              </div>
            </div>
          </section>
        </div>

        <footer class="sheet-foot">
          <span>出门前照着穿，回头看看窗外。</span>
          <svg class="sheet-seal" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><ellipse cx="7" cy="9" rx="2.2" ry="2.6"/><ellipse cx="12" cy="7.4" rx="2.2" ry="2.7"/><ellipse cx="17" cy="9" rx="2.2" ry="2.6"/><path d="M12 11.6c3 0 5.4 2.4 5.4 4.6 0 2-2.4 3.4-5.4 3.4s-5.4-1.4-5.4-3.4c0-2.2 2.4-4.6 5.4-4.6Z"/></svg>
        </footer>
      </article>
    </div>

    <template #footer>
      <Button v-if="state === 'error'" @click="load(true)">再试一次</Button>
      <Button type="primary" @click="open = false">{{ state === 'ready' ? '知道了' : '先关掉' }}</Button>
    </template>
  </Modal>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { Button, Modal } from '../ui'
import WeatherGlyph from './WeatherGlyph.vue'
import { loadWeather, type WeatherDay, type WeatherReport } from '../weather'

const open = ref(false)
const state = ref<'idle' | 'loading' | 'ready' | 'error'>('idle')
const report = ref<WeatherReport | null>(null)
let requestId = 0

/** 把长句提醒压成几个小标签，扫一眼就知道要带什么。 */
function cautions(day: WeatherDay) {
  const tags: string[] = []
  if (day.rain >= 60) tags.push('带伞')
  else if (day.rain >= 30) tags.push('带把折叠伞')
  if (day.max - day.min >= 8) tags.push('带件外套')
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
  } catch {
    if (id !== requestId) return
    state.value = 'error'
  }
}

function openNote() {
  open.value = true
  if (state.value === 'idle' || state.value === 'error') void load(state.value === 'error')
}

defineExpose({ openNote })
</script>

<style scoped>
.cat-report{text-align:left}
.report-state{display:flex;flex-direction:column;align-items:center;gap:13px;padding:44px 0 36px;border:1px dashed #DDD5BC;background:#FDFAF1;text-align:center}
.report-state p{margin:0;font:400 11.5px/1.7 Georgia,'Songti SC','Noto Serif SC',serif;letter-spacing:.05em;color:#8E9078}
.state-sun{width:23px;height:23px;border-radius:50%;background:#EFC06B;box-shadow:0 0 0 6px #F1E4C2,0 0 0 12px #F7F0DC;animation:reportPulse 1.6s ease-in-out infinite}

.sheet{position:relative;padding:15px 17px 13px;border:1px solid #E5DDC5;border-radius:3px;background:linear-gradient(180deg,#FEFCF3,#FBF5E3);box-shadow:inset 0 1px 0 #FFF,0 8px 20px #46553F14;color:#4A5A48}
.sheet::before,.sheet::after{content:'';position:absolute;width:58px;height:16px;background:linear-gradient(180deg,#F2E6C2D9,#E6D6ACD9);border-left:1px dashed #FFFDF380;border-right:1px dashed #FFFDF380;box-shadow:0 2px 4px #6E5C3524;pointer-events:none}
.sheet::before{top:-8px;left:-11px;transform:rotate(-6deg)}
.sheet::after{bottom:-8px;right:-10px;transform:rotate(-4deg)}

.dateline{display:flex;align-items:baseline;justify-content:space-between;gap:10px;padding-bottom:7px;border-bottom:3px double #DCD3B6;font-size:8.5px;letter-spacing:.08em;color:#9A987D}
.dateline-place{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.dateline-now{flex:none;letter-spacing:.06em;color:#7F8A6E}

.days{display:grid;grid-template-columns:1fr 1fr;padding-top:11px}
.day-col{display:flex;flex-direction:column;min-width:0;padding-right:13px}
.day-col+.day-col{padding-right:0;padding-left:14px;border-left:1px dashed #D8CEB0}
.day-head{display:flex;align-items:baseline;gap:6px}
.day-label{font:400 13px/1 Georgia,'Songti SC','Noto Serif SC',serif;letter-spacing:.2em;color:#42533F}
.day-date{font-size:8px;letter-spacing:.04em;color:#A3A08A}

.day-sky{display:flex;align-items:center;gap:6px;margin-top:9px}
.day-text{font-size:10px;letter-spacing:.02em;color:#61735A}
.day-temp{margin:3px 0 0;font:400 27px/1 Georgia,'Songti SC','Noto Serif SC',serif;letter-spacing:-.01em;color:#3F513C}
.day-temp i{font-style:normal;font-size:12px;vertical-align:super;color:#8C9A7E}
.day-temp span{margin-left:2px;font-size:12px;color:#93A087}
.day-rain{font-size:8.5px;letter-spacing:.02em;color:#A0A189}

.day-outfit{margin-top:9px;padding:8px 9px 9px;border:1px dashed #E0D4B2;background:#FFFDF2}
.outfit-kicker{display:block;font-size:7.5px;letter-spacing:.18em;color:#B09B70}
.outfit-title{margin:4px 0 0;font:400 12px/1.45 Georgia,'Songti SC','Noto Serif SC',serif;letter-spacing:.02em;color:#3F513C;text-wrap:balance}
.outfit-items{display:flex;flex-wrap:wrap;gap:4px;margin:7px 0 0;padding:0;list-style:none}
.outfit-items li{padding:2.5px 6px;border:1px solid #DCD6BB;border-radius:3px;background:#F8F3E2;font-size:9px;line-height:1.2;letter-spacing:.02em;color:#6B7C5B}
.outfit-tips{display:flex;flex-wrap:wrap;gap:4px;margin-top:7px}
.outfit-tip{padding:2px 6px;border-radius:3px;background:#B4594C14;font-size:8.5px;line-height:1.2;letter-spacing:.02em;color:#A3625A;white-space:nowrap}

.sheet-foot{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-top:12px;padding-top:9px;border-top:1px solid #E2DABF;font:400 9px Georgia,'Songti SC','Noto Serif SC',serif;letter-spacing:.04em;color:#A29A7E}
.sheet-seal{flex:none;width:26px;height:26px;color:#B4594C;opacity:.42;transform:rotate(-12deg)}

@keyframes reportPulse{50%{opacity:.5;transform:scale(.9)}}
@media(max-width:380px){
  .sheet{padding:14px 13px 12px}
  .day-col{padding-right:10px}
  .day-col+.day-col{padding-left:11px}
  .day-temp{font-size:24px}
  .outfit-title{font-size:12px}
  .day-outfit{padding:7px 8px 8px}
}
@media(prefers-reduced-motion:reduce){.state-sun{animation:none}}
</style>
