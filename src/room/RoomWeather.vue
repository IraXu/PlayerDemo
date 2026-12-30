<template>
  <div class="weather-sheet">
    <template v-if="report">
      <section class="conditions" aria-label="当前天气">
        <WeatherSea :kind="report.current.icon" />
        <div class="place">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11Z" />
            <circle cx="12" cy="10" r="2.5" />
          </svg>
          {{ report.place }}
        </div>
        <div class="reading">
          <strong>{{ report.current.temp }}°</strong>
          <span
            >{{ report.current.text }}<small>体感 {{ report.current.feels }}°</small></span
          >
        </div>
        <div class="details">
          <span>湿度 {{ report.current.humidity }}%</span>
          <span>风速 {{ report.current.wind }} km/h</span>
        </div>
      </section>

      <table class="forecast" aria-label="今明天气与穿搭">
        <thead>
          <tr>
            <th v-for="day in days" :key="day.label" scope="col">
              {{ day.label }} <small>{{ day.dateLabel }}</small>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td v-for="day in days" :key="day.label">
              <div class="summary">
                <div class="range">{{ day.min }}°<span>–</span>{{ day.max }}°</div>
                <span class="condition"><WeatherMark :kind="day.icon" />{{ day.text }}</span>
              </div>
              <div v-if="day.comparison" class="comparison">最高温{{ day.comparison }}</div>
            </td>
          </tr>
          <tr>
            <td v-for="day in days" :key="day.label" class="rain">
              <div class="line-title">
                <svg
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                  fill="#b7e3f6"
                  stroke="currentColor"
                  stroke-width="1.8"
                >
                  <path d="M12 2Q5 11 5 15a7 7 0 0 0 14 0q0-4-7-13Z" />
                </svg>
                降水概率 {{ day.rain }}%
              </div>
              <div class="times" aria-label="预计下雨时间">
                <span v-for="slot in day.rainSlots" :key="slot">{{ slot }}</span>
              </div>
            </td>
          </tr>
          <tr class="wardrobe">
            <td v-for="day in outfits" :key="day.label" :colspan="sameOutfit ? 2 : 1">
              <div class="line-title">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.8"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  aria-hidden="true"
                >
                  <path d="M9 7a3 3 0 1 1 4 2.8q-1 .3-1 1.2v1m0 0 9.5 6q1 1.5-1 1.5h-17q-2 0-1-1.5Z" />
                </svg>
                {{ sameOutfit ? '两天都这样穿' : '穿搭建议' }}
              </div>
              <strong>{{ day.outfit.title }}</strong>
              <ul aria-label="穿搭单品">
                <li v-for="item in day.outfit.items" :key="item">{{ item }}</li>
              </ul>
            </td>
          </tr>
          <tr>
            <td v-for="day in reminders" :key="day.label" class="advice" :colspan="sameAdvice ? 2 : 1">
              <b v-if="sameOutfit && !sameAdvice">{{ day.label }}</b>{{ day.advice }}
            </td>
          </tr>
        </tbody>
      </table>

      <footer class="location">
        <span role="status">{{ geoHint }}</span>
        <button v-if="gpsReady" type="button" :disabled="locating" @click="$emit('locate')">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
            <circle cx="12" cy="12" r="7.5" />
            <circle cx="12" cy="12" r="2.7" fill="currentColor" />
            <path d="M12 1v4m0 14v4M1 12h4m14 0h4" />
          </svg>
          {{ locating ? '定位中…' : report.source === 'gps' ? '重新定位' : '用 GPS 精确定位' }}
        </button>
      </footer>
    </template>
    <div v-else class="waiting" role="status">
      <WeatherSea :kind="failed ? 'fog' : 'partly'" />
      <span>{{ failed ? '猫猫没看清天色。' : '猫猫正在看天色…' }}</span>
      <button v-if="failed" type="button" class="room-action" @click="$emit('retry')">再试一次</button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { WeatherDay, WeatherReport } from '../weather'
import WeatherMark from './WeatherMark.vue'
import WeatherSea from './WeatherSea.vue'

const props = defineProps<{
  report:
    | (Pick<WeatherReport, 'current' | 'place' | 'source'> & {
        days: (WeatherDay & { comparison: string; rainSlots: string[]; advice: string; sameOutfit: boolean })[]
      })
    | null
  failed: boolean
  geoHint: string
  gpsReady: boolean
  locating: boolean
}>()
defineEmits<{ locate: []; retry: [] }>()

// 穿法相同也可能只有一天需要带伞，单独判断提醒是否可以合并。
const days = computed(() => props.report?.days ?? [])
const sameOutfit = computed(() => days.value[1]?.sameOutfit)
const sameAdvice = computed(() => sameOutfit.value && days.value[0].advice === days.value[1].advice)
const outfits = computed(() => (sameOutfit.value ? days.value.slice(0, 1) : days.value))
const reminders = computed(() => (sameAdvice.value ? outfits.value : days.value))
</script>

