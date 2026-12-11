<template>
  <Modal v-model:open="open" variant="winter" title="今日猫报" :width="448">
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
        <div class="mast">
          <span class="mast-rule" aria-hidden="true"></span>
          <span class="mast-name">猫爪气象</span>
          <span class="mast-rule" aria-hidden="true"></span>
        </div>

        <div class="dateline">
          <span>{{ report.place }}</span>
          <span class="dateline-right">PAWCAST · {{ report.days[0].dateLabel }}</span>
        </div>

        <div class="headline">
          <div class="headline-copy">
            <span class="headline-now">此刻 · {{ report.current.text }}</span>
            <p class="headline-temp">{{ report.current.temp }}<i>°</i></p>
            <span class="headline-meta">
              体感 {{ report.current.feels }}°
              <template v-if="report.current.humidity"> · 湿度 {{ report.current.humidity }}%</template>
              <template v-if="report.current.wind"> · 风 {{ report.current.wind }}km/h</template>
            </span>
          </div>
          <div class="headline-icon">
            <span class="headline-glyph"><WeatherGlyph :kind="report.current.icon" :size="66" /></span>
            <span class="headline-caption">窗外的天色</span>
          </div>
        </div>

        <div class="report-days">
          <div v-for="day in report.days" :key="day.label" class="day-col">
            <span class="day-name">{{ day.label }} <i>{{ day.dateLabel }}</i></span>
            <div class="day-body">
              <WeatherGlyph :kind="day.icon" :size="30" />
              <div class="day-copy">
                <strong>{{ day.text }}</strong>
                <span class="day-range">{{ day.max }}<i>°</i> / {{ day.min }}<i>°</i></span>
                <span class="day-rain">降雨 {{ day.rain }}%</span>
              </div>
            </div>
          </div>
        </div>

        <section class="outfit">
          <h3 class="outfit-head">
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><ellipse cx="7" cy="9" rx="2.2" ry="2.6"/><ellipse cx="12" cy="7.4" rx="2.2" ry="2.7"/><ellipse cx="17" cy="9" rx="2.2" ry="2.6"/><path d="M12 11.6c3 0 5.4 2.4 5.4 4.6 0 2-2.4 3.4-5.4 3.4s-5.4-1.4-5.4-3.4c0-2.2 2.4-4.6 5.4-4.6Z"/></svg>
            猫掌柜的穿衣提醒
          </h3>
          <div v-for="day in report.days" :key="day.label" class="outfit-row">
            <span class="outfit-day">{{ day.label }}</span>
            <div class="outfit-copy">
              <strong>{{ day.outfit.title }}</strong>
              <ul class="outfit-items">
                <li v-for="item in day.outfit.items" :key="item">{{ item }}</li>
              </ul>
              <p class="outfit-note">{{ day.outfit.note }}</p>
            </div>
          </div>
        </section>

        <footer class="sheet-foot">
          <span>天色会变，出门前再看一眼窗外。</span>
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
import { loadWeather, type WeatherReport } from '../weather'

