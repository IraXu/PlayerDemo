<template>
  <header class="room-header">
    <div class="room-brand">
      <button aria-label="打开隐藏彩蛋" class="brand-cat" @click="$emit('egg')">
        <svg viewBox="0 0 56 48" fill="none" aria-hidden="true" stroke-linecap="round" stroke-linejoin="round">
          <g transform="rotate(-5 28 25)">
            <path
              d="M7 21C6 16 5 7 6 4Q7 2 10 4L21 11Q28 9 35 11L47 3Q50 1 50 5L49 21C54 35 44 44 28 44C12 44 2 36 7 21Z"
              stroke="currentColor"
              stroke-width="3.2"
            />
            <path
              d="M6 26C17 26 21 17 27 17C33 17 38 25 50 25C52 37 42 44 28 44C14 44 4 37 6 26Z"
              fill="currentColor"
            />
            <path d="M12 10l5 4-5 2Zm32 0-5 4 5 2Z" fill="currentColor" />
            <g stroke="var(--blue)" stroke-width="2.5">
              <path d="M16 28q3 3 6 0m12 0q3 3 6 0" />
              <path d="M28 33q-1 4-5 3m5-3q1 4 5 3" stroke-width="2.1" />
            </g>
            <path d="M25 31q3-1 6 0-3 6-6 0Z" fill="var(--blue)" />
            <path d="M2 28l7 2m-6 7 7-2m44-7-7 2m6 7-7-2" stroke="currentColor" stroke-width="2.5" />
          </g>
        </svg>
      </button>
      {{ copy.title }}
    </div>
    <nav
      ref="nav"
      class="room-nav"
      aria-label="主导航"
      :class="{ dragging: dragIndex !== null }"
      :style="{ '--position': dragIndex ?? current }"
    >
      <span ref="slider" class="tab-slider" aria-hidden="true"></span>
      <button class="jump-cafe" @click="cafe">猫咖小憩 <span aria-hidden="true">↓</span></button>
      <button
        v-for="(tab, i) in tabs"
        :key="tab.id"
        :class="['nav-' + tab.id, { highlighted: (preview ?? current) === i }]"
        :aria-current="current === i ? 'page' : undefined"
        :aria-label="tab.label"
        @click="choose(i)"
      >
        <NavArt :name="tab.id" />
        <span>{{ tab.label }}</span>
        <i v-if="tab.id === 'mail' && unread" class="unread-dot" aria-label="有未读信件" />
      </button>
    </nav>
  </header>
</template>
<script setup lang="ts">
import { computed, onMounted, onBeforeUnmount, ref, watch } from 'vue'
import { copy } from '../theme'
import { tabbed } from './layout'
import NavArt from './NavArt.vue'
const tabs = [
  { id: 'home', label: '看猫' },
  { id: 'theater', label: '小剧场' },
  { id: 'mail', label: '信箱' },
  { id: 'settings', label: '设置' },
] as const
type Tab = (typeof tabs)[number]['id']
const props = defineProps<{ unread: boolean; active: Exclude<Tab, 'home'> | null }>()
const emit = defineEmits<{ select: [tab: Tab]; egg: [] }>()
const nav = ref<HTMLElement>()
const slider = ref<HTMLElement>()
const preview = ref<number | null>(null)
const reduced = matchMedia('(prefers-reduced-motion: reduce)')
const current = computed(() => tabs.findIndex((t) => t.id === (props.active ?? 'home')))
const dragIndex = ref<number | null>(null)
function choose(index: number) {
  const tab = tabs[index]
  if (tab) emit('select', tab.id)
}
function cafe() {
  document.getElementById('cafe-heading')?.focus({ preventScroll: true })
  document
    .querySelector('.activities')
    ?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })
}

// 底栏按落点选中，可跨多栏。内容区按方向切换相邻页，保留纵向滚动。
type Gesture = {
  id: number
  x: number
  y: number
  start: number
  bar: boolean
  moved: boolean
  left: number
  width: number
  target: number
  canFlick: boolean
  time: number
}
let gesture: Gesture | undefined
let swallowClick = false
let spring: Animation | undefined
let releasePosition: number | undefined
const clampTab = (index: number) => Math.max(0, Math.min(tabs.length - 1, index))

function clearDrag() {
  gesture = undefined
  dragIndex.value = null
  preview.value = null
}
function down(e: PointerEvent) {
  clearDrag()
  swallowClick = false
  if (!tabbed.value || !nav.value || !e.isPrimary || e.button !== 0 || !(e.target instanceof Element)) return
  if (document.querySelector('.room-tab .about-project')) return
  const bar = nav.value.contains(e.target)
  if (
    !bar &&
    (!e.target.closest('.room-cover,.activities,.room-tab,.stage.live') ||
      e.target.closest('input,textarea,select,a,.preferences button,.stream-tools,.mini,.pseudo,.about-project') ||
      e.clientX < 24 ||
      e.clientX > innerWidth - 24 ||
      e.pointerType === 'mouse')
  )
    return
  const first = nav.value.querySelector('.nav-home')!.getBoundingClientRect()
  if (!first.width) return
  gesture = {
    id: e.pointerId,
    x: e.clientX,
    y: e.clientY,
    time: e.timeStamp,
    start: current.value,
    bar,
    moved: false,
    left: first.left,
    width: first.width,
    target: current.value,
    canFlick: !bar || Math.floor((e.clientX - first.left) / first.width) === current.value,
  }
}

