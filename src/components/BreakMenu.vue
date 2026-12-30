<template>
  <aside id="breaks" class="break-menu" :hidden="immersive" aria-label="猫咖">
    <button ref="trigger" class="break-trigger" type="button" title="猫咖 · 来坐一会儿"
            aria-label="猫咖 · 来坐一会儿" aria-haspopup="dialog" :aria-expanded="opened"
            aria-controls="break-sheet" :popovertarget="nativePopover ? 'break-sheet' : undefined"
            @click="toggleFallback"
            @pointerenter="preloadKuroCat" @focus="preloadKuroCat" @pointerdown.passive="preloadKuroCat">
      <svg class="shopfront" viewBox="0 0 104 94" aria-hidden="true">
        <defs>
          <clipPath id="cafe-window"><path d="M10 83V49a42 42 0 0 1 84 0v34Z"/></clipPath>
          <linearGradient id="cafe-morning" x2=".42" y2="1">
            <stop stop-color="#c5dac9"/>
            <stop offset=".6" stop-color="#fffbe4"/>
            <stop offset="1" stop-color="#b5bf83"/>
          </linearGradient>
          <linearGradient id="cafe-oak">
            <stop stop-color="#a47049" />
            <stop offset=".4" stop-color="#dfb88a" />
            <stop offset="1" stop-color="#926443" />
          </linearGradient>
          <linearGradient id="cafe-paw" x2="0" y2="1">
            <stop stop-color="#f3eadb" />
            <stop offset=".45" stop-color="#ac8f78" />
            <stop offset="1" stop-color="#48352d" />
          </linearGradient>
        </defs>
        <path fill="url(#cafe-oak)" stroke="#916343" d="M4 84V49a48 48 0 0 1 96 0v35Z"/>
        <path fill="none" stroke="#ffe7bc" d="M7 80V49a45 45 0 0 1 90 0v31"/>
        <g clip-path="url(#cafe-window)">
          <rect width="104" height="84" fill="url(#cafe-morning)" />
          <path d="M9 49Q30 34 31 11m-7 22 17-11m50 14Q77 24 65 6" fill="none" stroke="#73825a"/>
          <path fill="#7e9957" d="M17 43q-1-19 6-24 2 13-6 24m7-8q10-2 12 2-6 2-12-2m6-11q6-13 18-14-6 10-18 14m6 1q8-10 18-6-6 6-18 6m39-5Q57 18 56 10q8-1 19 10M13 44l-1 15q7-3 8-17Z"/>
          <path fill="#a4b667" d="M24 33q-1 14 10 16-2-10-10-16m7-11q-2-12 6-16 1 11-6 16m51 5q0-12-10-16 1 12 10 16M14 39Q13 24 9 21q-4 13 5 18Z"/>
          <g transform="translate(32 21) scale(.815)"><CafeKeeperArtwork /></g>
        </g>
        <rect x="2" y="81" width="100" height="9" rx="2" fill="url(#cafe-oak)" stroke="#88593f"/>
        <path d="M3 82h98" stroke="#ffe5bb" stroke-width="2"/>
        <path fill="url(#cafe-paw)" d="M39 81c0-8 15-8 15 0v2a7.5 6 0 0 1-15 0Zm26 0c0-8 15-8 15 0v2a7.5 6 0 0 1-15 0Z"/>
        <g fill="#fffaee" stroke="#906848" stroke-width="1.4">
          <path fill="none" stroke-width="3" d="M16 67c-11-4-10 10 2 8"/>
          <path d="M13 65q1 16 11 16t11-16Z"/>
          <ellipse cx="24" cy="65" rx="11" ry="3.2" />
          <ellipse cx="24" cy="65" rx="8" ry="1.7" fill="#af6b37" stroke="none"/>
        </g>
        <path class="steam" d="M20 59c-6-6 5-8 0-15m7 14c-4-4 4-6 1-10" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/>
      </svg>
    </button>

    <section id="break-sheet" ref="sheet" :popover="nativePopover ? 'auto' : undefined"
             :hidden="!nativePopover && !opened" role="dialog" class="break-sheet"
             aria-labelledby="break-title" @toggle="onToggle">
      <div class="cafe-content">
        <div class="scene">
          <CafeRoom :opened="opened" />
          <button class="sheet-close" type="button" aria-label="关闭猫咖" autofocus @click="closeMenu">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true">
              <path d="m7 7 10 10M17 7 7 17"/>
            </svg>
          </button>
        </div>
        <div class="hotspots" role="group" aria-label="猫咖功能">
          <button v-for="item in activities" :key="item.action" type="button" class="hotspot"
                  :title="item.title" @click="choose(item.action)"
                  @pointerenter="warmPlay(item)" @focus="warmPlay(item)" @pointerdown.passive="warmPlay(item)">
            <img class="hs-art" :src="item.art" alt="" draggable="false" />
            <span>{{ item.label }}</span>
          </button>
        </div>
      </div>
    </section>
  </aside>
