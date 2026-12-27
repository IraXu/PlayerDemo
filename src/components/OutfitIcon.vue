<template>
  <svg class="outfit-icon" viewBox="0 0 32 32" fill="none" stroke="#49564d"
       stroke-linecap="round" stroke-linejoin="round" stroke-width="1.4" aria-hidden="true">
    <g v-if="kind === 'tee'">
      <path fill="#fff6e2" d="M11 4q5 6 10 0l6 3 3.5 8-5.5 2.5-1-2V28H8V15.5l-1 2L1.5 15 5 7Z"/>
      <path d="M10 5a6.5 6.5 0 0 0 12 0"/>
      <path fill="#d8a356" d="M17 13h5v4l-2.5 1.5L17 17Z"/>
    </g>
    <g v-else-if="kind === 'top'">
      <path fill="#fff8eb" d="M11 4q5 6 10 0l5 3q1.5 1 2 4l3 14-5 1-3-11v13H9V15L6 26l-5-1 3-14q.5-3 2-4Z"/>
      <path stroke="#a35c46" stroke-width="2" d="M10 13h12m-12 4h12m-12 4h12"/>
    </g>
    <g v-else-if="kind === 'sweater'">
      <path fill="#e8b472" d="M11 6h10l6 3q1.5 1 2 4l2 12-6 1-2-10v12H9V16L7 26l-6-1 2-12q.5-3 2-4Z"/>
      <rect x="11" y="3" width="10" height="5" rx="1.5" fill="#f6d39a"/>
      <path d="M9 24h14M2 22l5 1m18 0 5-1"/>
      <path stroke="#fff4d8" stroke-width="2" d="m10 13 3 3 3-3 3 3 3-3"/>
    </g>
    <g v-else-if="kind === 'shirt'">
      <path fill="#f9faf5" d="M11 4h10l6 4 3 17-5 1-2-10v12H9V16L7 26l-5-1L5 8Z"/>
      <path d="M16 9v19m2-14h3v3h-3" stroke="#7d9b9d"/>
      <path fill="#cee3e0" d="m11 3 5 6-5 3-1-7Zm10 0-5 6 5 3 1-7Z"/>
    </g>
    <g v-else-if="kind === 'coat'">
      <path fill="#d59b77" d="M11 4h10l6 4 4 16-6 1-2-10 1 14H8l1-14-2 10-6-1L5 8Z"/>
      <path fill="#f7e5c9" d="m11 4 5 12 5-12Z"/>
      <path fill="#e7b694" d="m11 3 5 13-7-6 2-2-3-1Zm10 0-5 13 7-6-2-2 3-1Z"/>
      <path d="M16 16v13m-5-7 2-2m8 2-2-2"/>
    </g>
    <g v-else-if="kind === 'puffer'">
      <path fill="#93b4a2" d="M10 7h12q5 0 6 4l3 14-6 1-2-10 1 11q-8 3-16 0l1-11-2 10-6-1 3-14q1-4 6-4Z"/>
      <path d="M9 14q7 2 14 0M9 19q7 2 14 0M9 24q7 2 14 0M16 9v19M3 16l5 1m16 0 5-1M2 21l5 1m18 0 5-1"/>
      <path fill="#e2eedf" d="M9 7Q9 1 16 2q7-1 7 5-7 8-14 0Z"/>
      <path fill="#58776c" d="M12 7q4-4 8 0l-4 3Z"/>
    </g>
    <g v-else-if="kind === 'pants'">
      <path fill="#95aec1" d="M8 2.5h16l2 26-8 .5-2-16-2 16-8-.5Z"/>
      <path d="M8 6h16M8 11q4-1 4-5m12 5q-4-1-4-5M7 25l7 .5m4 0 7-.5"/>
    </g>
    <g v-else-if="kind === 'shorts'">
      <path fill="#9abcd0" d="M6 6h20l3 19H18l-2-8-2 8H3Z"/>
      <path d="M6 10h20M5 16q5-1 6-6m16 6q-5-1-6-6M4 22h10m4 0h10"/>
    </g>
    <g v-else-if="kind === 'skirt'">
      <path fill="#edb6a7" d="M9 4h14v4l6 18q-13 4-26 0L9 8Z"/>
      <path d="M9 8h14m-10 0-3 19M19 8l3 19"/>
    </g>
    <g v-else-if="kind === 'shoe'">
      <path fill="#fffaee" d="M2 13q0-3 3-2 4 3 7-1l2-2 8 7 6 2q3 1 2 7H2Z"/>
      <path fill="#b3cabb" d="M2 16q6 0 8 5H2Zm0 5h28v4H2Z"/>
      <path d="m16 10-3 3m6 0-3 3"/>
    </g>
    <g v-else-if="kind === 'boot'">
      <path fill="#e7bc6d" d="M5 4h14v12l6 2q4 1 4 8H4Z"/>
      <path fill="#748e80" d="M4 3h16v5H4Zm0 21h25v4H13l-1-2-1 2H4Z"/>
      <path stroke="#fff8dd" stroke-width="2" d="M9 12v6"/>
    </g>
    <g v-else-if="kind === 'sandal'">
      <path fill="#f3dabb" d="M2 19h28q1 5-4 5H5q-4 0-3-5Z"/>
      <path fill="#d18c6c" d="M3 19V9h4v5l5-5 4 3-5 7Zm14 0 4-7 4 2-2 5Z"/>
    </g>
    <g v-else-if="kind === 'scarf'">
      <path fill="#dc876d" d="m10 12 8 2-4 13-8-2Zm9 0 6 1 1 12-7 1Z"/>
      <rect x="3" y="4" width="26" height="11" rx="5" fill="#e99a7e"/>
      <path stroke="#fff1d6" stroke-width="2" d="M10 6v7m5-7v7m5-7v7M9 21l5 1m6-1h4"/>
      <path d="m7 26-1 2m5-1-1 2m4-2-1 2m7-3v2m5-2v2"/>
    </g>
    <g v-else-if="kind === 'beanie'">
      <circle cx="16" cy="6" r="4" fill="#f7d998"/>
      <path fill="#a6bfaf" d="M4 22Q4 9 16 9t12 13Z"/>
      <path d="M10 21q0-7 4-11m8 11q0-7-4-11"/>
      <rect x="3" y="21" width="26" height="7" rx="2" fill="#d3e2d4"/>
      <path fill="#dfad71" d="M19 21h5v4h-5Z"/>
    </g>
    <g v-else fill="#d9856b">
      <path d="M4 23Q1 17 1 11q0-6 5-6t5 9q3-4 4 0t-3 9ZM28 23q3-6 3-12 0-6-5-6t-5 9q-3-4-4 0t3 9Z"/>
      <path fill="#ffeac8" d="M3 23h10v5H3Zm16 0h10v5H19Z"/>
      <path stroke="#fff1d9" d="M4 13h4m-2-2v4m18-2h4m-2-2v4"/>
    </g>
  </svg>
</template>

<script lang="ts">
export type OutfitIconKind =
  | 'tee' | 'top' | 'sweater' | 'shirt' | 'coat' | 'puffer'
  | 'pants' | 'shorts' | 'skirt' | 'shoe' | 'boot' | 'sandal'
  | 'scarf' | 'beanie' | 'gloves'
</script>

<script setup lang="ts">
defineProps<{ kind: OutfitIconKind }>()
</script>

<style scoped>
.outfit-icon { display: block; width: 32px; height: 32px; }
</style>
