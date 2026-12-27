<template>
  <aside id="breaks" class="break-menu" :hidden="immersive" aria-label="猫咖">
    <button ref="trigger" class="break-trigger" type="button" title="猫咖 · 来坐一会儿"
            aria-label="猫咖 · 来坐一会儿" aria-haspopup="dialog" :aria-expanded="opened"
            aria-controls="break-sheet" popovertarget="break-sheet">
      <svg class="shopfront" viewBox="0 0 196 148" fill="none" aria-hidden="true">
        <image :href="courtyard" x="65" y="31" width="106" height="77" preserveAspectRatio="xMaxYMid slice" />
        <image :href="storefront" width="196" height="148" />
        <g fill="#273e33" font-weight="700" text-anchor="middle" font-size="29">
          <text x="34" y="57">猫</text>
          <text x="34" y="89">咖</text>
        </g>
        <image :href="seal" x="26" y="98" width="16" height="16" />
        <CafeKeeperArtwork transform="translate(79 46) scale(.222)" />
      </svg>
    </button>

    <section id="break-sheet" ref="sheet" popover="auto" role="dialog" class="break-sheet"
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
                  :title="item.title" @click="choose(item.action)">
            <img class="hs-art" :src="item.art" alt="" draggable="false" />
            <span class="hs-tag">{{ item.label }}</span>
          </button>
        </div>
      </div>
    </section>
  </aside>
</template>

<script setup lang="ts">
import { onBeforeUnmount, ref, watch } from 'vue'
import CafeKeeperArtwork from './CafeKeeperArtwork.vue'
import CafeRoom from './CafeRoom.vue'
import courtyard from '../assets/cafe/courtyard.svg'
import storefront from '../assets/cafe/storefront.svg'
import seal from '../assets/cafe/seal.svg'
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
function closeMenu() {
  if (!sheet.value?.matches(':popover-open')) return
  sheet.value.hidePopover()
  opened.value = false
  trigger.value?.focus({ preventScroll: true })
}
function onToggle(event: Event) {
  opened.value = (event as ToggleEvent).newState === 'open'
}
function choose(action: BreakAction) {
  closeMenu()
  emit('action', action)
}
watch(() => props.immersive, immersive => { if (immersive) closeMenu() })
onBeforeUnmount(closeMenu)
</script>

