<template>
  <g stroke="#758697" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">
    <!-- Same round seated proportions as the other three dogs. -->
    <g class="dog-body">
      <path d="M66 84Q85 88 88 76 91 69 86 66Q91 80 73 77Z" fill="#697888"/>
      <path d="M86 66Q90 69 88 76L82 75Q87 72 86 66Z" fill="#FAF7EF" stroke="none"/>
      <path d="M36 61Q28 68 29 82 29 94 42 94H65Q78 92 73 78L65 62Z" fill="#697888"/>
      <path d="M42 65Q50 71 59 65L62 80 57 83 58 89 50 92 42 86 39 76Z" fill="#FAF7EF" stroke="none"/>
      <path d="M65 79Q75 80 72 91L66 94H57" fill="#697888"/>
      <path d="M60 90Q66 87 73 90L76 94Q75 98 64 98 56 98 57 94Z" fill="#FAF7EF"/>
      <path d="M64 93v2m4-2v2" stroke-width=".75" opacity=".6"/>
      <path d="M49 76 49 91" stroke="#697888" stroke-width="8"/>
      <ellipse cx="48" cy="94" rx="8" ry="4" fill="#FAF7EF"/>
      <path d="M46 93v2m4-2v2" stroke-width=".75" opacity=".6"/>
    </g>
    <!-- A curved upper arm stays fixed at the shoulder; the white paw follows one continuous path. -->
    <path :d="`M35 72Q${paw.elbow.x} ${paw.elbow.y} ${paw.x} ${paw.y}`" fill="none" stroke="#758697" stroke-width="9"/>
    <path :d="`M35 72Q${paw.elbow.x} ${paw.elbow.y} ${paw.x} ${paw.y}`" fill="none" stroke="#697888" stroke-width="6"/>
    <ellipse :cx="paw.x" :cy="paw.y" rx="7" ry="3.8" fill="#FAF7EF"/>
    <path :d="`M${paw.x - 2} ${paw.y - 1}v2m4-2v2`" stroke-width=".7" opacity=".6"/>
    <path :d="`M36 65Q47 67 ${50 - 7 * lower} ${64 + 16 * lower}L59 79 45 84 35 76Z`" fill="#FAF7EF" stroke="none"/>
    <g class="dog-head" :transform="`translate(${-11 * lower} ${24 * lower + chew * .45}) rotate(${-5 * lower} 50 65)`">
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
