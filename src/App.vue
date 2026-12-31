<template>
  <div
    class="page"
    :inert="catPlayOpen"
    :class="{ seaside: !legacy, opening, 'game-covered': catPlayOpen, immersive: fullActive, touch: touchMode, 'bear-day': isBear, teasing: teasing }"
  >
    <view.Header
      v-if="view.kind === 'seaside'"
      :active="activeTab"
      :unread="!!companionRef?.hasNews"
      @select="(tab) => (tab === 'home' ? goHome() : selectTab(tab))"
      @egg="openEgg"
    />
    <header v-else class="site-header">
      <div class="wordmark-group">
        <a class="wordmark" href="#office" aria-label="回到十七的逗猫室"
          ><span class="wordmark-icon">
            <svg viewBox="0 0 36 36" fill="none" aria-hidden="true">
              <path
                d="M8 15 7.5 7.5Q7.5 6 9 7l6 4.5a19 19 0 0 1 6 0L27 7q1.5-1 1.5.5L28 15c5 12-1 16-10 16S3 27 8 15Z"
                fill="#F3ECDD"
                stroke="#7896AA"
                stroke-width="1.4"
                stroke-linejoin="round"
              />
              <path d="m10 10 .5 5 3-2M26 10l-.5 5-3-2" fill="#DCB9B7" />
              <path
                d="M14 22q-1.5-2-3 0m14 0q-1.5-2-3 0"
                stroke="#6F8A9C"
                stroke-width="1.4"
                stroke-linecap="round"
              />
              <path d="m16.5 24 1.5 1.5 1.5-1.5" fill="#BB929F" stroke="#BB929F" stroke-linejoin="round" />
              <ellipse cx="10" cy="25" rx="2" ry="1" fill="#E6C7C8" />
              <ellipse cx="26" cy="25" rx="2" ry="1" fill="#E6C7C8" />
              <path d="m17 12 .5 3m2-3-.5 3" stroke="#C5B7A2" stroke-width="1.4" stroke-linecap="round" />
            </svg> </span
          ><span>十七的逗猫室<small>THE EVERYDAY OFFICE</small></span></a
        >
        <view.Settings @switch="toggleLayout" />
      </div>
      <span class="header-date">{{ officeDate }} <span>宜 · 来逗猫</span></span>
      <button class="beta-entry" type="button" title="切换到新版界面" @click="toggleLayout">
        <span>v2.0_UI_β</span>
      </button>
      <button
        class="page-cat"
        :class="{ revealed: eggRevealed }"
        type="button"
        aria-label="打开隐藏彩蛋"
        @click="openEgg"
      >
        <svg class="cat-mascot" viewBox="0 0 120 110" fill="none" aria-hidden="true">
          <AnimalArtwork :animal="isBear ? 'bear' : 'cat'" :pink="!isBear" transform="translate(10 3)" />
        </svg>
        <span class="mascot-hearts" aria-hidden="true"
          ><span v-for="i in 2" :key="i" class="mascot-heart" :style="{ '--i': i }">♥</span></span
        >
      </button>
    </header>

    <main id="office" class="office-main" :inert="tabbed && !!activeTab">
      <div class="office-layout">
        <section class="desk-panel">
          <div class="player">
            <div
              ref="stageRef"
              :class="['stage', { live: isLive, pseudo: pseudoFullscreen, rotated, mini: miniFloating, 'controls-hidden': controlsHidden }]"
              @click="onStageTap"
              @dblclick="onStageDoubleClick"
            >
              <div ref="containerRef" class="video"></div>

              <transition name="tease-fade">
                <component
                  :is="view.Effects"
                  v-if="isLive && teasing"
                  :label="copy.teasingText"
                  :duration="TEASE_DURATION_MS"
                />
              </transition>

              <div v-if="rotateHint" class="rotate-hint">
                <SmartphoneIcon :size="16" color="currentColor" />
                <span>请将手机横过来观看</span>
              </div>

              <view.Cover
                v-if="view.kind === 'seaside' && !isLive"
                :now="now"
                :active="coverActive"
                :status="waking ? 'idle' : status"
                :loading="playbackLoading"
                :preparing="preparing"
                :title="placeholderTitle"
                :description="placeholderText"
                @start="onPlaybackButtonClick()"
                @wake="startWake"
                @reveal="revealPlayback"
                @close="closePlayback"
              />
              <div v-else-if="view.kind === 'classic' && !isLive" class="placeholder" :class="{ idle: status === 'idle' }">
                <span class="print-index">THE OFFICE / 017</span>
                <div class="waiting-art"><view.Window /></div>
                <div class="waiting-copy" :class="{ feedback: preparing || warmFailed || status === 'error' }">
                  <span class="waiting-eyebrow">工位有猫，欢迎打扰。</span>
                  <div role="status">
                    <h2>{{ placeholderTitle }}</h2>
                    <p>{{ placeholderText }}<PlayerProgress v-if="preparing" /></p>
                  </div>
                  <button
                    class="play-btn"
                    :class="{ 'is-loading': playbackLoading }"
                    type="button"
                    :disabled="playbackLoading"
                    :aria-busy="playbackLoading"
                    :aria-label="playbackButtonLabel"
                    @click.stop="onPlaybackButtonClick"
                  >
                    <SpinnerIcon v-if="playbackLoading" class="spinner" :size="13" />
                    <RefreshIcon v-else-if="status === 'error' || warmFailed" :size="13" />
                    <PlayIcon v-else :size="13" />
                    <span aria-live="polite">{{ playbackButtonLabel }}</span>
                  </button>
                </div>
                <span class="print-caption">A DESK. A CAT. A LITTLE COMPANY.</span>
              </div>

              <component
                :is="view.Controls"
                v-if="isLive"
                class="playback-controls"
                :dock-target="miniFloating ? undefined : controlsDockRef"
                :muted="muted"
                :volume="volumePercent"
                :quality="stream"
                :fullscreen="fullActive"
                :busy="interacting || teasing"
                :cooldown="cooldownLeft"
                :floating="floating || miniFloating"
                @stop="closePlayback"
                @mute="toggleMute"
                @volume="onVolumeChange"
                @quality="onQualityChange"
                @capture="takeScreenshot"
                @fullscreen="toggleFullscreen"
                @float="toggleFloating"
                @tease="triggerInteract"
              />
            </div>
            <button v-if="!legacy && miniFloating" type="button" class="restore-player" @click="toggleFloating">
              画面已悬浮，点此放回
            </button>
            <div ref="controlsDockRef" class="mobile-controls-dock"></div>
          </div>

          <div v-if="legacy" class="desk-status" role="status">
            <span>{{ statusLabel }}</span><span>速速逗猫，快乐一整天，哈哈！</span>
          </div>
        </section>
      </div>
      <div class="room-friends" :class="{ 'has-home-cat': homeTheaterEnabled }">
        <CompanionCat v-if="!legacy || homeTheaterEnabled" :modern="!legacy" :stage="stageTarget" ref="companionRef" />
        <DogIntruder v-if="dogEnabled && !isBear && !fullActive" :companion="homeTheaterEnabled ? companionRef : null" />
      </div>
      <view.Activities
        v-if="view.kind === 'seaside'"
        :now="now"
        :fortune="progress"
        :weather="report"
        :draft="hasDraft"
        :resume="playRef?.mounted"
        @warm="warmPanel"
        @action="onBreakAction"
      />
      <section v-else class="office-note" aria-label="办公室小记">
        <span>OFFICE NOTE</span>
        <p>十七今天也辛苦咯，来和猫猫待一会儿吧～</p>
        <span class="note-symbol" aria-hidden="true">⌁</span>
      </section>
    </main>
    <footer v-if="legacy" class="site-footer">
      <span>十七的逗猫室</span><span>GOOD COMPANY, EVERY DAY.</span><span>慢一点，也没关系。</span>
    </footer>

    <DailyFortune v-if="DailyFortune" ref="fortuneRef" v-model:progress="progress" :today="now" />
    <WeatherNote v-if="WeatherNote" ref="weatherRef" v-model:report="report" />

    <TreeHollow v-if="TreeHollow" ref="treeRef" v-model:has-draft="hasDraft" @toast="showToast" />

    <transition name="fade">
      <div v-if="toast" class="toast" role="status" aria-live="polite">{{ toast }}</div>
    </transition>

    <transition name="egg-fade">
      <CatKeepsake v-if="eggOpen" :photo="eggPhoto" :wish="copy.eggWish" @close="closeEgg" />
    </transition>

    <CatPlayOverlay v-if="CatPlayOverlay" ref="playRef" v-model:open="catPlayOpen" />
    <RoomOptions
      v-if="view.kind === 'seaside' && RoomOptions"
      v-model:panel="options"
      v-model:about="about"
      :show="companionRef?.showState"
      @stage="stageTarget = $event"
      @perform="perform"
      @switch="toggleLayout"
    />
    <view.Menu v-if="view.kind === 'classic'" :immersive="fullActive" @warm="warmPanel" @action="onBreakAction" />
    <SnowScene v-if="showSnow && !fullActive" :key="layout" @invite="companionRef?.visitSnowman($event)" />
  </div>
