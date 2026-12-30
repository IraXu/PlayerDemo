<template>
  <section ref="cover" class="room-cover" :class="{ waking, pending: status !== 'idle' }">
    <div class="panorama" aria-hidden="true">
      <CoastView />
      <div class="window-frame"></div>
    </div>
    <ReadingRoom :elapsed="elapsed" :active="active && status === 'idle'" />
    <h1 v-if="status === 'idle'" class="room-title">
      <span>有{{ isBear ? '熊' : '猫' }}在，</span><span>一切都好。</span>
    </h1>
    <div class="room-caption">
      <strong>{{ isBear ? 'BEAR' : 'CAT' }} CAM <b>／</b> 017</strong>
      <time>{{ date }}</time>
    </div>
    <div class="cover-actions">
      <div v-if="status !== 'idle'" class="connection-info" role="status">
        <h2>{{ title }}</h2>
        <p>{{ description }}</p>
      </div>
      <button
        v-if="status === 'idle'"
        type="button"
        class="start-stream cover-wand"
        :aria-busy="waking"
        @click.stop="wake"
      >
        <svg
          ref="toy"
          viewBox="0 0 175 78"
          aria-hidden="true"
          fill="none"
          stroke="#122646"
          stroke-width="2.2"
          stroke-linejoin="round"
          stroke-linecap="round"
        >
          <g :transform="wand.transform">
            <g class="grip">
              <FeatherWand :angle="wand.angle" :swing="wand.swing" />
            </g>
          </g>
          <g class="wand-accents" stroke="#0071b9" stroke-width="2">
            <path d="M15 30 9 25m6 13-10-1M81 69q23-5 55 0" />
          </g>
        </svg>
        <span>{{ isBear ? '逗熊' : '逗猫' }}</span>
      </button>
      <div v-else class="connect-buttons">
        <button
          class="room-action start-stream"
          :disabled="loading"
          :aria-busy="loading"
          @click.stop="$emit('start')"
        >
          <SpinnerIcon v-if="loading" class="spinner" />
          <RefreshIcon v-else-if="status === 'error'" />
          <RoomIcon v-else name="play" :size="18" />
          {{
            loading
              ? status === 'switching'
                ? '切换中'
                : '连接中'
              : status === 'error'
                ? '重新连接'
                : isBear
                  ? '逗熊'
                  : '逗猫'
          }}
        </button>
        <button class="cancel-stream" @click.stop="$emit('close')">
          {{ loading ? '取消' : '返回' }}
        </button>
      </div>
    </div>
  </section>
</template>
<script setup lang="ts">
import { computed, onBeforeUnmount, ref, shallowRef, watch } from 'vue'
import { isBear } from '../theme'
import { RefreshIcon, SpinnerIcon } from '../ui/icons'
import CoastView from './CoastView.vue'
import FeatherWand from './FeatherWand.vue'
import { WAKE_DURATION, wandPose } from './teaseMotion'
import ReadingRoom from './ReadingRoom.vue'
import RoomIcon from './RoomIcon.vue'
const props = defineProps<{
  active: boolean
  status: string
  loading: boolean
  title: string
  description: string
}>()
const emit = defineEmits<{ start: []; close: [] }>()
const cover = ref<HTMLElement>()
const toy = ref<SVGSVGElement>()
const elapsed = ref(0)
const mapping = shallowRef<{ matrix: DOMMatrix; home: { x: number; y: number; scale: number } }>()
const waking = computed(() => !!mapping.value)
let frame = 0
let resize: ResizeObserver | undefined

// Map between the two SVG viewBoxes once per layout change, never during a frame.
function measure() {
  const room = cover.value?.querySelector<SVGSVGElement>('.reading-room')?.getScreenCTM()
  const button = toy.value?.getScreenCTM()
  if (!room?.a || !button?.a) return
  const matrix = button.inverse().multiply(room)
  const { x, y } = new DOMPoint(29, 39).matrixTransform(matrix.inverse())
  mapping.value = { matrix, home: { x, y, scale: 1 / matrix.a } }
}
const wand = computed(() => {
  if (!mapping.value) return { transform: 'translate(29 39)', angle: 0, swing: 0 }
  const { matrix, home } = mapping.value
  const pose = wandPose(elapsed.value, home)
  const { a, b, c, d, e, f } = matrix.translate(pose.x, pose.y).scale(pose.scale)
  const transform = `matrix(${a} ${b} ${c} ${d} ${e} ${f})`
  return { ...pose, transform }
})
function cancelWake() {
  cancelAnimationFrame(frame)
  resize?.disconnect()
  resize = undefined
  document.removeEventListener('visibilitychange', cancelWake)
  mapping.value = undefined
  elapsed.value = 0
}
function wake() {
  if (waking.value || !props.active || props.status !== 'idle') return
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) measure()
  if (!mapping.value) {
    emit('start')
    return
  }
  document.addEventListener('visibilitychange', cancelWake)
  resize = new ResizeObserver(measure)
  if (cover.value) resize.observe(cover.value)
  const start = performance.now()
  function tick(now: number) {
    if (!waking.value) return
    elapsed.value = Math.max(0, now - start)
    if (elapsed.value < WAKE_DURATION) {
      frame = requestAnimationFrame(tick)
      return
    }
    cancelWake()
    if (props.active && !document.hidden && !document.querySelector('.ui-modal-backdrop')) emit('start')
  }
  frame = requestAnimationFrame(tick)
}
watch(
  () => props.active,
  (active) => {
    if (!active) cancelWake()
  },
)
onBeforeUnmount(cancelWake)

const formatDate = () => {
  const d = new Date()
  return (
    [d.getFullYear(), String(d.getMonth() + 1).padStart(2, '0'), String(d.getDate()).padStart(2, '0')].join('.') +
    '  ' +
    ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'][d.getDay()]
  )
}
const date = ref(formatDate())
const timer = window.setInterval(() => {
  date.value = formatDate()
}, 60000)
onBeforeUnmount(() => clearInterval(timer))
</script>

<style scoped>
.cover-wand {
  position: relative;
  width: clamp(152px, 15vw, 218px);
  padding: 0;
  border: 0;
  background: none;
  color: var(--blue);
  font-size: clamp(18px, 1.65vw, 24px);
  font-weight: 800;
  letter-spacing: 0.18em;
}
.cover-wand svg {
  display: block;
  width: 100%;
  overflow: visible;
  pointer-events: none;
}
.cover-wand span {
  position: absolute;
  left: 36%;
  right: 11%;
  top: 62%;
  transform: translateY(-50%);
  transition: opacity 0.14s;
}
.wand-accents {
  transition: opacity 0.12s;
}
.waking .cover-wand span,
.waking .wand-accents {
  opacity: 0;
}
@media (hover: hover) and (prefers-reduced-motion: no-preference) {
  .grip {
    transform-origin: 135px -7px;
    transition: transform 0.24s cubic-bezier(0.25, 1.55, 0.45, 1);
  }
  .room-cover:not(.waking) .cover-wand:is(:hover, :focus-visible) .grip {
    transform: rotate(4deg);
  }
}
@media (prefers-reduced-motion: no-preference) {
  .pending .cover-actions {
    animation: connect-in 0.24s ease-out;
  }
  @keyframes connect-in {
    from {
      opacity: 0;
    }
  }
}
@media (max-width: 360px), (orientation: landscape) and (max-height: 540px) {
  .cover-wand {
    width: 134px;
    font-size: 14px;
  }
}
</style>
