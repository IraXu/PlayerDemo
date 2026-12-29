<template>
  <div class="collie-show" aria-hidden="true">
    <svg class="collie-stage" :style="stageStyle" viewBox="0 -55 310 200" fill="none">
      <ellipse :cx="dogFoot.x" :cy="dogFoot.y" :rx="34 * dogScale" :ry="3 * dogScale" fill="#9AA4A7" :opacity=".12 * frame.dogOpacity"/>
      <g :opacity="frame.buttonOpacity" :transform="`translate(${button.x} ${button.y}) scale(${dogScale})`" stroke="#A68B91" stroke-width="1.2">
        <g :transform="`translate(0 ${frame.tap > .9 ? 1 : 0})`">
          <ellipse cy="5" rx="20" ry="5" fill="#D5DADB" stroke="#95A4AF"/>
          <path d="M-16 1v3q16 8 32 0v-3" fill="#CBA7A8"/>
          <ellipse cy="1" rx="16" :ry="frame.tap > .9 ? 3 : 5" fill="#EBC5C0"/>
          <path d="m-5 0 3-2v6m4-5q4 2 0 4" stroke="#FFFAEF" fill="none"/>
        </g>
      </g>
      <g :transform="`translate(${dog.x} ${dog.y}) scale(${dogScale})`" :opacity="frame.dogOpacity"><CollieActor :time="t" :lower="frame.lower" :chew="frame.chew" :tap="frame.tap"/></g>
      <g :transform="`translate(${cat.x} ${cat.y}) scale(${catScale})`" :opacity="t < 1.7 ? 0 : 1">
        <AnimalArtwork/>
        <path v-if="t >= 1.7" :d="catArm" fill="none" stroke="#758697" stroke-width="8"/>
        <path v-if="t >= 1.7" :d="catArm" fill="none" stroke="#F3ECDD" stroke-width="5.5"/>
        <ellipse v-if="t >= 1.7" :cx="handLocal.x" :cy="handLocal.y" rx="5" ry="3.3" fill="#F8F5EC" stroke="#758697" stroke-width="1.3"/>
      </g>
      <g v-if="t >= 1.7" :transform="`translate(${bowl.x} ${bowl.y}) scale(${bowlScale})`" :opacity="t < 9 ? 1 : frame.dogOpacity">
        <ellipse cy="12" rx="21" ry="3" fill="#A5A19A" opacity=".13"/>
        <path d="M-20 0-16 12Q0 18 16 12L20 0" fill="#ADC2C5" stroke="#758697" stroke-width="1.4"/>
        <ellipse rx="20" ry="5" fill="#F1E8D4" stroke="#758697" stroke-width="1.4"/>
        <g v-for="i in 15" :key="i" :opacity="Math.max(0, Math.min(1, (frame.food * 15 - i + 1) * 2))"><ellipse :cx="((i - 1) % 5 - 2) * 6" :cy="-2 + Math.floor((i - 1) / 5) * 2" rx="2.8" ry="1.8" fill="#A27E59" stroke="#8E7154" stroke-width=".5"/></g>
        <path d="m-4 8 4 3 4-3" stroke="#FBFAF0" stroke-width="1.5" fill="none"/>
      </g>
      <g v-if="frame.buttonText" class="caption" :transform="`translate(${dog.x + 22} 30)`"><rect x="-28" y="-21" width="68" height="30" rx="12" fill="#FFFCF4" stroke="#D1B7B3"/><path d="m14 9 8 9 0-9" fill="#FFFCF4"/><text x="6" y="0">说话！</text></g>
      <g v-if="frame.catText" class="caption" transform="translate(125 29)"><rect x="-30" y="-23" width="68" height="30" rx="12" fill="#FFFCF4" stroke="#A9B9C4"/><path d="m-4 7-6 8 14-8" fill="#FFFCF4"/><text x="4" y="-2">吃吧！</text></g>
      <g v-if="t >= 8.2 && t < 8.9" class="caption" transform="translate(232 34)"><text x="0" y="0">嗝～</text></g>
    </svg>
  </div>
