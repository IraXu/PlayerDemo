<template>
  <div class="theater-inner">
    <div class="playhouse" :class="{ playing }">
      <div class="scenery" ref="scenery">
        <svg viewBox="0 0 400 202" fill="none" aria-hidden="true" class="shore" preserveAspectRatio="none">
          <path fill="#a1dcef" d="M0 0H400V202H0Z" />
          <circle cx="294" cy="68" r="29" fill="#fff2b1" />
          <path fill="white" opacity=".85" d="M60 57q38-8 76 0zm201 17q25-7 74 0zM96 38q14-5 50 0z" />
          <path
            d="M168 54q6-1 11 5 4-7 11-7m5-12q5-1 8 3 3-5 8-5"
            stroke="#305675"
            stroke-width="2"
            stroke-linecap="round"
          />
          <path d="M0 88Q55 54 112 84T222 94Q260 76 303 90T400 69V152H0Z" fill="#559ba8" />
          <path d="M0 100H400V187H0Z" fill="#4aa9c6" />
          <path
            d="M12 125q46 0 114 4l-110 3m231-22q36-3 89 0l-65 2m-42 8h76l-65 3M36 144h86l-51 4m217-7h100l-90 3M84 112h52l-33 3"
            fill="#d0f2ed"
          />
          <path fill="#fff9dc" d="M79 117h16V86Zm19 0h12L98 98Z" />
          <path d="M77 120h34l-3 4H81Z" fill="#204466" />
          <path d="M0 150h400v52H0Z" fill="#f9deae" />
          <path d="M0 159h400M0 178h400M115 151l-13 28m190-28 10 28" stroke="#ecc78b" stroke-width="1.8" />
          <path d="M0 181h400v21H0Z" fill="#0d4173" />
          <circle v-for="i in 15" :key="i" :cx="18 + (i - 1) * 26" cy="191" r="3.2" fill="#fff1b3" />
          <g
            v-for="side in [1, -1]"
            :key="side"
            :transform="side === -1 ? 'translate(400 0) scale(-1 1)' : undefined"
          >
            <path d="M0 0H85Q75 80 36 116Q63 151 55 180q-15 10-29 0-9 7-26 0Z" fill="#005391" />
            <path d="M0 0H69Q58 88 24 117q20 37 12 65-16 6-20-6L0 181Z" fill="#0679bc" />
            <path
              d="M38 15q-4 69-25 102m10 11q7 28-2 44M61 37Q45 93 33 103"
              stroke="#3195ce"
              stroke-width="4"
              stroke-linecap="round"
            />
            <path d="m0 111 39 3-2 10-37-3Z" fill="#ffce65" />
            <path d="m34 118 8 21" stroke="#fcce6a" stroke-width="3" />
            <path d="m41 130 9 13-12 2Z" fill="#ffe395" />
          </g>
          <path d="M0 0h400v29q-31 22-67-3-34 23-67-4-66 31-132 0-33 27-67 4-36 25-67 3Z" fill="#0b4e86" />
          <path d="M0 0h400v18q-31 24-67-3-34 26-67-4-66 33-132 0-33 30-67 4Q31 42 0 18Z" fill="#0071b9" />
          <path d="m200 8 3 7 8 .7-6 5 2 8-7-4-7 4 2-8-6-5 8-.7Z" fill="#ffdf78" />
        </svg>
        <div class="actors" :ref="bindStage">
          <svg v-if="isBear" class="bear" viewBox="0 0 100 100" fill="none" aria-hidden="true">
            <AnimalArtwork animal="bear" :speaking="playing" />
          </svg>
          <CompanionTheater
            v-else-if="!playing"
            :key="selected"
            :scene="preview"
            :still-at="stills[preview]"
            :grapes-visible="preview === 'grape'"
            :target="{ x: 75, y: 53, label: '脸颊' }"
            reduced-motion
          />
        </div>
        <div v-if="playing && show.line" class="dialogue">{{ show.line }}</div>
      </div>
      <div class="program">
        <div aria-live="polite">
          <strong>{{ isBear ? '小熊日' : current.label }}</strong>
          <small>{{
            playing
              ? '正在演出'
              : isBear
                ? '来摸摸小熊吧'
                : selected === 'random'
                  ? '七出好戏，每轮不重样'
                  : current.short
          }}</small>
        </div>
        <button class="room-action" :disabled="playing || show.busy" @click="play">
          <RoomIcon v-if="!playing" name="play" :size="15" />
          {{ playing ? '演出中' : show.busy ? '稍等片刻' : '开始表演' }}
        </button>
      </div>
      <p class="notice">每次表演猫猫都能感知到喔～</p>
    </div>
    <div v-if="!isBear" class="repertoire">
      <h3>选一出戏 <small>演出后设为默认剧目</small></h3>
      <div class="show-grid">
        <button
          v-for="item in sceneOptions"
          :key="item.id"
          :aria-pressed="item.id === selected"
          :disabled="playing"
          @click="selected = item.id"
        >
          <SceneIcon :name="item.id" />
          {{ item.label }}
          <svg
            v-if="item.id === selected"
            class="tick"
            viewBox="0 0 18 18"
            fill="none"
            stroke="currentColor"
            stroke-width="2.2"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <path d="m3 9 4 4 8-8" />
          </svg>
        </button>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