function move(e: PointerEvent) {
  const g = gesture
  if (!g || g.id !== e.pointerId) return
  const dx = e.clientX - g.x
  const dy = e.clientY - g.y
  if (!g.moved) {
    if (g.bar) {
      if (Math.abs(dx) < 6) return
      if (e.isTrusted && e.type === 'pointermove' && nav.value && !nav.value.hasPointerCapture(e.pointerId)) {
        nav.value.setPointerCapture(e.pointerId)
      }
    } else {
      if (Math.max(Math.abs(dx), Math.abs(dy)) < 9) return
      if (Math.abs(dx) < Math.abs(dy) * 1.2) return clearDrag()
    }
    spring?.cancel()
    g.moved = true
  }
  const pos = g.bar
    ? (e.clientX - g.left) / g.width - 0.5
    : g.start - Math.max(-1, Math.min(1, dx / Math.min(110, innerWidth * 0.28)))
  const bounded = clampTab(pos)
  dragIndex.value = bounded + 0.19 * Math.tanh(pos - bounded)

  // 已滑过分界线后，容许松手时退回约 12px。刻意反向拖动仍能改选。
  if (g.target === g.start || Math.abs(bounded - g.target) > 0.65) g.target = Math.round(bounded)
  if (g.target !== g.start) g.canFlick = false
  preview.value = g.target
}

function end(e: PointerEvent) {
  const g = gesture
  if (!g || g.id !== e.pointerId) return
  if (!tabbed.value || e.type === 'pointercancel') return clearDrag()
  // 快速甩动可能在最后一帧 pointermove 之前就抬手。
  move(e)
  if (!g.moved || dragIndex.value === null) return clearDrag()
  swallowClick = true
  const dx = e.clientX - g.x
  const distance = Math.abs(dx)
  const fast = distance >= 24 && distance / Math.max(1, e.timeStamp - g.time) >= 0.42
  if (g.canFlick && g.target === g.start) {
    const threshold = g.bar ? g.width * 0.38 : Math.min(48, innerWidth * 0.12)
    if (fast || distance >= threshold) g.target = clampTab(g.start + Math.sign(dx) * (g.bar ? 1 : -1))
  }
  const position = dragIndex.value
  clearDrag()
  if (g.target === g.start) {
    settle(position, g.start, Math.sign(g.start - position))
    return
  }
  releasePosition = position
  choose(g.target)
}

function suppress(e: MouseEvent) {
  if (swallowClick && e.detail) {
    e.preventDefault()
    e.stopPropagation()
    swallowClick = false
  }
}

// 位移和形变分开，跨三栏时也只多弹出几像素。
function settle(from: number, to: number, direction: number) {
  if (!slider.value || reduced.matches) return
  spring?.cancel()
  const frame = (index: number, width: number, height: number, offset: number) => ({
    transform: `translateX(${index * 100}%) scale(${width}, ${height})`,
    offset,
    easing: 'ease-out',
  })
  spring = slider.value.animate(
    [
      frame(from, 1.08, 0.94, 0),
      frame(to + direction * 0.075, 0.91, 1.09, 0.38),
      frame(to - direction * 0.036, 1.055, 0.97, 0.62),
      frame(to + direction * 0.012, 0.99, 1.01, 0.82),
      frame(to, 1, 1, 1),
    ],
    { duration: 470 },
  )
}

watch(tabbed, clearDrag)
// A short directional spring keeps the fixed navigation and live video stationary.
watch(
  current,
  (to, from) => {
    const position = releasePosition ?? from
    releasePosition = undefined
    if (!tabbed.value || reduced.matches) return
    const direction = Math.sign(to - from)
    settle(position, to, direction)
    const targets = document.querySelectorAll(to === 0 ? '.room-cover,.activities' : '.room-tab > *')
    for (const target of targets) {
      target.animate?.(
        [
          { translate: `${direction * 55}px 0`, opacity: 0.55, easing: 'ease-out' },
          { translate: `${direction * -8}px 0`, opacity: 1, offset: 0.47, easing: 'ease-in-out' },
          { translate: `${direction * 3}px 0`, offset: 0.73, easing: 'ease-out' },
          { translate: '0 0' },
        ],
        { duration: 430 },
      )
    }
  },
  { flush: 'post' },
)
onMounted(() => {
  window.addEventListener('blur', clearDrag)
  document.addEventListener('pointerdown', down, true)
  document.addEventListener('pointermove', move, true)
  document.addEventListener('pointerup', end, true)
  document.addEventListener('pointercancel', end, true)
  document.addEventListener('click', suppress, true)
})
onBeforeUnmount(() => {
  window.removeEventListener('blur', clearDrag)
  document.removeEventListener('pointerdown', down, true)
  document.removeEventListener('pointermove', move, true)
  document.removeEventListener('pointerup', end, true)
  document.removeEventListener('pointercancel', end, true)
  document.removeEventListener('click', suppress, true)
})
</script>