const open = ref(false)
const state = ref<'idle' | 'loading' | 'ready' | 'error'>('idle')
const report = ref<WeatherReport | null>(null)
let requestId = 0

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
.report-state{display:flex;flex-direction:column;align-items:center;gap:13px;padding:46px 0 38px;border:1px dashed #DDD5BC;background:#FDFAF1;text-align:center}
.report-state p{margin:0;font:400 11.5px/1.7 Georgia,'Songti SC','Noto Serif SC',serif;letter-spacing:.05em;color:#8E9078}
.state-sun{width:23px;height:23px;border-radius:50%;background:#EFC06B;box-shadow:0 0 0 6px #F1E4C2,0 0 0 12px #F7F0DC;animation:reportPulse 1.6s ease-in-out infinite}

.sheet{position:relative;padding:19px 20px 15px;border:1px solid #E5DDC5;border-radius:3px;background:linear-gradient(180deg,#FEFCF3,#FBF5E3);box-shadow:inset 0 1px 0 #FFF,0 8px 20px #46553F14;color:#4A5A48}
.sheet::before,.sheet::after{content:'';position:absolute;width:64px;height:17px;background:linear-gradient(180deg,#F2E6C2D9,#E6D6ACD9);border-left:1px dashed #FFFDF380;border-right:1px dashed #FFFDF380;box-shadow:0 2px 4px #6E5C3524;pointer-events:none}
.sheet::before{top:-9px;left:-13px;transform:rotate(-6deg)}
.sheet::after{bottom:-8px;right:-11px;transform:rotate(-4deg)}

.mast{display:flex;align-items:center;gap:10px}
.mast-rule{flex:1;height:1px;background:linear-gradient(90deg,#E4DCC2,#CEC4A4,#E4DCC2)}
.mast-name{flex:none;font:400 11px/1 Georgia,'Songti SC','Noto Serif SC',serif;letter-spacing:.4em;text-indent:.4em;color:#6C7B5D}

.dateline{display:flex;align-items:baseline;justify-content:space-between;gap:10px;margin-top:9px;padding:4px 0 5px;border-top:1px solid #E0D8BE;border-bottom:3px double #DCD3B6;font-size:8px;letter-spacing:.1em;color:#9A987D}
.dateline-right{flex:none;letter-spacing:.14em}

.headline{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:13px 0 11px}
.headline-copy{min-width:0}
.headline-now{display:block;font-size:9px;letter-spacing:.14em;color:#9A977B}
.headline-temp{margin:3px 0 0;font:400 50px/.95 Georgia,'Songti SC','Noto Serif SC',serif;letter-spacing:-.02em;color:#41513F}
.headline-temp i{font-style:normal;font-size:21px;vertical-align:super;margin-left:1px;color:#8E9C80}
.headline-meta{display:block;margin-top:7px;font-size:9px;letter-spacing:.02em;color:#939A82}
.headline-icon{flex:none;display:flex;flex-direction:column;align-items:center;gap:6px;padding-left:15px;border-left:1px dashed #DCD3B6}
.headline-glyph{display:grid;place-items:center;width:78px;height:78px;border:1px dashed #D8CFB2;border-radius:50%}
.headline-caption{font:400 8px/1 Georgia,'Songti SC','Noto Serif SC',serif;letter-spacing:.18em;text-indent:.18em;color:#A8A48A}

.report-days{display:grid;grid-template-columns:1fr 1fr;padding-top:11px;border-top:1px solid #E2DABF}
.day-col{display:flex;flex-direction:column;gap:6px;padding-right:12px}
.day-col+.day-col{padding-right:0;padding-left:13px;border-left:1px dashed #D8CEB0}
.day-name{display:flex;align-items:baseline;gap:5px;font:400 10px/1 Georgia,'Songti SC','Noto Serif SC',serif;letter-spacing:.16em;color:#6C7C5D}
.day-name i{font-style:normal;font-size:8px;letter-spacing:.04em;color:#A3A08A}
.day-body{display:flex;align-items:center;gap:8px}
.day-copy{display:flex;flex-direction:column;gap:1px;min-width:0}
.day-copy strong{font-weight:400;font-size:10px;letter-spacing:.02em;color:#5C6E54}
.day-range{font:400 15px/1.15 Georgia,'Songti SC','Noto Serif SC',serif;color:#45573F}
.day-range i{font-style:normal;font-size:9px;vertical-align:super;color:#93A087}
.day-rain{font-size:8.5px;letter-spacing:.02em;color:#A0A189}

.outfit{margin-top:13px;padding-top:11px;border-top:3px double #DCD3B6}
.outfit-head{display:flex;align-items:center;gap:5px;margin:0 0 6px;font-size:9px;font-weight:400;letter-spacing:.18em;color:#96906F}
.outfit-head svg{flex:none;width:10px;height:10px;color:#BC9C68}
.outfit-row{display:flex;align-items:flex-start;gap:11px;padding:8px 0 7px}
.outfit-row+.outfit-row{border-top:1px dashed #E0D7BC}
.outfit-day{flex:none;width:26px;padding-top:3px;font:400 9.5px/1 Georgia,'Songti SC','Noto Serif SC',serif;letter-spacing:.1em;color:#B08A56}
.outfit-copy{min-width:0}
.outfit-copy strong{display:block;font:400 13.5px/1.5 Georgia,'Songti SC','Noto Serif SC',serif;letter-spacing:.03em;color:#42523E}
.outfit-items{display:flex;flex-wrap:wrap;gap:0 8px;margin:5px 0 0;padding:0;list-style:none;font-size:9.5px;color:#75835F}
.outfit-items li{position:relative}
.outfit-items li+li::before{content:'·';position:absolute;left:-6px;color:#B9AE8C}
.outfit-note{margin:5px 0 0;font-size:9.5px;line-height:1.75;color:#929B80}

.sheet-foot{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-top:9px;padding-top:9px;border-top:1px solid #E2DABF;font:400 9.5px Georgia,'Songti SC','Noto Serif SC',serif;letter-spacing:.05em;color:#A29A7E}
.sheet-seal{flex:none;width:29px;height:29px;color:#B4594C;opacity:.45;transform:rotate(-12deg)}

@keyframes reportPulse{50%{opacity:.5;transform:scale(.9)}}
@media(max-width:380px){
  .sheet{padding:17px 15px 13px}
  .headline-temp{font-size:44px}
  .headline-glyph{width:68px;height:68px}
  .headline-icon{padding-left:11px}
  .day-col{padding-right:9px}
  .day-col+.day-col{padding-left:10px}
  .outfit-copy strong{font-size:12.5px}
}
@media(prefers-reduced-motion:reduce){.state-sun{animation:none}}
</style>