</template>

<script setup lang="ts">
import { nextTick, onBeforeUnmount, ref, watch } from 'vue'
import CafeKeeperArtwork from './CafeKeeperArtwork.vue'
import CafeRoom from './CafeRoom.vue'
import fortuneArt from '../assets/cafe/fortune.svg'
import weatherArt from '../assets/cafe/weather.svg'
import treeArt from '../assets/cafe/tree.svg'
import playArt from '../assets/cafe/play.svg'

const props = defineProps<{ immersive: boolean }>()
const activities = [
  { action: 'fortune', label: '今日猫签', art: fortuneArt, title: '今日猫签 · 拆开今天的小小鼓励' },
  { action: 'weather', label: '猫爪气象', art: weatherArt, title: '猫爪气象 · 猫猫替你看今天和明天的天气还有穿什么' },
  { action: 'tree', label: '暖冬树洞', art: treeArt, title: '暖冬树洞 · 心事也有暖和的落脚处' },
  { action: 'play', label: '和猫玩', art: playArt, title: '和猫玩 · 让小猫光标陪你玩一会儿' },
] as const
type BreakAction = typeof activities[number]['action']
const emit = defineEmits<{ action: [value: BreakAction] }>()
const sheet = ref<HTMLElement>()
const trigger = ref<HTMLButtonElement>()
const opened = ref(false)
const nativePopover = typeof HTMLElement.prototype.showPopover === 'function'
function toggleFallback() {
  if (nativePopover) return
  if (opened.value) return closeMenu()
  opened.value = true
  void nextTick(() => sheet.value?.querySelector<HTMLButtonElement>('.sheet-close')?.focus({ preventScroll: true }))
}
function closeMenu() {
  if (!opened.value) return
  if (nativePopover) sheet.value?.hidePopover()
  opened.value = false
  trigger.value?.focus({ preventScroll: true })
}
// 不支持原生 popover 的浏览器也能点空白处或按 Escape 收起猫咖。
if (!nativePopover) {
  watch(opened, (open, _, cleanup) => {
    if (!open) return
    function outside(event: PointerEvent) {
      const target = event.target as Node
      if (!sheet.value?.contains(target) && !trigger.value?.contains(target)) opened.value = false
    }
    function escape(event: KeyboardEvent) {
      if (event.key === 'Escape') closeMenu()
    }
    document.addEventListener('pointerdown', outside)
    document.addEventListener('keydown', escape)
    cleanup(() => {
      document.removeEventListener('pointerdown', outside)
      document.removeEventListener('keydown', escape)
    })
  })
}
function onToggle(event: Event) {
  opened.value = (event as ToggleEvent).newState === 'open'
}
function choose(action: BreakAction) {
  closeMenu()
  emit('action', action)
}

// 用户靠近猫咖入口时提前加载互动渲染器，进店时不用再等大块脚本下载和求值。
let kuroCatWarmed = false
function preloadKuroCat() {
  if (kuroCatWarmed) return
  kuroCatWarmed = true
  void import('../lib/kurocat').catch(() => { kuroCatWarmed = false })
}
// 只把和猫玩页面所需的静态文件放进缓存，不解析也不执行；真正打开时 iframe 直接命中缓存。
let catPlayWarmed = false
function preloadCatPlay() {
  if (catPlayWarmed) return
  catPlayWarmed = true
  const base = import.meta.env.BASE_URL
  const files = ['cat-play/index.html', 'cat-play/style.css', 'cat-play/app.js', 'cat-play/wooper.js', 'cat-play/wooper-art.js']
  for (const file of files) {
    void fetch(`${base}${file}`)
      .then(response => response.arrayBuffer())
      .catch(() => { catPlayWarmed = false })
  }
}
function warmPlay(item: (typeof activities)[number]) {
  if (item.action === 'play') preloadCatPlay()
}
watch(opened, open => { if (open) preloadCatPlay() })
watch(() => props.immersive, immersive => { if (immersive) closeMenu() })
onBeforeUnmount(closeMenu)
</script>

