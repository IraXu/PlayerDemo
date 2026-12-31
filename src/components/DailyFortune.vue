<template>
  <Modal v-model:open="open" :variant="legacy ? 'winter' : 'room'" :title="copy.fortuneTitle" :width="444" :show-footer="false">
    <section v-if="!legacy" class="daily-ticket">
      <header><time :datetime="isoDate">{{ isoDate }}　{{ weekdayLabel }}</time>第 {{ issueNo }} 签</header>
      <template v-if="!revealed">
        <ActivityArt kind="fortune"/>
        <p>今天，会收到怎样的鼓励？</p>
        <button class="room-action" @click="reveal">拆开{{ copy.fortuneTitle }}</button>
      </template>
      <template v-else>
        <div ref="openedRef" tabindex="-1" aria-live="polite">
          <strong>{{ fortune.level }}</strong>
          <blockquote>{{ fortune.line }}</blockquote>
        </div>
        <button class="daily-task" :aria-pressed="todoDone" @click="toggleTodo">
          <span aria-hidden="true">{{ todoDone ? '✓' : '' }}</span>
          {{ fortune.todo }}
        </button>
        <button class="room-action" @click="open = false">收好今日签</button>
      </template>
    </section>
    <div v-else class="fortune-shell" :class="{ 'is-opened': revealed }">
      <span class="fortune-glow glow-a" aria-hidden="true"></span>
      <span class="fortune-glow glow-b" aria-hidden="true"></span>

      <header class="fortune-masthead">
        <div class="fortune-heading">
          <h2 class="fortune-title">{{ copy.fortuneTitle }}</h2>
          <span class="fortune-subtitle">{{ copy.title }} · 每日签文</span>
        </div>
        <time class="fortune-date" :datetime="isoDate">
          <span class="fortune-day">{{ dayNumber }}</span>
          <span class="fortune-date-copy">{{ monthLabel }}<br />{{ weekdayLabel }}</span>
        </time>
      </header>

      <section v-if="!revealed" class="fortune-sealed" aria-labelledby="fortune-question">
        <div class="slip slip-sealed">
          <FortunePeekArtwork class="slip-cat" :animal="animal" />
          <div class="slip-rule">
            <span>今日签文</span>
            <i>第 {{ issueNo }} 签</i>
          </div>
          <span class="sealed-stamp" aria-hidden="true">{{ copy.fortuneSeal }}</span>
          <div class="sealed-copy">
            <h3 id="fortune-question">今天，会收到<br />怎样的鼓励？</h3>
            <p>每天一支，留给正在认真生活的你。</p>
          </div>
          <div class="slip-perf" aria-hidden="true">
            <i></i>
            <svg viewBox="0 0 24 24">
              <path d="M6.2 16.6c2.6-4.2 9-4.2 11.6 0 2 3.2-1.2 5.4-5.8 5.4s-7.8-2.2-5.8-5.4Z" />
              <ellipse cx="4.6" cy="10.4" rx="2.2" ry="2.8" transform="rotate(-22 4.6 10.4)" />
              <ellipse cx="9.4" cy="6.2" rx="2.3" ry="3" transform="rotate(-8 9.4 6.2)" />
              <ellipse cx="14.6" cy="6.2" rx="2.3" ry="3" transform="rotate(8 14.6 6.2)" />
              <ellipse cx="19.4" cy="10.4" rx="2.2" ry="2.8" transform="rotate(22 19.4 10.4)" />
            </svg>
            <i></i>
          </div>
          <div class="slip-stub">
            <span>{{ copy.title }}</span>
            <span class="stub-mark">每天一支 · 只留给你</span>
          </div>
        </div>

        <button class="fortune-cta fortune-draw" type="button" @click="reveal">
          <svg class="cta-icon" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M6.2 16.6c2.6-4.2 9-4.2 11.6 0 2 3.2-1.2 5.4-5.8 5.4s-7.8-2.2-5.8-5.4Z" />
            <ellipse cx="4.6" cy="10.4" rx="2.2" ry="2.8" transform="rotate(-22 4.6 10.4)" />
            <ellipse cx="9.4" cy="6.2" rx="2.3" ry="3" transform="rotate(-8 9.4 6.2)" />
            <ellipse cx="14.6" cy="6.2" rx="2.3" ry="3" transform="rotate(8 14.6 6.2)" />
            <ellipse cx="19.4" cy="10.4" rx="2.2" ry="2.8" transform="rotate(22 19.4 10.4)" />
          </svg>
          <span>拆开{{ copy.fortuneTitle }}</span>
          <svg class="cta-arrow" viewBox="0 0 20 20" aria-hidden="true">
            <path d="M4 10h11m-4.5-4.5L15 10l-4.5 4.5" />
          </svg>
        </button>
        <p class="fortune-footnote">{{ copy.fortuneNote }}</p>
      </section>

      <section v-else class="fortune-opened">
        <div
          ref="openedRef"
          class="slip slip-opened"
          :class="levelTone"
          tabindex="-1"
          aria-live="polite"
        >
          <FortunePeekArtwork class="slip-cat" :animal="animal" happy />
          <div class="slip-rule">
            <span>{{ companion }}给你的今日签文</span>
            <i>第 {{ issueNo }} 签</i>
          </div>

          <div class="luck-head">
            <strong class="luck-seal"><span>{{ fortune.level }}</span></strong>
            <span class="luck-paws" aria-hidden="true">
              <svg
                v-for="index in 5"
                :key="index"
                class="luck-paw"
                :class="{ filled: index <= levelPaws }"
                viewBox="0 0 24 24"
              >
                <path d="M6.2 16.6c2.6-4.2 9-4.2 11.6 0 2 3.2-1.2 5.4-5.8 5.4s-7.8-2.2-5.8-5.4Z" />
                <ellipse cx="4.6" cy="10.4" rx="2.2" ry="2.8" transform="rotate(-22 4.6 10.4)" />
                <ellipse cx="9.4" cy="6.2" rx="2.3" ry="3" transform="rotate(-8 9.4 6.2)" />
                <ellipse cx="14.6" cy="6.2" rx="2.3" ry="3" transform="rotate(8 14.6 6.2)" />
                <ellipse cx="19.4" cy="10.4" rx="2.2" ry="2.8" transform="rotate(22 19.4 10.4)" />
              </svg>
            </span>
          </div>

          <blockquote class="luck-line">{{ fortune.line }}</blockquote>

          <div class="slip-perf" aria-hidden="true">
            <i></i>
            <svg viewBox="0 0 24 24">
              <path d="M6.2 16.6c2.6-4.2 9-4.2 11.6 0 2 3.2-1.2 5.4-5.8 5.4s-7.8-2.2-5.8-5.4Z" />
              <ellipse cx="4.6" cy="10.4" rx="2.2" ry="2.8" transform="rotate(-22 4.6 10.4)" />
              <ellipse cx="9.4" cy="6.2" rx="2.3" ry="3" transform="rotate(-8 9.4 6.2)" />
              <ellipse cx="14.6" cy="6.2" rx="2.3" ry="3" transform="rotate(8 14.6 6.2)" />
              <ellipse cx="19.4" cy="10.4" rx="2.2" ry="2.8" transform="rotate(22 19.4 10.4)" />
            </svg>
            <i></i>
          </div>

          <div class="todo-stub" :class="{ 'is-done': todoDone }">
            <button
              class="todo-toggle"
              type="button"
              :aria-pressed="todoDone"
              :title="todoDone ? '点一下可以取消' : '做完就打个勾'"
              @click="toggleTodo"
            >
              <span class="todo-box" aria-hidden="true">
                <svg viewBox="0 0 20 20">
                  <path d="m4.8 10.5 3.4 3.5 7.2-8" />
                </svg>
              </span>
              <span class="todo-copy">
                <span class="todo-head">
                  <span class="todo-kicker">今天可以做的小事</span>
                  <span class="todo-state" aria-hidden="true">{{ todoDone ? '已做到' : '点一下打勾' }}</span>
                </span>
                <span class="todo-text">{{ fortune.todo }}</span>
              </span>
            </button>
          </div>
        </div>

        <button class="fortune-cta" type="button" @click="open = false">
          <svg class="cta-icon cta-heart" viewBox="0 0 20 20" aria-hidden="true">
            <path d="M10 16.4C2.8 11.5 3.6 5.4 7 5.4c1.4 0 2.4.8 3 1.8.6-1 1.6-1.8 3-1.8 3.4 0 4.2 6.1-3 11Z" />
          </svg>
          <span>收好这份鼓励</span>
        </button>
        <p class="fortune-footnote">今天这支已为你留好，随时可以回来读。</p>
      </section>
    </div>
  </Modal>