</template>

<script setup lang="ts">
import { computed, defineAsyncComponent, shallowRef, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { PlayIcon, RefreshIcon, SmartphoneIcon, SpinnerIcon } from './ui/icons'
import eggPhoto from './assets/easter-egg.webp'
import { copy, isBear } from './theme'
import AnimalArtwork from './components/AnimalArtwork.vue'
import CompanionCat from './components/CompanionCat.vue'
import { dogEnabled, homeTheaterEnabled, initializeSeasidePreferences } from './companion/settings'
import { showSnow } from './companion/holiday'

import { useActivityStatus } from './room/useActivityStatus'
import { useRoomPanels } from './room/useRoomPanels'
import { useRoomOpening } from './room/useRoomOpening'
import PlayerProgress from './components/PlayerProgress.vue'
import { layout, legacy, tabbed, toggleLayout as changeLayout, useBackLayer } from './room/layout'
import { usePlayback } from './usePlayback'
import { useRoomClock } from './room/useRoomClock'
import { loadView, type RoomView } from './room/views'

const props = defineProps<{ initialView: RoomView }>()
const view = shallowRef(props.initialView)
const DogIntruder = defineAsyncComponent(() => import('./components/DogIntruder.vue'))
const SnowScene = defineAsyncComponent(() => import('./components/SnowScene.vue'))
const CatKeepsake = defineAsyncComponent(() => import('./components/CatKeepsake.vue'))

let switching = false
async function toggleLayout() {
  if (switching) return
  switching = true
  try {
    view.value = await loadView(legacy.value ? 'seaside' : 'classic')
    changeLayout()
  } catch {
    showToast('界面加载失败，请检查网络后重试')
  } finally {
    switching = false
  }
}

// 首屏直接打开新版，或从旧版的任一入口切换时，在渲染前初始化。
watch(legacy, initializeSeasidePreferences, { immediate: !legacy.value, once: true, flush: 'sync' })

const now = useRoomClock()
const stageTarget = shallowRef<HTMLElement | null>(null)
const companionRef = ref<InstanceType<typeof CompanionCat> | null>(null)
const about = ref(false)
const options = ref<'settings' | 'theater' | null>(null)
const activeTab = computed(() => (companionRef.value?.messageOpen ? 'mail' : options.value))

function selectTab(tab: 'settings' | 'theater' | 'mail' | null) {
  cancelPendingPanel()
  if (tab === activeTab.value) return
  if (tab === 'settings' || tab === 'theater') {
    openPanel('options', () => {
      options.value = tab
      companionRef.value?.closeMessageDialog()
    })
  } else {
    options.value = null
    if (tab === 'mail') companionRef.value?.openMessageDialog()
    else companionRef.value?.closeMessageDialog()
  }
}
function goHome() {
  selectTab(null)
  window.scrollTo({
    top: 0,
    behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
  })
}
useBackLayer(
  () => !legacy.value && !!activeTab.value,
  () => selectTab(null),
)

useBackLayer(
  () => about.value,
  () => {
    about.value = false
  },
)

const catPlayOpen = ref(false)
const controlsDockRef = ref<HTMLElement>()
const {
  containerRef,
  stageRef,
  status,
  isLive,
  touchMode,
  fullActive,
  controlsHidden,
  pseudoFullscreen,
  rotated,
  rotateHint,
  floating,
  miniFloating,
  stream,
  muted,
  volumePercent,
  interacting,
  teasing,
  cooldownLeft,
  TEASE_DURATION_MS,
  toast,
  showToast,
  playbackLoading,
  playbackButtonLabel,
  warmFailed,
  preparing,
  placeholderTitle,
  placeholderText,
  statusLabel,
  onStageTap,
  onStageDoubleClick,
  waking,
  startWake,
  revealPlayback,
  onPlaybackButtonClick,
  closePlayback,
  toggleMute,
  onVolumeChange,
  onQualityChange,
  takeScreenshot,
  toggleFullscreen,
  toggleFloating,
  triggerInteract,
  exitPseudoFullscreen,
} = usePlayback(legacy, catPlayOpen)

const opening = useRoomOpening(legacy, status)

function perform() {
  companionRef.value?.perform()
}

// Office date stamp and break-time dialogs
const officeDateFormat = new Intl.DateTimeFormat('zh-CN', { month: '2-digit', day: '2-digit', weekday: 'short' })
const officeDate = computed(() => officeDateFormat.format(now.value))
const { progress, report, hasDraft } = useActivityStatus(now)
const {
  RoomOptions, DailyFortune, WeatherNote, TreeHollow, CatPlayOverlay,
  warmPanel, openPanel, cancelPendingPanel,
} = useRoomPanels(legacy, showToast)
const playRef = ref<InstanceType<typeof import('./components/CatPlayOverlay.vue').default> | null>(null)
const fortuneRef = ref<InstanceType<typeof import('./components/DailyFortune.vue').default> | null>(null)
const weatherRef = ref<InstanceType<typeof import('./components/WeatherNote.vue').default> | null>(null)
const treeRef = ref<InstanceType<typeof import('./components/TreeHollow.vue').default> | null>(null)
const eggOpen = ref(false)
const eggRevealed = ref(false)
watch([layout, waking, eggRevealed], cancelPendingPanel)
const coverActive = computed(() =>
  !activeTab.value && !catPlayOpen.value && !eggRevealed.value &&
  !fortuneRef.value?.open && !weatherRef.value?.open && !treeRef.value?.open,
)
let eggRevealTimer: ReturnType<typeof setTimeout> | null = null

// ==================== 彩蛋 ====================
function openEgg() {
  if (eggRevealTimer || eggOpen.value) return
  eggRevealed.value = true
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  eggRevealTimer = setTimeout(
    () => {
      eggRevealTimer = null
      eggOpen.value = true
    },
    reduced || !legacy.value ? 0 : 520,
  )
}

function closeEgg() {
  if (eggRevealTimer) clearTimeout(eggRevealTimer)
  eggRevealTimer = null
  eggRevealed.value = false
  eggOpen.value = false
}

// ==================== 小角落菜单 ====================
function onBreakAction(action: 'fortune' | 'weather' | 'tree' | 'play') {
  openPanel(action, () => {
    if (action === 'fortune') fortuneRef.value?.openNote()
    else if (action === 'weather') weatherRef.value?.openNote()
    else if (action === 'tree') treeRef.value?.openHollow()
    else catPlayOpen.value = true
  })
}

function onEscape(event: KeyboardEvent) {
  if (event.key !== 'Escape') return
  cancelPendingPanel()
  if (eggRevealed.value) closeEgg()
  else if (tabbed.value && about.value) about.value = false
  else if (tabbed.value && activeTab.value) selectTab(null)
}
useBackLayer(() => eggOpen.value, closeEgg)
useBackLayer(
  () => catPlayOpen.value,
  () => {
    catPlayOpen.value = false
  },
)
useBackLayer(() => pseudoFullscreen.value, exitPseudoFullscreen)
onMounted(() => window.addEventListener('keydown', onEscape))
onBeforeUnmount(() => {
  window.removeEventListener('keydown', onEscape)
  if (eggRevealTimer) clearTimeout(eggRevealTimer)
})
</script>

<style scoped src="./player.css"></style>