<style scoped>
.break-menu {
  --song: 'Songti SC', STSong, 'Noto Serif CJK SC', SimSun, serif;
  --inset: 20px;
  --bottom: calc(40px + env(safe-area-inset-bottom));
  position: fixed;
  right: max(var(--inset), env(safe-area-inset-right));
  bottom: var(--bottom);
  z-index: 20;
}
.break-menu[hidden] { display: none; }
.break-trigger {
  display: block;
  width: 96px;
  border: 0;
  padding: 0;
  background: none;
  font-family: var(--song);
}
.shopfront {
  display: block;
  width: 100%;
  filter: drop-shadow(0 4px 4px #3b473b32);
  transition: transform .24s ease;
}

.break-sheet {
  --gap: calc(var(--bottom) + 86px);
  position: fixed;
  inset: auto max(var(--inset), env(safe-area-inset-right)) var(--gap) auto;
  width: 432px;
  max-width: calc(100vw - 2 * var(--inset) - env(safe-area-inset-right) - env(safe-area-inset-left));
  max-height: calc(100dvh - var(--gap) - env(safe-area-inset-top) - 12px);
  margin: 0;
  border: 1px solid #bcbfb1;
  border-radius: 12px;
  padding: 0;
  color: #2f4238;
  font-family: var(--song);
  background: #f9f8f1;
  box-shadow: 0 16px 46px #273e3136, 0 3px 10px #3e493c1f;
  overflow: auto;
  overscroll-behavior: contain;
  scrollbar-width: thin;
  transform-origin: bottom right;
}
.break-sheet:popover-open { animation: cafeEnter .26s ease-out; }
.break-sheet::backdrop { background: transparent; pointer-events: none; }
.scene { position: relative; }
.sheet-close {
  position: absolute;
  top: 0;
  right: 0;
  display: grid;
  width: 44px;
  height: 44px;
  place-items: center;
  padding: 0;
  border: 0;
  background: transparent;
  color: #394c41;
}
.sheet-close svg {
  width: 26px;
  border-radius: 50%;
  background: #fffef7ec;
  box-shadow: inset 0 0 0 1px #43594644, 0 2px 3px #48533818;
}

.hotspots {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  padding: 9px 10px 6px;
  background: linear-gradient(141deg, #e8e6db 14%, #f7f6ee 14% 47%, #fcfbf4 47% 81%, #f3f2e9 81%);
  box-shadow: inset 0 10px 12px -9px #675c4899;
}
.hotspot {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 9px;
  min-height: 101px;
  border: none;
  padding: 6px 0;
  background: none;
  color: inherit;
  font: 600 clamp(12px, 3.6vw, 14px)/1.5 var(--song);
  letter-spacing: .08em;
  white-space: nowrap;
  transition: color .2s ease;
}
/* 和庭院方窗相同的内凹窗楣、浅墙与窗台。 */
.hs-art {
  display: block;
  width: min(82%, 80px);
  background: linear-gradient(145deg, #d9e1d9, #fffcf1 68%);
  border-style: solid;
  border-width: 2px 3px 2px 1px;
  border-color: #aaa99a #d1ccba #e1d4b8 #e0dfce;
  box-shadow: inset 0 2px 4px #434a3a1f, 0 1px #918a745c, 0 2px #fff;
  transition: transform .22s ease, box-shadow .22s ease;
}

@media (max-width: 450px) {
  .hotspots { padding-inline: 6px; }
  .hotspot { min-height: 90px; gap: 7px; }
}
/* 小屏右下角还要给雪人留出独立的点击区域。 */
@media (max-width: 620px) {
  .break-menu { --inset: 14px; right: max(8px, env(safe-area-inset-right)); }
  .break-trigger { width: 82px; }
  .break-sheet { --gap: calc(var(--bottom) + 74px); }
}
@media (max-height: 600px) {
  .break-sheet { --gap: calc(12px + env(safe-area-inset-bottom)); }
}
@media (max-height: 460px) and (min-width: 390px) and (orientation: landscape) {
  .break-sheet { width: min(612px, calc((100dvh - var(--gap) - env(safe-area-inset-top) - 16px) * 2.3)); }
  .cafe-content { display: grid; grid-template-columns: minmax(0, 1fr) max(36%, 142px); }
  .hotspots {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    padding: 6px;
    box-shadow: inset 10px 0 14px -12px #675c487d;
  }
  .hotspot { min-height: 0; font-size: 13px; gap: 6px; padding-block: 4px; }
}
@media (max-height: 460px) and (max-width: 490px) and (orientation: landscape),
       (max-height: 350px) and (max-width: 389px) {
  .hotspot { min-height: 0; gap: 4px; padding-block: 2px; font-size: 12px; }
  .hs-art { width: min(78%, 55px); }
}
@media (max-height: 350px) and (max-width: 389px) {
  /* 为单排小窗和上下边距留足高度。 */
  .break-sheet { width: max(264px, calc((100dvh - var(--gap) - env(safe-area-inset-top) - 94px) * 1.5)); }
}

@media (hover: hover) {
  .break-trigger:hover .shopfront { transform: translateY(-3px); }
  .sheet-close:hover svg { color: #fff; background: #415949; }
  .hotspot:hover { color: #9b402c; }
  .hotspot:hover .hs-art {
    transform: translateY(-2px);
    box-shadow: 0 3px 6px #36433129;
  }
}
.hotspot:active .hs-art { transform: translateY(1px); }
.break-trigger:active .shopfront { transform: scale(.96); }
.hotspot:focus-visible, .sheet-close:focus-visible { outline: 2px solid #36634e; outline-offset: -3px; }
.sheet-close:focus-visible { border-radius: 50%; }
.break-trigger:focus-visible { outline: 2px solid #36634e; outline-offset: 2px; }
@keyframes cafeEnter { from { opacity: 0; transform: translateY(5px) scale(.99); } }
@media (prefers-reduced-motion: reduce) {
  .break-sheet:popover-open { animation: none; }
  .shopfront, .hotspot, .hs-art { transition: none; }
}
</style>