</template>

<script setup lang="ts">
import { legacy } from '../room/layout'
import { computed, nextTick, ref, watch, onBeforeUnmount } from 'vue'
import ActivityArt from '../room/ActivityArt.vue'
import { Modal } from '../ui'
import FortunePeekArtwork from './FortunePeekArtwork.vue'
import { fortuneFor } from '../fortune'
import { playBearCall, playChirp, playReveal } from '../sfx'
import { copy, isBear, theme } from '../theme'

const props = defineProps<{ today: Date }>()
const open = ref(false)
const today = ref(new Date())
const revealed = ref(false)
const todoDone = ref(false)
const openedRef = ref<HTMLElement | null>(null)

const fortune = computed(() => fortuneFor(theme.value, today.value))
const animal = computed(() => (isBear.value ? 'bear' : 'cat'))
const companion = computed(() => (isBear.value ? '小熊' : '猫猫'))

const dayNumber = computed(() => String(today.value.getDate()).padStart(2, '0'))
const monthLabel = computed(() => `${today.value.getMonth() + 1}月`)
const weekdayLabel = computed(
  () => `周${'日一二三四五六'[today.value.getDay()]}`,
)
const isoDate = computed(() => {
  const date = today.value
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${date.getFullYear()}-${month}-${day}`
})
const issueNo = computed(() => {
  const date = today.value
  const dayOfYear = Math.floor(
    (Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) - Date.UTC(date.getFullYear(), 0, 0)) / 86_400_000,
  )
  return String(dayOfYear).padStart(3, '0')
})

const PAW_SCORES: Record<string, number> = { 大吉: 5, 中吉: 4, 小吉: 3, 吉: 3, 平: 2 }
const levelPaws = computed(() => PAW_SCORES[fortune.value.level] ?? 3)
const levelTone = computed(() => {
  if (fortune.value.level === '大吉') return 'tone-great'
  if (fortune.value.level === '中吉') return 'tone-good'
  if (fortune.value.level === '平') return 'tone-calm'
  return 'tone-lucky'
})

function noteKeys(date: Date) {
  const id = `${theme.value}:${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`
  return { note: `office-fortune:${id}`, todo: `office-fortune-todo:${id}` }
}

function readProgress(date: Date) {
  const keys = noteKeys(date)
  try {
    if (localStorage.getItem(keys.note) === 'read') {
      return localStorage.getItem(keys.todo) === 'done' ? 'done' : 'read'
    }
  } catch {
    /* 本机存储不可用时，保留当前页面的打卡状态。 */
  }
  return 'new'
}

const progress = ref<'new' | 'read' | 'done'>('new')
function refreshProgress() {
  progress.value = readProgress(props.today)
}
watch(() => noteKeys(props.today).note, refreshProgress, { immediate: true })
window.addEventListener('storage', refreshProgress)
onBeforeUnmount(() => window.removeEventListener('storage', refreshProgress))

function openNote() {
  today.value = new Date()
  revealed.value = progress.value !== 'new'
  todoDone.value = progress.value === 'done'
  open.value = true
}

function reveal() {
  if (revealed.value) return
  revealed.value = true
  todoDone.value = false
  try {
    localStorage.setItem(noteKeys(today.value).note, 'read')
    localStorage.removeItem(noteKeys(today.value).todo)
  } catch {
    /* Keep the note available in memory when storage is blocked. */
  }
  if (noteKeys(today.value).note === noteKeys(props.today).note) progress.value = 'read'
  playReveal()
  if (isBear.value) playBearCall(0.16)
  else playChirp(0.16)
  void nextTick(() => openedRef.value?.focus({ preventScroll: true }))
}

function toggleTodo() {
  todoDone.value = !todoDone.value
  if (noteKeys(today.value).note === noteKeys(props.today).note) progress.value = todoDone.value ? 'done' : 'read'
  try {
    if (todoDone.value) localStorage.setItem(noteKeys(today.value).todo, 'done')
    else localStorage.removeItem(noteKeys(today.value).todo)
  } catch {
    /* The check mark still works for this visit. */
  }
}

defineExpose({ open, openNote, progress })
</script>

<style scoped>
.fortune-shell {
  --f-paper: #fcfaf2;
  --f-card: #fffdf7;
  --f-ink: #2f463a;
  --f-muted: #6b7a65;
  --f-pine: #526e57;
  --f-pine-deep: #435c48;
  --f-clay: #ad5641;
  --f-line: #e6dcc8;
  --pad: 24px;
  position: relative;
  max-height: calc(90svh - 2px);
  overflow-x: hidden;
  overflow-y: auto;
  overscroll-behavior: contain;
  scrollbar-width: thin;
  padding-bottom: 2px;
  color: var(--f-ink);
  background:
    radial-gradient(circle at 92% 2%, rgba(246, 217, 160, 0.32), transparent 26%),
    radial-gradient(circle at 2% 98%, rgba(176, 201, 170, 0.2), transparent 30%),
    var(--f-paper);
  font-family: -apple-system, BlinkMacSystemFont, 'PingFang SC', 'Microsoft YaHei', sans-serif;
}
.fortune-glow {
  position: absolute;
  z-index: 0;
  border-radius: 50%;
  pointer-events: none;
  filter: blur(2px);
}
.glow-a {
  top: 90px;
  right: -58px;
  width: 170px;
  height: 170px;
  background: radial-gradient(circle, rgba(230, 184, 115, 0.16), transparent 68%);
}
.glow-b {
  top: 300px;
  left: -70px;
  width: 184px;
  height: 184px;
  background: radial-gradient(circle, rgba(150, 181, 154, 0.14), transparent 68%);
}

.fortune-masthead {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 22px 76px 10px 24px;
}
.fortune-heading {
  display: flex;
  flex-direction: column;
  gap: 5px;
  min-width: 0;
}
.fortune-title {
  margin: 0;
  color: #30493b;
  font-family: 'Songti SC', STSong, 'Source Han Serif SC', SimSun, serif;
  font-size: 22px;
  font-weight: 600;
  letter-spacing: 0.12em;
  line-height: 1.1;
}
.fortune-subtitle {
  color: #918168;
  font-size: 9.5px;
  font-weight: 500;
  letter-spacing: 0.12em;
  line-height: 1.3;
  white-space: nowrap;
}
.fortune-date {
  display: flex;
  flex: none;
  align-items: center;
  gap: 8px;
  color: #657a64;
  font-variant-numeric: tabular-nums;
}
.fortune-day {
  color: #405c49;
  font-family: 'Songti SC', STSong, 'Source Han Serif SC', SimSun, serif;
  font-size: 31px;
  font-weight: 600;
  letter-spacing: -0.02em;
  line-height: 0.95;
}
.fortune-date-copy {
  padding-left: 8px;
  border-left: 1px dashed #c9bda5;
  color: #7b8874;
  font-size: 10px;
  line-height: 1.5;
}

.fortune-sealed,
.fortune-opened {
  position: relative;
  z-index: 1;
  padding: 0 var(--pad) 18px;
}

.slip {
  position: relative;
  border: 1px solid var(--f-line);
  border-radius: 18px;
  background: var(--f-card);
  box-shadow:
    0 14px 30px rgba(55, 68, 44, 0.08),
    0 2px 5px rgba(55, 68, 44, 0.04),
    0 1px 0 rgba(255, 255, 255, 0.9) inset;
}
.slip::before {
  position: absolute;
  inset: 0;
  border-radius: inherit;
  background-image: radial-gradient(rgba(179, 160, 124, 0.2) 0.55px, transparent 0.7px);
  background-size: 6px 6px;
  content: '';
  opacity: 0.36;
  pointer-events: none;
}
.slip-cat {
  position: absolute;
  z-index: 2;
  top: -66px;
  left: 50%;
  width: 172px;
  height: auto;
  pointer-events: none;
  filter: drop-shadow(0 5px 5px rgba(47, 62, 47, 0.12));
  transform: translateX(-50%);
}
.slip-sealed {
  margin-top: 66px;
  padding: 56px var(--pad) 0;
  text-align: center;
}
.slip-opened {
  margin-top: 66px;
  padding: 50px var(--pad) 0;
  text-align: center;
  outline: none;
  animation: slipOpen 0.46s cubic-bezier(0.2, 0.8, 0.2, 1) both;
}
.slip-opened:focus,
.slip-opened:focus-visible {
  outline: none;
}

.slip-rule {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  color: #96866d;
  font-size: 9.5px;
  font-weight: 500;
  letter-spacing: 0.1em;
  line-height: 1.4;
  text-align: left;
  white-space: nowrap;
}
.slip-rule i {
  font-style: normal;
  font-weight: 500;
  letter-spacing: 0.06em;
}
.slip-sealed .slip-rule {
  padding-right: 48px;
}
.sealed-stamp {
  position: absolute;
  z-index: 1;
  top: 54px;
  right: 22px;
  display: grid;
  width: 42px;
  height: 42px;
  place-items: center;
  border: 1.5px solid rgba(173, 86, 65, 0.72);
  border-radius: 50%;
  color: var(--f-clay);
  background: rgba(253, 246, 236, 0.7);
  font-family: 'Songti SC', STSong, 'Source Han Serif SC', SimSun, serif;
  font-size: 20px;
  font-weight: 600;
  line-height: 1;
  outline: 1px dashed rgba(173, 86, 65, 0.34);
  outline-offset: 3px;
  transform: rotate(8deg);
}
.sealed-copy {
  position: relative;
  z-index: 1;
  padding: 25px 10px 23px;
}
.sealed-copy h3 {
  margin: 0;
  color: #314c3d;
  font-family: 'Songti SC', STSong, 'Source Han Serif SC', SimSun, serif;
  font-size: 25px;
  font-weight: 600;
  letter-spacing: 0.08em;
  line-height: 1.52;
  text-wrap: balance;
}
.sealed-copy p {
  margin: 11px 0 0;
  color: #6f7e69;
  font-size: 12.5px;
  letter-spacing: 0.02em;
  line-height: 1.7;
}

.slip-perf {
  position: relative;
  display: flex;
  align-items: center;
  gap: 11px;
  height: 22px;
  margin: 0 calc(var(--pad) * -1);
  padding: 0 19px;
  color: #bdae94;
}
.slip-perf::before,
.slip-perf::after {
  position: absolute;
  top: 50%;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: var(--f-paper);
  content: '';
  transform: translateY(-50%);
}
.slip-perf::before { left: -9px; }
.slip-perf::after { right: -9px; }
.slip-perf i {
  flex: 1;
  height: 1px;
  background: repeating-linear-gradient(90deg, #d8ccb6 0 4px, transparent 4px 8px);
}
.slip-perf svg {
  flex: none;
  width: 17px;
  height: 17px;
  fill: currentColor;
}
.slip-stub {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin: 0 calc(var(--pad) * -1);
  padding: 11px var(--pad) 14px;
  color: #8c7d63;
  font-size: 9.5px;
  font-weight: 500;
  letter-spacing: 0.08em;
  line-height: 1.5;
  white-space: nowrap;
}
.stub-mark {
  color: #aa9168;
  letter-spacing: 0.05em;
}

.fortune-cta {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 9px;
  width: 100%;
  min-height: 50px;
  margin-top: 16px;
  padding: 11px 20px;
  border: 1px solid #48614c;
  border-radius: 14px;
  color: #fffaf0;
  background: linear-gradient(180deg, #607b63, #4f6a54);
  box-shadow:
    0 9px 18px rgba(61, 87, 64, 0.18),
    0 1px 0 rgba(255, 255, 255, 0.16) inset;
  font-size: 14px;
  font-weight: 500;
  letter-spacing: 0.08em;
  line-height: 1.4;
  transition: transform 0.18s ease, background 0.18s ease, box-shadow 0.18s ease;
}
.fortune-cta:hover {
  background: linear-gradient(180deg, #58745c, #465f4b);
  box-shadow:
    0 11px 22px rgba(61, 87, 64, 0.23),
    0 1px 0 rgba(255, 255, 255, 0.16) inset;
  transform: translateY(-1px);
}
.fortune-cta:active {
  transform: translateY(1px);
  box-shadow: 0 5px 12px rgba(61, 87, 64, 0.16);
}
.fortune-cta:focus-visible,
.todo-toggle:focus-visible {
  outline: 2px solid #8ca27e;
  outline-offset: 3px;
}
.cta-icon {
  flex: none;
  width: 20px;
  height: 20px;
  fill: currentColor;
}
.cta-heart {
  fill: #f4c9ad;
}
.cta-arrow {
  width: 18px;
  height: 18px;
  margin-left: 2px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.6;
  stroke-linecap: round;
  stroke-linejoin: round;
  transition: transform 0.2s ease;
}
.fortune-draw:hover .cta-arrow {
  transform: translateX(3px);
}
.fortune-footnote {
  margin: 10px 0 0;
  color: #6f7d69;
  font-size: 11px;
  line-height: 1.65;
  text-align: center;
}

.fortune-opened {
  padding-bottom: 20px;
}
.luck-head {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 9px;
  margin-top: 14px;
}
.luck-seal {
  position: relative;
  display: grid;
  width: 64px;
  height: 64px;
  place-items: center;
  border: 1.6px solid var(--level-color, #ad5641);
  border-radius: 15px;
  color: var(--level-color, #ad5641);
  background: var(--level-soft, #f7ebe4);
  box-shadow: inset 0 0 0 2px rgba(255, 253, 247, 0.5);
  font-family: 'Songti SC', STSong, 'Source Han Serif SC', SimSun, serif;
  font-size: 24px;
  font-weight: 700;
  line-height: 1;
  transform: rotate(-3deg);
  animation: stampPop 0.46s 0.06s cubic-bezier(0.2, 1.25, 0.4, 1) both;
}
.luck-seal::before {
  position: absolute;
  inset: 4px;
  border: 1px dashed currentColor;
  border-radius: 10px;
  content: '';
  opacity: 0.36;
}
.luck-seal span {
  position: relative;
  z-index: 1;
  writing-mode: vertical-rl;
  text-orientation: upright;
  letter-spacing: 0.06em;
  line-height: 1;
}
.tone-great { --level-color: #ad4f3a; --level-soft: #f8e9e2; }
.tone-good { --level-color: #b2633e; --level-soft: #f8ede3; }
.tone-lucky { --level-color: #4e7359; --level-soft: #e9f1e7; }
.tone-calm { --level-color: #5e7972; --level-soft: #e8f0ed; }

.luck-paws {
  display: flex;
  align-items: center;
  gap: 6px;
}
.luck-paw {
  width: 15px;
  height: 15px;
  fill: transparent;
  stroke: #d3c6ae;
  stroke-width: 1.1;
}
.luck-paw.filled {
  fill: var(--level-color);
  stroke: var(--level-color);
  animation: pawIn 0.32s cubic-bezier(0.2, 1.2, 0.4, 1) both;
}
.luck-paw.filled:nth-child(2) { animation-delay: 0.08s; }
.luck-paw.filled:nth-child(3) { animation-delay: 0.14s; }
.luck-paw.filled:nth-child(4) { animation-delay: 0.2s; }
.luck-paw.filled:nth-child(5) { animation-delay: 0.26s; }

.luck-line {
  max-width: 17em;
  margin: 16px auto 0;
  color: #2c4437;
  font-family: 'Songti SC', STSong, 'Source Han Serif SC', SimSun, serif;
  font-size: 19px;
  font-weight: 500;
  letter-spacing: 0.045em;
  line-height: 1.9;
  text-align: center;
  text-wrap: balance;
  animation: softRise 0.42s 0.12s ease both;
}
.slip-opened .slip-perf {
  margin-top: 18px;
}

.todo-stub {
  margin: 0 calc(var(--pad) * -1);
  padding: 14px var(--pad) 18px;
  border-radius: 0 0 17px 17px;
  background: linear-gradient(180deg, #f7f6ee, #eff2e4);
  text-align: left;
  transition: background 0.25s ease;
  animation: softRise 0.42s 0.2s ease both;
}
.todo-stub.is-done {
  background: linear-gradient(180deg, #eff4e9, #e7efe1);
}
.todo-toggle {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  width: 100%;
  padding: 12px 13px 13px;
  border: 1px solid #d8e0cf;
  border-radius: 14px;
  color: inherit;
  background: rgba(255, 253, 247, 0.82);
  box-shadow: 0 1px 0 rgba(255, 255, 255, 0.8) inset;
  font: inherit;
  text-align: left;
  cursor: pointer;
  transition:
    background 0.2s ease,
    border-color 0.2s ease,
    box-shadow 0.2s ease,
    transform 0.16s ease;
}
.todo-toggle:hover {
  border-color: #b6c6ac;
  background: #fffdf8;
  box-shadow:
    0 5px 14px rgba(67, 86, 61, 0.07),
    0 1px 0 rgba(255, 255, 255, 0.9) inset;
}
.todo-toggle:active {
  transform: scale(0.992);
}
.todo-box {
  display: grid;
  flex: none;
  width: 25px;
  height: 25px;
  margin-top: 1px;
  place-items: center;
  border: 1.5px solid #b9c6ae;
  border-radius: 50%;
  color: #fffaf0;
  background: rgba(255, 253, 247, 0.7);
  transition:
    background 0.22s ease,
    border-color 0.22s ease,
    box-shadow 0.22s ease,
    transform 0.22s ease;
}
.todo-stub:not(.is-done) .todo-toggle:hover .todo-box {
  border-color: #7e987d;
  background: #f2f6ec;
  transform: scale(1.04);
}
.todo-box svg {
  width: 16px;
  height: 16px;
  fill: none;
  stroke: currentColor;
  stroke-width: 2.2;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-dasharray: 18;
  stroke-dashoffset: 18;
  opacity: 0;
  transition: opacity 0.12s ease;
}
.todo-copy {
  display: block;
  flex: 1;
  min-width: 0;
}
.todo-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 8px;
}
.todo-kicker {
  color: #5b7057;
  font-size: 10.5px;
  font-weight: 600;
  letter-spacing: 0.09em;
  line-height: 1.6;
  transition: color 0.2s ease;
}
.todo-state {
  flex: none;
  color: #99a48f;
  font-size: 10px;
  font-weight: 500;
  letter-spacing: 0.04em;
  line-height: 1.6;
  transition: color 0.2s ease;
}
.todo-text {
  display: block;
  margin-top: 4px;
  color: #2e4638;
  font-size: 14.5px;
  font-weight: 500;
  letter-spacing: 0.02em;
  line-height: 1.65;
  text-decoration: line-through;
  text-decoration-color: transparent;
  text-decoration-thickness: 1.5px;
  transition:
    color 0.22s ease,
    text-decoration-color 0.22s ease;
}
.is-done .todo-toggle,
.is-done .todo-toggle:hover {
  border-color: #c3d2bd;
  background: #f8fbf4;
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.7);
}
.is-done .todo-box {
  border-color: #5a765c;
  background: #5a765c;
  box-shadow:
    0 2px 5px rgba(72, 101, 75, 0.22),
    inset 0 1px 0 rgba(255, 255, 255, 0.2);
  transform: none;
}
.is-done .todo-box svg {
  opacity: 1;
  animation: checkIn 0.28s ease both;
}
.is-done .todo-kicker {
  color: #5a7359;
}
.is-done .todo-state {
  color: #5a765c;
  font-weight: 600;
}
.is-done .todo-text {
  color: #667a63;
  text-decoration-color: rgba(90, 118, 92, 0.5);
}

@keyframes slipOpen {
  from { opacity: 0; transform: translateY(10px) scale(0.985); }
  to { opacity: 1; transform: none; }
}
@keyframes stampPop {
  from { opacity: 0; transform: scale(0.78) rotate(-10deg); }
  to { opacity: 1; transform: rotate(-3deg); }
}
@keyframes softRise {
  from { opacity: 0; transform: translateY(6px); }
  to { opacity: 1; transform: none; }
}
@keyframes pawIn {
  from { opacity: 0; transform: scale(0.55); }
  to { opacity: 1; transform: none; }
}
@keyframes checkIn {
  from { stroke-dashoffset: 18; }
  to { stroke-dashoffset: 0; }
}

@media (max-width: 620px) {
  .fortune-shell {
    --pad: 20px;
    max-height: calc(92svh - 2px);
    border-radius: 24px 24px 0 0;
    padding-bottom: env(safe-area-inset-bottom);
  }
  .fortune-masthead {
    padding: 20px 70px 8px 20px;
  }
  .slip-sealed {
    padding-right: var(--pad);
    padding-left: var(--pad);
  }
  .slip-opened {
    padding-right: var(--pad);
    padding-left: var(--pad);
  }
  .sealed-stamp {
    top: 52px;
    right: 18px;
    width: 38px;
    height: 38px;
    font-size: 18px;
  }
  .slip-sealed .slip-rule {
    padding-right: 44px;
  }
  .sealed-copy h3 {
    font-size: 23px;
  }
  .slip-stub {
    padding-right: var(--pad);
    padding-left: var(--pad);
  }
  .luck-line {
    font-size: 18px;
    letter-spacing: 0.035em;
  }
}

@media (max-width: 360px) {
  .fortune-shell {
    --pad: 16px;
  }
  .fortune-masthead {
    padding-left: 16px;
  }
  .fortune-title {
    font-size: 20px;
  }
  .fortune-subtitle {
    font-size: 9px;
    letter-spacing: 0.08em;
  }
  .fortune-day {
    font-size: 28px;
  }
  .slip-cat {
    width: 156px;
    top: -60px;
  }
  .slip-sealed {
    margin-top: 60px;
    padding-top: 52px;
  }
  .slip-opened {
    margin-top: 60px;
    padding-top: 46px;
  }
  .sealed-stamp {
    top: 48px;
    right: 14px;
    width: 34px;
    height: 34px;
    font-size: 16px;
  }
  .slip-sealed .slip-rule {
    padding-right: 40px;
  }
  .sealed-copy h3 {
    font-size: 21px;
  }
  .slip-rule {
    font-size: 9px;
    letter-spacing: 0.07em;
  }
  .luck-seal {
    width: 58px;
    height: 58px;
    font-size: 22px;
  }
  .todo-kicker {
    letter-spacing: 0.05em;
  }
}

@media (prefers-reduced-motion: reduce) {
  .fortune-shell,
  .fortune-shell *,
  .fortune-shell *::before,
  .fortune-shell *::after {
    animation: none !important;
    transition: none !important;
  }
}
</style>

<style scoped>
.daily-ticket { text-align:center }
.daily-ticket header { display:flex; justify-content:space-between; padding:10px 0 14px; border-block:1px dashed #c6dbea; color:var(--blue); font-size:13px }
.daily-ticket > svg { width:100px; margin:32px 0 0 }
.daily-ticket p,.daily-ticket blockquote { color:var(--ink); margin:14px 10px 28px; font-size:19px; line-height:1.7; font-weight:600 }
.daily-ticket strong { color:var(--blue); display:block; font-size:40px; margin-top:28px }
.daily-ticket button { width:100% }
.daily-task { display:flex; gap:10px; align-items:center; text-align:left; padding:16px; font-size:15px; line-height:1.6; background:#e7f3fa; color:var(--ink); border:0; border-radius:12px; margin-bottom:20px }
.daily-task span { width:24px; height:24px; border:1px solid var(--blue); border-radius:50%; flex-shrink:0; text-align:center }
.daily-task[aria-pressed=true] span { background:var(--blue); color:white }
</style>