<style scoped>
.break-menu {
  --cafe-font: 'Songti SC', STSong, 'Source Han Serif SC', SimSun, serif;
  --inset: 20px;
  --bottom: calc(40px + env(safe-area-inset-bottom));
  position: fixed;
  right: max(var(--inset), env(safe-area-inset-right));
  bottom: var(--bottom);
  z-index: 20;
}
.break-menu[hidden], .break-sheet[hidden] { display: none; }
.break-trigger {
  display: block;
  width: 78px;
  border: 0;
  padding: 0;
  background: none;
  color: #433828;
  font: 600 14px/1.4 var(--cafe-font);
  letter-spacing: .24em;
  text-indent: .24em;
}
.shopfront {
  display: block;
  width: 100%;
  margin-bottom: 3px;
  filter: drop-shadow(0 3px 2px #543a2333);
  transition: transform .24s ease;
}

.break-sheet {
  --gap: calc(var(--bottom) + 110px);
  --available: calc(100dvh - var(--gap) - env(safe-area-inset-top) - 12px);
  position: fixed;
  inset: auto max(var(--inset), env(safe-area-inset-right)) var(--gap) auto;
  width: clamp(264px, var(--available) * 1.15, 540px);
  max-width: calc(100vw - 2 * var(--inset) - env(safe-area-inset-right) - env(safe-area-inset-left));
  max-height: var(--available);
  margin: 0;
  border: 0;
  border-radius: 16px;
  padding: 0;
  color: #433828;
  font-family: var(--cafe-font);
  background: #faf9f4;
  box-shadow: 0 6px 24px #2c1f1026;
  overflow: auto;
  overscroll-behavior: contain;
  scrollbar-width: thin;
  transform-origin: bottom right;
}
.break-sheet:popover-open { animation: cafeEnter .14s ease-out; }
.break-sheet::backdrop { background: transparent; pointer-events: none; }
.cafe-content { container-type: inline-size; }
.scene { position: relative; }
.sheet-close {
  position: absolute;
  top: 2%;
  right: 1.4%;
  display: grid;
  width: 44px;
  height: 44px;
  place-items: center;
  padding: 0;
  border: 0;
  background: transparent;
  color: inherit;
}
.sheet-close svg {
  width: clamp(27px, 6.4cqw, 34px);
  border-radius: 50%;
  background: #fffcf0dc;
}
.hotspots {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  padding: 0 2cqw;
}
.hotspot {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 2cqw;
  border: 0;
  padding: 4cqw 0 4.4cqw;
  background: none;
  color: inherit;
  font: 500 max(12px, 2.95cqw)/1.5 var(--cafe-font);
  letter-spacing: .08em;
  white-space: nowrap;
  transition: color .2s ease;
}
.hs-art {
  display: block;
  width: max(24px, 6.7cqw);
  transition: transform .22s ease;
}

/* 小屏右下角给雪人留出独立的点击区域。 */
@media (max-width: 620px) {
  .break-menu { --inset: 14px; right: max(8px, env(safe-area-inset-right)); }
  .break-trigger { width: 66px; }
  .break-sheet { --gap: calc(var(--bottom) + 98px); }
}
@media (max-height: 640px) {
  .break-sheet { --gap: calc(12px + env(safe-area-inset-bottom)); }
}
@media (max-height: 430px) and (min-width: 500px) {
  .break-sheet { width: min(660px, var(--available) * 2.3); }
  .cafe-content { display: grid; grid-template-columns: minmax(0, 1fr) max(32%, 142px); }
  .hotspots { grid-template-columns: repeat(2, minmax(0, 1fr)); padding: 0; }
  .hotspot { padding: 0; gap: 8px; font-size: 13px; }
  .hs-art { width: 32px; }
}
@media (hover: hover) {
  .break-trigger:hover .shopfront { transform: translateY(-3px); }
  .sheet-close:hover svg { color: #fff; background: #705339; }
  .hotspot:hover { color: #955722; }
  .hotspot:hover .hs-art { transform: translateY(-3px) rotate(-3deg); }
}
.hotspot:active .hs-art { transform: translateY(1px); }
.break-trigger:active .shopfront { transform: scale(.96); }
.hotspot:focus-visible, .sheet-close:focus-visible { outline: 2px solid #284e41; outline-offset: -3px; }
.sheet-close:focus-visible { border-radius: 50%; }
.break-trigger:focus-visible { outline: 2px solid #284e41; outline-offset: 2px; }
@keyframes cafeEnter { from { transform: translateY(3px); } }
@media (prefers-reduced-motion: reduce) {
  .break-sheet:popover-open { animation: none; }
  .shopfront, .hotspot, .hs-art { transition: none; }
}
</style>
