<template>
  <g stroke="#758697" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">
    <!-- 坐姿和探头时保持一致：圆背、白胸，前爪落在同一条地面线上 -->
    <g class="collie-body">
      <path d="M67 82Q81 86 86 80 89 76 86 72" fill="none" stroke="#697888" stroke-width="7"/>
      <path d="M36 64C29 70 28 80 32 87 38 93 62 93 68 87 72 80 71 70 65 64Z" fill="#697888"/>
      <path d="M43 68Q50 74 57 68L62 88Q50 94 38 88Z" fill="#FAF7EF" stroke="none"/>
      <path d="M35 76 34 85M65 76 66 85" opacity=".45"/>
      <ellipse cx="63" cy="89" rx="8" ry="4.2" fill="#FAF7EF"/>
      <path d="M61 88v2m4-2v2" stroke-width=".7" opacity=".55"/>
      <path d="m43 75 9 11 8-11" fill="#A9B4CF" stroke="none"/>
    </g>
    <!-- 一只前爪沿固定轨迹去按按钮，另一只留在原地撑住身体 -->
    <path :d="`M35 72Q${paw.elbow.x} ${paw.elbow.y} ${paw.x} ${paw.y}`" fill="none" stroke="#758697" stroke-width="9"/>
    <path :d="`M35 72Q${paw.elbow.x} ${paw.elbow.y} ${paw.x} ${paw.y}`" fill="none" stroke="#697888" stroke-width="6"/>
    <ellipse :cx="paw.x" :cy="paw.y" rx="7" ry="3.8" fill="#FAF7EF"/>
    <path :d="`M${paw.x - 2} ${paw.y - 1}v2m4-2v2`" stroke-width=".7" opacity=".6"/>
    <g class="collie-head" :transform="`translate(${-11 * lower} ${24 * lower + chew * .45}) rotate(${-5 * lower} 50 65)`">
      <CollieHead :eating="lower > .8"/>
    </g>
  </g>
</template>
<script setup lang="ts">
import { computed } from 'vue'
import CollieHead from './CollieHead.vue'
import { colliePaw } from '../companion/collie'
const props = defineProps<{ lower: number; chew: number; tap: number; time: number }>()
const paw = computed(() => colliePaw(props.time))
</script>
