<template>
  <svg
    viewBox="0 0 600 470"
    class="reading-room"
    fill="none"
    stroke-linejoin="round"
    stroke-linecap="round"
  >
    <defs>
      <pattern
        id="cushion-stripes"
        patternUnits="userSpaceOnUse"
        width="16"
        height="16"
        patternTransform="rotate(30)"
      >
        <rect width="16" height="16" fill="#fff" />
        <rect width="7" height="16" fill="#b5def3" />
      </pattern>
    </defs>
    <!-- A low, slipcovered reading chair -->
    <g fill="#122646">
      <path
        d="m190 335 22 1-7 87q-7 5-13 0Zm284 0 25-2-1 90q-6 4-12 1ZM241 315h17l-9 89-11 2Zm187 0h17l5 90-10 1Z"
      />
    </g>
    <g fill="#8bc9e9">
      <path d="M216 250C221 174 173 38 237 27 302 16 447 23 479 35c45 16 18 149 14 206l-60 65-182-5Z" />
      <path
        d="M158 332c4-69-20-133-7-162 13-25 80-18 91 7 7 15-3 62 7 81l202-1q9-21 4-75c-2-39 92-53 97-3 5 46-15 99-11 162 1 26-22 28-57 28-60-1-233 6-311-3q-22-3-15-34Z"
      />
    </g>
    <path d="M245 243c-7-76-14-104 40-110 50-6 134-2 152 20 15 17 8 54 11 91Z" fill="#62aeda" />
    <g stroke="white" stroke-width="2.2">
      <path
        d="M160 170q31-20 50 8c13 22 3 84 5 121m267 23c-2-46-5-111 7-144 8-20 28-23 41-17M243 66c7-19 48-16 82-16"
      />
      <path d="M230 314q89 8 237 1m-238-44q90-6 237-1" />
    </g>
    <path
      d="M359 185c-2-26 22-54 21-83 0-16 8-20 18-15 20 11 44 8 66 5q12-1 8 14c-9 27 5 51-1 74l-43 29Z"
      fill="url(#cushion-stripes)"
      stroke="white"
      stroke-width="3"
    />
    <g
      class="chair-cat"
      :class="{ petting }"
      :role="canPet ? 'button' : undefined"
      :tabindex="canPet ? 0 : undefined"
      :aria-label="canPet ? (isBear ? '摸摸小熊' : '摸摸小猫') : undefined"
      stroke="#122646"
      stroke-width="2.8"
      @click.stop="pet"
      @keydown.enter.prevent="pet"
      @keydown.space.prevent="pet"
    >
      <!-- The cat stretches from one armrest to the other. -->
      <g :transform="`rotate(${pose.tail + stretch.tail} 473 184)`">
        <path
          class="ink-tail"
          d="M442 185c52 2 84 27 79 84-4 47-31 63-23 99 4 19 19 19 22 9 4-14-8-14 6-43 11-23 32-49 27-95-5-56-54-88-101-80Z"
          fill="#122646"
        />
      </g>
      <path
        :d="`M242 167C286 ${117 - arch} 349 ${157 - arch} 386 ${142 - arch}
        C446 ${116 - arch} 497 147 491 191c-4 29-27 42-88 41l-146 6Z`"
        fill="white"
      />
      <path
        :d="`M323 ${144 - arch}c32 3 43 3 63-4C438 ${120 - arch} 472 ${139 - arch * 0.13} 483 155
          c7 9 10 22 7 35-41 0-45-19-72-12C384 187 340 213 323 ${144 - arch}Z`"
        fill="#122646"
      />
      <path d="M435 171c-31-2-48 23-44 38-22 0-45 7-47 18-2 10 29 8 53 7 47-2 67-12 72-28" fill="white" />
      <path d="M352 233q0-5 5-7m6 8q0-4 5-7m51-24q-13 7-28 6" />
      <path
        d="M279 185c3 14 1 26-14 33q-24 2-40 11c-20 9-12 20 4 17 25-5 50-2 66-8 23-9 30-25 30-42"
        fill="white"
      />
      <path d="M224 246q-1-5 6-9m6 7q0-5 5-7" />
      <g class="reach">
        <path :d="paw.edge" fill="white" />
        <path :transform="paw.toes" d="M-8 14q-3-6 3-12m4 14q-3-6 3-11" />
      </g>
      <g
        :transform="`${pose.head} translate(${-10 * stretch.paw} ${-24 * stretch.lift}) rotate(${-10 * stretch.lift} 225 208)`"
      >
        <g class="nap">
          <path v-if="!isBear" :d="ears + ' c18 36-2 66-39 72-29 5-60-9-62-32q-2-16 5-35Z'" fill="white" />
          <path
            v-else
            d="M179 162a22 22 0 1 1 28-29q17-9 41-2a22 22 0 1 1 30 26c15 44-14 70-51 68-39-2-61-29-48-63Z"
            fill="white"
          />
          <path
            v-if="!isBear"
            :d="ears + ' q7 14 6 25c-28 1-45-22-61-18-10 1-21 20-46 25q0-14 5-27Z'"
            fill="#122646"
          />
          <path
            v-if="pose.eyes < 0.12"
            :d="`M197 182q5 ${5 - 11 * stretch.yawn} 10-1m28-5q6 ${5 - 11 * stretch.yawn} 12-2`"
          />
          <g v-else fill="#122646" stroke="none">
            <g
              v-for="x in [202, 241]"
              :key="x"
              :transform="`translate(${x + gaze} ${x === 202 ? 183 : 177}) scale(1 ${pose.eyes})`"
            >
              <ellipse rx="5.8" ry="7.5" />
              <circle cx="-1.8" cy="-2.7" r="1.9" fill="white" />
            </g>
          </g>
          <g
            v-if="stretch.yawn"
            class="yawn"
            :transform="`translate(222 194) rotate(-9) scale(${Math.sqrt(stretch.yawn)} ${stretch.yawn})`"
          >
            <path d="M-11 0Q0-6 11 0C12 14 7 25 0 25S-12 14-11 0Z" fill="#122646" />
            <path d="M-7 15Q0 10 7 15C5 25-5 25-7 15Z" fill="#ef7045" stroke="none" />
            <path d="M-9 1l4 1-1 5ZM9 1L5 2l1 5Z" fill="white" stroke="none" />
          </g>
          <path d="M222 190q-3 9-10 6m10-6q7 7 12 2" />
          <path d="m217 187 8-2-3 5Z" fill="#122646" />
          <g v-if="petting" fill="#ffac98" stroke="none">
            <ellipse cx="199" cy="193" rx="8" ry="4" />
            <ellipse cx="246" cy="187" rx="8" ry="4" />
          </g>
          <path
            :d="`M194 193Q172 188 155 ${191 - fan}M196 200Q170 201 162 ${207 + fan}M250 186Q262 177 285 ${175 - fan}M252 192Q269 188 286 ${191 + fan}`"
            stroke-width="1.8"
          />
        </g>
      </g>
    </g>
    <path
      v-if="petting"
      :key="petting"
      class="pet-heart"
      d="M299 105C293 98 278 94 279 82C280 71 293 69 299 79C304 68 318 70 319 81C320 91 306 101 299 105Z"
      fill="#f26c43"
      stroke="white"
      stroke-width="3"
      pointer-events="none"
    />
    <g
      v-if="pose.streak && elapsed < CONTACT + 130"
      :opacity="1 - Math.max(0, elapsed - CONTACT) / 130"
      :stroke-dasharray="`${pose.streak} 1`"
      stroke="#fff"
      stroke-width="3"
    >
      <path pathLength="1" d="M165 335Q191 357 248 327" />
      <path pathLength="1" d="M185 357Q210 360 230 349" stroke-width="2" />
    </g>
    <g
      v-if="pose.impact"
      class="tap-ink"
      :opacity="pose.impact"
      :transform="`translate(${bell.x - 6} ${bell.y + 18})`"
      stroke-linecap="round"
    >
      <g :transform="`scale(${0.55 + (elapsed - CONTACT) / 200})`" stroke="white" stroke-width="4">
        <path d="M-24 -9l-15 -5m22-6-7-13M15 20l11 10M2 26l2 15" />
        <path d="M24 4l19 4M-15 25l-6 10" stroke="#ffdf57" />
      </g>
    </g>
    <g stroke="white" stroke-width="2.6" :transform="`translate(${-19 * stretch.lift} ${-12 * stretch.lift})`">
      <path d="M118 149q-13-12-34-17m40 6q-7-14-22-24m39 15-11-25" />
    </g>
    <!-- Books, an enamel cup and one loose strand -->
    <g stroke="#122646" stroke-width="2.5">
      <path fill="white" d="m18 408 114 1v22l-114-1Z" />
      <path d="m132 409 11-1v23h-11q-7-8 0-22Z" fill="#122646" />
      <path d="M128 408H19q-12 11 0 22l115 1m-101-13 55 1m10 2h20" />
      <path fill="white" d="m34 388 119-7 1 21-120 6Z" />
      <path d="m148 381-112 7q-6 10 2 20l113-6" stroke="#ef7045" stroke-width="5" />
      <path d="m95 393 46-3m-71 7 36-2" />
      <path d="M56 371q0-4 9-5h57q7 0 7 8l-2 10-69 1Z" fill="#122646" />
      <path d="M70 332c-31-5-21 32 5 25" stroke-width="7" />
      <path d="M64 325q25-4 50 0c1 24-3 36-13 42H79q-16-6-15-42Z" fill="white" />
      <path d="M65 326q21 6 48 0" />
    </g>
    <path d="M81 308c-18-20 14-29-3-48m14 48c-10-14 9-17 4-33" stroke="white" stroke-width="2.4" />
    <g stroke="#e86439" stroke-width="3">
      <path d="M167 430c26 15 68-6 100 2 48 12 72-17 44-18-26-1-27 33 45 33 50 0 58-19 94-7" />
      <circle cx="165" cy="410" r="26" fill="#f26c43" />
      <path
        d="M146 395q30 6 36 32m-28-37q27 9 33 26m-43 6q7-12 20-16m-14 22q6-11 21-16m-11 21q1-7 13-14"
        stroke="#ffb599"
        stroke-width="2"
      />
    </g>
  </svg>
</template>
<script setup lang="ts">
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import { isBear } from '../theme'
import { bell, catPose, CONTACT, foreleg, track } from './teaseMotion'
import { useCatStretch } from './useCatStretch'

const props = defineProps<{ elapsed: number; active: boolean; waking: boolean }>()
const canPet = computed(() => props.active && !props.waking)
const petting = ref(0)
let petTimer = 0
function endPet() {
  clearTimeout(petTimer)
  petting.value = 0
}
function pet(event: MouseEvent | KeyboardEvent) {
  if (!canPet.value || ('repeat' in event && event.repeat)) return
  clearTimeout(petTimer)
  petting.value++
  petTimer = window.setTimeout(endPet, 900)
}
watch(canPet, endPet)
onBeforeUnmount(endPet)

const stretch = useCatStretch(
  () => props.active,
  () => props.elapsed,
)
const arch = computed(() => stretch.value.arch * 24)
const fan = computed(() => stretch.value.yawn * 7)
const pose = computed(() => catPose(props.elapsed))
const ears = computed(() => {
  const tilt = pose.value.ear * 12 - stretch.value.yawn * 8
  return `M181 157 Q172 152 ${160 + tilt} ${124 - tilt} Q${162 + tilt} ${120 - tilt} 204 133 q16-11 39-5 L${277 - tilt / 2} ${106 - tilt / 3} Q281 111 277 152`
})
const paw = computed(() => foreleg(pose.value.reach, pose.value.curl, stretch.value.paw))
const gaze = computed(() => track(props.elapsed, [300, 4], [525, 0], [720, 4], [990, 1], [1220, 5]))
</script>
<style scoped>
.chair-cat {
  -webkit-tap-highlight-color: transparent;
  user-select: none;
}
.chair-cat[role="button"] { cursor: pointer }
.reading-room .chair-cat:focus { outline: none }
.chair-cat:focus-visible { filter: drop-shadow(0 0 4px #ffdf57) }
@media (prefers-reduced-motion: no-preference) {
  .nap {
    transform-origin: 224px 216px;
    animation: nap 4.8s ease-in-out infinite;
  }
  .ink-tail {
    transform-origin: 473px 184px;
    animation: sweep 7s ease-in-out infinite;
  }
  .petting .nap { animation: nuzzle .8s ease-in-out }
  .petting .ink-tail { animation: flick .85s ease-in-out }
  .pet-heart {
    transform-origin: 299px 105px;
    animation: heart-rise .9s ease-out both;
  }
}
@keyframes nuzzle {
  32% { transform: translate(-3px, -9px) rotate(-6deg) }
  64% { transform: translate(2px, -3px) rotate(3deg) }
}
@keyframes flick {
  28% { transform: rotate(-10deg) }
  60% { transform: rotate(3deg) }
}
@keyframes heart-rise {
  from { transform: scale(.3); opacity: 0 }
  24% { transform: translateY(-5px) scale(1.1); opacity: 1 }
  62% { opacity: 1 }
  to { transform: translateY(-36px) scale(.85); opacity: 0 }
}
@keyframes nap {
  50% {
    transform: translateY(-2px) rotate(1deg);
  }
}
@keyframes sweep {
  35%,
  50% {
    transform: rotate(-4deg);
  }
  43% {
    transform: rotate(-2deg);
  }
}
</style>
