<template>
  <svg class="cafe-room" viewBox="0 0 432 286" fill="none" aria-label="猫咖饮单" role="group">
    <image :href="courtyard" x="142" y="30" width="254" height="162" aria-hidden="true" />
    <image :href="room" width="432" height="286" aria-hidden="true" />

    <g fill="#2f4238">
      <text id="break-title" x="22" y="58" font-size="24" font-weight="600" letter-spacing="5">猫咖</text>
      <image :href="seal" x="80" y="44" width="13" height="13" aria-hidden="true" />
      <path d="M22 71h91" stroke="#94978a" stroke-width=".7"/>
      <g font-size="11.5">
        <text x="22" y="89">小黄油美式<tspan x="113" text-anchor="end">¥9.9</tspan></text>
        <text x="22" y="108">苹果C 美式<tspan x="113" text-anchor="end">¥9.9</tspan></text>
        <text x="22" y="127">香娇拿铁<tspan x="113" text-anchor="end">免费</tspan></text>
        <text x="113" y="142" text-anchor="end" font-size="10" letter-spacing="1" fill="#904833">17 特供</text>
      </g>
    </g>

    <image :href="coffee" y="151" width="432" height="120" aria-hidden="true" />
    <g class="steam" stroke="#fff" stroke-width="1.55" stroke-linecap="round" aria-hidden="true">
      <path d="M345 207c-7-9 7-13 1-21"/>
      <path d="M354 208c-4-6 5-9 2-15"/>
    </g>

    <!-- 下沿固定在台面，上方给抬头和耳朵动作留出空间。 -->
    <foreignObject x="160" y="106" width="144" height="136">
      <KuroCat :paused="!opened" />
    </foreignObject>
  </svg>
</template>

<script setup lang="ts">
import KuroCat from './KuroCat.vue'
import courtyard from '../assets/cafe/courtyard.svg'
import room from '../assets/cafe/room.svg'
import coffee from '../assets/cafe/coffee.svg'
import seal from '../assets/cafe/seal.svg'

defineProps<{ opened: boolean }>()
</script>

<style scoped>
.cafe-room { display: block; width: 100%; background: #f8f7f0; }
.steam { opacity: .44; }
@media (prefers-reduced-motion: no-preference) {
  .steam { animation: rise 4.8s ease-in-out infinite; }
}
@keyframes rise {
  0% { opacity: 0; transform: translateY(5px); }
  50% { opacity: .55; }
  100% { opacity: 0; transform: translate(3px, -9px); }
}
</style>