</template>
<script setup lang="ts">
import { computed, onMounted, onBeforeUnmount, ref } from 'vue'
import AnimalArtwork from './AnimalArtwork.vue'
import CollieActor from './CollieActor.vue'
import { sampleCollie, COLLIE_BUTTON, COLLIE_BOWL, COLLIE_DURATION } from '../companion/collie'
const props = withDefaults(defineProps<{ home: { x: number; y: number; size: number }; origin: { x: number; y: number }; dogSize?: number; reduced: boolean }>(), { dogSize: 66 })
const emit = defineEmits<{ status: [text: string]; finish: [] }>()
const t = ref(0)
const frame = computed(() => sampleCollie(t.value, props.reduced))
// 舞台按页面上的真实尺寸摆放猫和狗：狗脚和猫脚落在同一条地面线上
const dog = { x: 180, y: 46 }
const dogScale = props.dogSize / 100
const catScale = props.home.size / 100
const bowlScale = dogScale
const dogPoint = (x: number, y: number) => ({ x: dog.x + x * dogScale, y: dog.y + y * dogScale })
const button = dogPoint(COLLIE_BUTTON.x, COLLIE_BUTTON.y)
const bowlTarget = dogPoint(COLLIE_BOWL.x, COLLIE_BOWL.y)
const dogFoot = dogPoint(56, 97)
const scale = Math.min(1, (window.innerWidth - 16) / 310)
const x = Math.max(8, Math.min(window.innerWidth - 310 * scale - 8, props.origin.x - 190 * scale))
const y = Math.max(65, Math.min(window.innerHeight - 135 * scale, props.origin.y))
const stageStyle = { left: `${x}px`, top: `${y - 55 * scale}px`, width: `${310 * scale}px`, height: `${200 * scale}px` }
const home = { x: (props.home.x - x) / scale, y: (props.home.y - y) / scale }
const cat = computed(() => {
  const blend = frame.value.arrival * (1 - frame.value.leave)
  return { x: home.x + (105 - home.x) * blend, y: home.y + (40 - home.y) * blend }
})
const handRest = computed(() => ({ x: cat.value.x + 64 * catScale, y: cat.value.y + 88 * catScale }))
const bowl = computed(() => {
  const rest = { x: handRest.value.x + 12 * bowlScale, y: handRest.value.y - 4 * bowlScale }
  return {
    x: rest.x + (bowlTarget.x - rest.x) * frame.value.place,
    y: rest.y + (bowlTarget.y - rest.y) * frame.value.place,
  }
})
const handLocal = computed(() => {
  const withdraw = Math.max(0, Math.min(1, (t.value - 4.5) / .45))
  const release = withdraw * withdraw * (3 - 2 * withdraw)
  const held = {
    x: (bowl.value.x - 12 * bowlScale - cat.value.x) / catScale,
    y: (bowl.value.y + 4 * bowlScale - cat.value.y) / catScale,
  }
  return { x: held.x + (64 - held.x) * release, y: held.y + (88 - held.y) * release }
})
const catArm = computed(() => `M64 74Q${handLocal.value.x - 8} ${handLocal.value.y - 2} ${handLocal.value.x} ${handLocal.value.y}`)
let raf = 0, last = 0, called = false, fed = false, ended = false
function tick(now: number) {
  if (last) t.value += Math.min(.1, (now - last) / 1000)
  last = now
  if (!called && t.value >= .9) { called = true; emit('status', '说话！') }
  if (!fed && t.value >= 4.5) { fed = true; emit('status', '吃吧！') }
  if (t.value >= COLLIE_DURATION) { ended = true; emit('finish'); return }
  raf = requestAnimationFrame(tick)
}
function stop() { if (raf) { cancelAnimationFrame(raf); raf = 0 } }
function start() { if (raf || ended || document.hidden) return; last = 0; raf = requestAnimationFrame(tick) }
function onVisibility() { if (document.hidden) stop(); else start() }
onMounted(() => { start(); document.addEventListener('visibilitychange', onVisibility) })
onBeforeUnmount(() => { stop(); document.removeEventListener('visibilitychange', onVisibility) })
</script>
<style scoped>
.collie-show{position:fixed;inset:0;z-index:1500;pointer-events:none;overflow:hidden}.collie-stage{position:absolute;overflow:visible}.caption text{text-anchor:middle;fill:#8F776A;font:700 15px sans-serif}
</style>
