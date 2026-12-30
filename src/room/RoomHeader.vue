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
      <button class="jump-cafe" @click="cafe">猫咖小憩 <span aria-hidden="true">↓</span></button>
      <button
        v-for="(tab, i) in tabs"
        :key="tab.id"
        :class="'nav-' + tab.id"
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

// The bar tracks the finger directly. A swipe across a page advances one page.
let gesture: { id: number; x: number; y: number; bar: boolean; index: number; moved: boolean } | undefined
let swallowClick = false
function down(e: PointerEvent) {
  gesture = undefined
  dragIndex.value = null
  swallowClick = false
  if (!tabbed.value || !e.isPrimary || e.button !== 0 || !(e.target instanceof Element)) return
  if (document.querySelector('.room-tab .about-project')) return
  const bar = !!e.target.closest('.room-nav')
  if (
    !bar &&
    (!e.target.closest('.room-cover,.activities,.room-tab,.stage.live') ||
      e.target.closest('input,textarea,select,a,.preferences button,.stream-tools,.mini,.pseudo,.about-project') ||
      e.clientX < 24 ||
      e.clientX > innerWidth - 24 ||
      e.pointerType === 'mouse')
  )
    return
  gesture = { id: e.pointerId, x: e.clientX, y: e.clientY, bar, index: current.value, moved: false }
}
function move(e: PointerEvent) {
  const g = gesture
  if (!g || g.id !== e.pointerId || !nav.value) return
  const dx = e.clientX - g.x,
    dy = e.clientY - g.y
  if (!g.moved) {
    if (Math.max(Math.abs(dx), Math.abs(dy)) < 9) return
    if (Math.abs(dx) < Math.abs(dy) * 1.4) {
      gesture = undefined
      return
    }
    g.moved = true
  }
  const rect = nav.value.getBoundingClientRect()
  const pos = g.bar
    ? ((e.clientX - rect.left - 7) * tabs.length) / (rect.width - 14) - 0.5
    : g.index - Math.max(-1, Math.min(1, dx / (innerWidth * 0.38)))
  const bounded = Math.max(0, Math.min(tabs.length - 1, pos))
  dragIndex.value = bounded + 0.13 * Math.tanh(pos - bounded)
}
function end(e: PointerEvent) {
  const g = gesture
  if (!g || g.id !== e.pointerId) return
  gesture = undefined
  const drop = dragIndex.value
  dragIndex.value = null
  if (!tabbed.value || !g.moved || drop === null || e.type === 'pointercancel') return
  swallowClick = true
  const dx = e.clientX - g.x
  const index = g.bar
    ? Math.round(drop)
    : g.index - (Math.abs(dx) > Math.min(66, innerWidth * 0.14) ? Math.sign(dx) : 0)
  if (index !== g.index) choose(index)
}
function suppress(e: MouseEvent) {
  if (swallowClick && e.detail) {
    e.preventDefault()
    e.stopPropagation()
    swallowClick = false
  }
}
// A short directional spring keeps the fixed navigation and live video stationary.
watch(
  current,
  (to, from) => {
    if (!tabbed.value || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const direction = Math.sign(to - from)
    const targets = document.querySelectorAll(to === 0 ? '.room-cover,.activities' : '.room-tab > *')
    for (const target of targets) {
      target.animate?.(
        [
          { translate: `${direction * 34}px 0`, opacity: 0.55 },
          { translate: '0 0', opacity: 1 },
        ],
        { duration: 340, easing: 'cubic-bezier(.18,1.31,.4,1)' },
      )
    }
  },
  { flush: 'post' },
)
onMounted(() => {
  document.addEventListener('pointerdown', down, true)
  document.addEventListener('pointermove', move, true)
  document.addEventListener('pointerup', end, true)
  document.addEventListener('pointercancel', end, true)
  document.addEventListener('click', suppress, true)
})
onBeforeUnmount(() => {
  document.removeEventListener('pointerdown', down, true)
  document.removeEventListener('pointermove', move, true)
  document.removeEventListener('pointerup', end, true)
  document.removeEventListener('pointercancel', end, true)
  document.removeEventListener('click', suppress, true)
})
</script>
