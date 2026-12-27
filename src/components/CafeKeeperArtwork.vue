<template>
  <!-- 门口和互动猫咪的首帧共用同一只矢量猫，坐姿底边在 y=130。 -->
  <g>
    <defs>
      <radialGradient :id="face" cy=".47" r=".51">
        <stop offset=".3" stop-color="#332620"/>
        <stop offset=".62" stop-color="#523c31"/>
        <stop offset=".82" stop-color="#8f7864" stop-opacity=".58"/>
        <stop offset="1" stop-color="#b39a80" stop-opacity="0"/>
      </radialGradient>
      <linearGradient :id="paws" x2="0" y2="1">
        <stop stop-color="#f2e7d6"/>
        <stop offset=".8" stop-color="#47352c"/>
        <stop offset="1" stop-color="#32241e"/>
      </linearGradient>
    </defs>
    <path d="M56 115c26 12 35-13 51-12" fill="none" stroke="#38271f" stroke-width="8" stroke-linecap="round"/>
    <path fill="#f3e8d8" stroke="#b09b8255" d="M3 42C3 9 65 6 65 42c-4 33 11 67 0 81-6 10-53 10-61 0-10-12 3-55-1-81Z"/>
    <path :fill="`url(#${paws})`" d="m13 84 2 44 14 2-3-46Zm29 0-3 46 14-2 2-44Z"/>
    <g fill="#382922">
      <path d="M7 25Q6-19 24 16Zm54 0Q62-19 44 16Z"/>
      <path fill="#89675a" d="m11 18 1-9 5 7Zm46 0-1-9-5 7Z"/>
    </g>
    <ellipse cx="34" cy="40" rx="33" ry="26" fill="#f8efdf"/>
    <ellipse cx="34" cy="43" rx="33" ry="24" :fill="`url(#${face})`"/>
    <g class="eyes">
      <g v-for="x in [21, 47]" :key="x">
        <circle :cx="x" cy="38" r="9.5" fill="#1e1b1b" stroke="#badef0" stroke-width="2.7"/>
        <circle :cx="x - 3" cy="35" r="2.25" fill="white"/>
      </g>
    </g>
    <path fill="#241714" d="M31 45h6l-3 3Z"/>
    <path d="M31 49q2 2 3-1 1 3 3 1" stroke="#f0ceb1" fill="none" stroke-linecap="round"/>
    <path d="M12 47 0 46m12 4L1 52m55-5 12-1m-12 4 11 2" stroke="#7a635387"/>
  </g>
</template>

<script setup lang="ts">
import { useId } from 'vue'

const face = useId()
const paws = useId()
</script>

<style scoped>
@media (prefers-reduced-motion: no-preference) {
  .eyes { transform-origin: 34px 38px; animation: blink 5.6s ease infinite; }
}
@keyframes blink {
  0%, 90%, 96%, 100% { transform: scaleY(1); }
  93% { transform: scaleY(.06); }
}
</style>