<style scoped>
.weather-sheet {
  --muted: #48647e;
  --rule: 1px solid #ccdee9;
  --gap: clamp(12px, 3.4vw, 26px);
  font-variant-numeric: tabular-nums;
  line-height: 1.55;
  overflow-wrap: anywhere;
}
.conditions,
.waiting {
  position: relative;
  padding: 8px var(--edge) 66px;
  background: var(--sky);
}
.place,
.reading,
.details,
.condition,
.line-title,
.location,
.location button {
  display: flex;
  align-items: center;
}
.place,
.reading,
.details,
.waiting span {
  position: relative;
  width: 50%;
}
.place {
  text-wrap: balance;
  color: #174f78;
  font-weight: 600;
  gap: 5px;
}
.place svg,
.line-title svg,
.location svg {
  width: 17px;
  height: 17px;
  flex: none;
}
.reading {
  gap: 16px;
  margin: 6px 0 10px;
  flex-wrap: wrap;
  font-weight: 650;
  font-size: 19px;
}
.reading strong {
  font:
    600 80px/1 'Helvetica Neue',
    Arial,
    sans-serif;
  letter-spacing: -0.055em;
}
.reading small {
  display: block;
  font-weight: 500;
  font-size: 14px;
}
.details {
  flex-wrap: wrap;
  gap: 2px 16px;
  color: #234463;
}
.details span,
.weather-sheet small,
.wardrobe li {
  white-space: nowrap;
}
.forecast {
  width: calc(100% - var(--edge) * 2);
  margin: 24px auto 0;
  table-layout: fixed;
  border-collapse: collapse;
  text-align: left;
}
th,
td {
  padding: 0;
  vertical-align: top;
}
tr > :first-child:not(:only-child) {
  padding-right: var(--gap);
  border-right: var(--rule);
}
tr > :nth-child(2) {
  padding-left: var(--gap);
}
th {
  font-size: 19px;
  line-height: 1.35;
}
th small {
  font-size: 13px;
  font-weight: 400;
  color: var(--muted);
  margin-left: 5px;
}
.summary {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 3px 8px;
  flex-wrap: wrap;
  margin: 10px 0 2px;
}
.condition {
  gap: 6px;
  font-weight: 600;
}
.condition svg {
  width: 32px;
  height: 32px;
}
.range {
  font-size: 29px;
  font-weight: 600;
  line-height: 1.2;
  white-space: nowrap;
  letter-spacing: -0.035em;
}
.range span {
  color: #7897b1;
  padding: 0 0.24em;
  font-weight: 400;
}
.comparison,
.times,
.advice {
  font-size: 13px;
  color: var(--muted);
}
.rain {
  padding: 16px 0 18px;
}
.line-title {
  gap: 5px;
  color: #006aae;
  font-weight: 650;
}
.times {
  display: flex;
  flex-wrap: wrap;
  gap: 0 10px;
  margin-top: 4px;
}
.times span {
  text-wrap: pretty;
}
.wardrobe td {
  border-top: var(--rule);
  padding-top: 16px;
}
.wardrobe strong {
  display: block;
  font-size: 16px;
  margin: 6px 0 3px;
  word-break: keep-all;
}
ul {
  list-style: none;
  text-wrap: balance;
  margin: 0;
  padding: 0;
}
li {
  display: inline;
}
li:not(:last-child)::after {
  content: '·';
  margin: 0 0.2em;
  color: #6889a6;
}
.advice {
  padding-top: 5px;
  text-wrap: balance;
}
.advice b {
  color: var(--ink);
  margin-right: 0.4em;
}
.location {
  justify-content: space-between;
  gap: 10px;
  margin: 20px var(--edge) 0;
  border-top: var(--rule);
  padding: 8px 0 12px;
  min-height: 62px;
  font-size: 13px;
  color: var(--muted);
}
.location button {
  gap: 6px;
  flex: none;
  background: none;
  padding: 0;
  border: 0;
  color: var(--blue);
  min-height: 44px;
  font-weight: 650;
}
.location button:disabled {
  color: var(--muted);
}
.location button:hover {
  text-decoration: underline;
  text-underline-offset: 4px;
}
.waiting {
  min-height: 218px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
  gap: 12px;
  font-weight: 600;
  font-size: 16px;
}
@media (min-width: 561px) and (max-height: 780px) {
  .conditions {
    padding: 4px var(--edge) 58px;
  }
  .reading strong {
    font-size: 68px;
  }
  .forecast {
    margin-top: 16px;
  }
  .rain {
    padding: 10px 0 12px;
  }
  .wardrobe td {
    padding-top: 12px;
  }
  .location {
    margin-top: 14px;
    padding: 4px 0 6px;
    min-height: 54px;
  }
}
@media (max-width: 560px) {
  .weather-sheet {
    font-size: 13px;
  }
  .conditions {
    padding: 3px var(--edge) 54px;
  }
  .place {
    width: 64%;
  }
  .reading {
    gap: 4px 10px;
    margin: 6px 0;
    font-size: 15px;
  }
  .reading strong {
    font-size: clamp(44px, 13.7vw, 68px);
  }
  .reading small,
  .details,
  .location,
  .comparison,
  .times,
  .advice,
  th small {
    font-size: 12px;
  }
  .details {
    gap: 1px 9px;
    width: 55%;
  }
  .forecast {
    margin-top: 18px;
  }
  th {
    font-size: 17px;
  }
  .summary {
    flex-direction: column-reverse;
    align-items: flex-start;
    margin: 7px 0 3px;
  }
  .condition svg {
    width: 25px;
    height: 25px;
  }
  .range {
    font-size: 24px;
  }
  .rain {
    padding: 12px 0 14px;
  }
  .wardrobe td {
    padding-top: 12px;
  }
  .wardrobe strong {
    font-size: 14px;
  }
  .location {
    margin-top: 16px;
    min-height: 52px;
    padding: 4px 0 7px;
  }
  .waiting {
    min-height: 190px;
  }
}
@media (max-width: 360px) {
  .weather-sheet {
    --gap: 10px;
  }
  .range {
    font-size: 21px;
  }
  th small {
    margin-left: 2px;
    font-size: 11px;
  }
  .line-title {
    gap: 3px;
  }
}
</style>