import { computed, ref, type ComponentPublicInstance } from 'vue'
import CompanionTheater from '../components/CompanionTheater.vue'
import AnimalArtwork from '../components/AnimalArtwork.vue'
import { isBear } from '../theme'
import { sceneChoice, setSceneChoice } from '../companion/settings'
import { sceneOptions } from '../companion/selection'
import { tabbed } from './layout'
import RoomIcon from './RoomIcon.vue'
import SceneIcon from './SceneIcon.vue'
import type { TheaterScene } from '../companion/motion'
export type StageState = { scene: TheaterScene | 'none'; line: string; bearActive: boolean; busy: boolean }
const props = defineProps<{ show: StageState }>()
const emit = defineEmits<{ perform: []; stage: [node: HTMLElement | null] }>()
const scenery = ref<HTMLElement>()
const selected = ref(sceneChoice.value)
const playing = computed(() => props.show.scene !== 'none' || props.show.bearActive)
const current = computed(() =>
  sceneOptions.find((s) => s.id === (props.show.scene === 'none' ? selected.value : props.show.scene))!,
)
const preview = computed(() => (selected.value === 'random' ? 'nuzzle' : selected.value))
const stills = { pet: 1.3, nuzzle: 2, bite: 2.23, grape: 4.7, coffee: 2.1, cry: 3, workPunch: 2.6 }
function bindStage(node: Element | ComponentPublicInstance | null) {
  emit('stage', node as HTMLElement | null)
}
function play() {
  if (!isBear.value) setSceneChoice(selected.value)
  const container = scenery.value?.closest(tabbed.value ? '.room-tab' : '.ui-modal')
  container?.scrollTo({ top: 0, behavior: 'instant' })
  emit('perform')
}
</script>
<style scoped>
.playhouse {
  border-radius: 20px;
  background: white;
  overflow: hidden;
  border: 1px solid #dce8ef;
}
.scenery {
  position: relative;
  aspect-ratio: 400/202;
  overflow: hidden;
}
.shore,
.actors {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}
.actors :deep(.companion-theater) {
  width: 64%;
  height: auto;
  left: 20%;
  bottom: 15%;
}
.actors :deep([data-scene='pet']) {
  left: 33%;
}
.bear {
  position: absolute;
  width: 30%;
  left: 35%;
  bottom: 15%;
}
.dialogue {
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  top: 14%;
  width: max-content;
  max-width: 78%;
  border-radius: 16px;
  background: #fffffff2;
  color: #173958;
  padding: 5px 12px;
  font-size: 13px;
  font-weight: 650;
  text-align: center;
}
.program,
h3,
.show-grid button {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.program {
  padding: 16px 16px 12px;
  gap: 8px;
}
.program strong,
h3 {
  font-size: 18px;
  letter-spacing: 0.03em;
}
.program small {
  display: block;
  font-size: 12px;
  color: #5b7288;
  margin-top: 4px;
}
html[data-layout='seaside'] .program .room-action {
  padding: 0 17px;
  gap: 6px;
  font-size: 15px;
  min-height: 44px;
  flex: none;
}
.program .room-action:disabled {
  opacity: 0.7;
}
.repertoire h3 {
  margin: 22px 0 12px;
  color: inherit;
  font-weight: 700;
}
.repertoire small,
.notice {
  font-size: 12px;
  color: #5b7288;
  font-weight: 400;
  letter-spacing: 0;
}
.show-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 9px;
}
.show-grid button {
  min-height: 57px;
  border-radius: 14px;
  border: 1px solid #d9e7f0;
  color: inherit;
  background: white;
  justify-content: flex-start;
  gap: 9px;
  font-size: 15px;
  font-weight: 600;
  text-align: left;
  padding: 7px 10px;
}
.show-grid [aria-pressed='true'] {
  border-color: var(--blue);
  background: #e7f5ff;
  color: #0063a3;
}
.tick {
  width: 16px;
  margin-left: auto;
  flex: none;
}
.playhouse .notice {
  margin: 0 12px 12px;
  text-align: center;
  color: #587289;
  line-height: 1.45;
}
@media (orientation: landscape) and (max-height: 540px) and (min-width: 600px) and (pointer: coarse),
  (min-width: 600px) and (max-width: 760px) and (max-height: 540px) {
  .theater-inner {
    display: grid;
    grid-template-columns: 1fr 1.04fr;
    align-items: start;
    gap: 16px;
  }
  .playhouse {
    width: min(100%, max(246px, (100dvh - 235px - env(safe-area-inset-bottom)) * 1.98));
    justify-self: center;
    position: sticky;
    top: 0;
  }
  .repertoire h3 {
    margin-top: 0;
  }
  .show-grid button {
    gap: 5px;
    font-size: 13px;
    padding: 5px 6px;
    min-height: 44px;
  }
  .show-grid {
    gap: 6px;
  }
  .repertoire h3 {
    margin-bottom: 8px;
  }
  .show-grid :deep(svg:first-child) {
    width: 26px;
  }
  .program {
    padding: 7px 10px;
  }
  .program strong {
    font-size: 16px;
  }
  html[data-layout='seaside'] .program .room-action {
    font-size: 13px;
    padding-inline: 10px;
  }
  .tick {
    display: none;
  }
}
@media (min-width: 761px) {
  .playhouse .notice {
    margin-bottom: 10px;
  }
}
@media (max-width: 380px) {
  .show-grid button {
    font-size: 13px;
    gap: 5px;
    padding-inline: 6px;
  }
  .program {
    padding: 12px 9px;
  }
  .program strong {
    font-size: 16px;
  }
  html[data-layout='seaside'] .program .room-action {
    font-size: 14px;
    padding-inline: 12px;
  }
  .tick {
    width: 12px;
  }
}
@media (prefers-reduced-motion: no-preference) {
  .actors :deep(.companion-theater),
  .bear {
    animation: entrance 0.32s ease-out;
  }
  .playing .bear {
    animation: bow 0.65s ease-in-out 2;
  }
  @keyframes entrance {
    from {
      opacity: 0.2;
      translate: 0 6px;
    }
  }
  @keyframes bow {
    50% {
      translate: 0 -8px;
      rotate: -5deg;
    }
  }
}
</style>
