<template>
  <svg viewBox="0 0 320 120" fill="none" aria-hidden="true" class="cafe-counter">
    <defs>
      <clipPath :id="windowId"><path d="M190 46a41 41 0 0 1 82 0v61h-82Z"/></clipPath>
      <linearGradient :id="nightId" x1="230" y1="8" x2="230" y2="108" gradientUnits="userSpaceOnUse"><stop stop-color="#486365"/><stop offset="1" stop-color="#8FA79A"/></linearGradient>
    </defs>
    <path d="M0 0h320v120H0Z" fill="#EDE5D1"/>
    <path d="M15 0v117M301 0v117" stroke="#D9CEB5" stroke-width=".8"/>
    <path d="M186 46a45 45 0 0 1 90 0v63h-90Z" fill="#B8AA8B"/>
    <g :clip-path="`url(#${windowId})`">
      <path d="M190 0h82v109h-82Z" :fill="`url(#${nightId})`"/>
      <circle cx="254" cy="28" r="9" fill="#F9E7B0"/>
      <path d="M186 92q27-15 53-3t39-1v22h-92Z" fill="#D9E3D5"/>
      <g fill="#FFFCED" class="counter-snow"><circle cx="206" cy="35" r="1.3"/><circle cx="245" cy="57" r="1.5"/><circle cx="218" cy="72" r="1.1"/><circle cx="266" cy="77" r="1.2"/></g>
      <path d="M231 5v100M189 62h85" stroke="#C3B494" stroke-width="2.5"/>
    </g>
    <path d="M150 0v13" stroke="#9A8E72"/>
    <path d="m141 14-7 11h32l-7-11Z" fill="#788870" stroke="#66785F"/>
    <ellipse cx="150" cy="26" rx="8" ry="2" fill="#FAE0A0"/>
    <path d="m141 29-12 49h42l-12-49" fill="#FAE3AA" opacity=".17"/>
    <ellipse cx="238" cy="110" rx="45" ry="5" fill="#B99D83"/>
    <CafeKeeperArtwork transform="translate(187 30.4) scale(.8)"/>
    <g stroke="#B19777" stroke-linejoin="round">
      <ellipse cx="171" cy="110" rx="17" ry="2.7" fill="#D5C0A0" stroke="none"/>
      <path d="M161 95h18v10q-9 10-18 0Z" fill="#FFFAE8"/><path d="M179 97q10-1 6 6h-6" stroke-width="1.7"/>
      <path class="counter-steam" d="M167 88q-4-5 0-10m7 10q-4-5 0-9" stroke="#A8A78C" stroke-width="1.1" stroke-linecap="round"/>
    </g>
    <path d="M0 114h320v6H0Z" fill="#B89D78"/><path d="M0 114h320" stroke="#FAF0D6" stroke-width="2"/>
    <path d="M0 0h320v4H0Z" fill="#8C9A7C"/>
  </svg>
</template>
<script setup lang="ts">
import { useId } from 'vue'
import CafeKeeperArtwork from './CafeKeeperArtwork.vue'
const windowId = `counter-window-${useId()}`
const nightId = `counter-night-${useId()}`
</script>
<style scoped>
.cafe-counter{display:block;width:100%;height:100%}.counter-steam{animation:counterSteam 4s ease-in-out infinite}.counter-snow{animation:counterSnow 6s ease-in-out infinite}@keyframes counterSteam{50%{translate:0 -2px;opacity:.4}}@keyframes counterSnow{50%{translate:0 3px;opacity:.6}}@media(prefers-reduced-motion:reduce){*{animation:none!important}}
</style>
