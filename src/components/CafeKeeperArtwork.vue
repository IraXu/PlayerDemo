<template>
  <g class="cafe-keeper">
    <defs>
      <radialGradient :id="maskId" cx="50" cy="33" r="23" gradientUnits="userSpaceOnUse">
        <stop offset="40%" stop-color="#6B5A52"/>
        <stop offset="70%" stop-color="#6B5A52" stop-opacity=".6"/>
        <stop offset="100%" stop-color="#6B5A52" stop-opacity="0"/>
      </radialGradient>
      <radialGradient :id="muzzleId" cx="50" cy="45.4" r="14.6" gradientUnits="userSpaceOnUse">
        <stop offset="52%" stop-color="#FDF8ED"/>
        <stop offset="100%" stop-color="#FDF8ED" stop-opacity="0"/>
      </radialGradient>
      <linearGradient :id="eyeId" x1="50" y1="28.6" x2="50" y2="42.8" gradientUnits="userSpaceOnUse">
        <stop stop-color="#D9F2FB"/><stop offset="1" stop-color="#84C6E4"/>
      </linearGradient>
      <radialGradient :id="bodyShadeId" cx="50" cy="62" r="25" gradientUnits="userSpaceOnUse">
        <stop offset="52%" stop-color="#E7D8BE" stop-opacity="0"/>
        <stop offset="100%" stop-color="#D8C4A2" stop-opacity=".5"/>
      </radialGradient>
      <clipPath :id="headClipId"><ellipse cx="50" cy="33" rx="22.5" ry="20"/></clipPath>
    </defs>
    <!-- 挖煤暹罗店长：软边渐变、无描边，大圆蓝眼，坐在窗台上。 -->
    <g class="keeper-tail">
      <path d="M66.6 87c10 2.8 16-3.6 15-11" fill="none" stroke="#6B5A52" stroke-width="5" stroke-linecap="round"/>
    </g>
    <path d="M50 48c-11 0-18.6 8.6-19 20-.4 10 1 18.4 4 21.4 3 3 24 3 27 0 3-3 4.4-11.4 4-21.4C65.6 56.6 61 48 50 48Z" fill="#F7EFDF"/>
    <path d="M50 48c-11 0-18.6 8.6-19 20-.4 10 1 18.4 4 21.4 3 3 24 3 27 0 3-3 4.4-11.4 4-21.4C65.6 56.6 61 48 50 48Z" :fill="`url(#${bodyShadeId})`"/>
    <path d="M44.6 88c0-4.6-.8-8.6-.8-11.4M55.4 88c0-4.6.8-8.6.8-11.4" stroke="#E4D6BE" stroke-width="1.1" fill="none" opacity=".75"/>
    <ellipse cx="43.4" cy="89.6" rx="5.6" ry="3.6" fill="#6B5A52"/>
    <ellipse cx="56.6" cy="89.6" rx="5.6" ry="3.6" fill="#6B5A52"/>
    <g class="keeper-ears">
      <path d="M30 24.4C28.4 17.6 27.4 9.2 27.6 6.4 27.8 4 30 3.6 31.8 5.4 35 8.6 39.4 13.2 41.8 16.4Z" fill="#6B5A52"/>
      <path d="M30 24.4C28.4 17.6 27.4 9.2 27.6 6.4 27.8 4 30 3.6 31.8 5.4 35 8.6 39.4 13.2 41.8 16.4Z" fill="#C9A9A6" transform="translate(16.5 7) scale(.5)"/>
      <g transform="translate(100 0) scale(-1 1)">
        <path d="M30 24.4C28.4 17.6 27.4 9.2 27.6 6.4 27.8 4 30 3.6 31.8 5.4 35 8.6 39.4 13.2 41.8 16.4Z" fill="#6B5A52"/>
        <path d="M30 24.4C28.4 17.6 27.4 9.2 27.6 6.4 27.8 4 30 3.6 31.8 5.4 35 8.6 39.4 13.2 41.8 16.4Z" fill="#C9A9A6" transform="translate(16.5 7) scale(.5)"/>
      </g>
    </g>
    <ellipse cx="50" cy="33" rx="22.5" ry="20" fill="#F7EFDF"/>
    <g :clip-path="`url(#${headClipId})`">
      <rect x="20" y="8" width="60" height="42" :fill="`url(#${maskId})`"/>
      <ellipse cx="50" cy="45.4" rx="11.6" ry="7.2" :fill="`url(#${muzzleId})`"/>
    </g>
    <g class="keeper-eyes">
      <ellipse cx="39.6" cy="35.6" rx="6.6" ry="6.9" :fill="`url(#${eyeId})`"/>
      <ellipse cx="60.4" cy="35.6" rx="6.6" ry="6.9" :fill="`url(#${eyeId})`"/>
      <ellipse cx="39.6" cy="36.2" rx="3.4" ry="4.2" fill="#262B36"/>
      <ellipse cx="60.4" cy="36.2" rx="3.4" ry="4.2" fill="#262B36"/>
      <circle cx="37.3" cy="32.6" r="2.1" fill="#FFFFFF"/>
      <circle cx="58.1" cy="32.6" r="2.1" fill="#FFFFFF"/>
      <circle cx="41.6" cy="38.8" r=".95" fill="#FFFFFF" opacity=".85"/>
      <circle cx="62.4" cy="38.8" r=".95" fill="#FFFFFF" opacity=".85"/>
    </g>
    <path d="M47.6 44.6q2.4-1.5 4.8 0 .6.6 0 1.1L50 47.6l-2.4-1.9q-.6-.5 0-1.1Z" fill="#D79FA3"/>
    <path d="M50 47.8v1.2M50 49q-2.1 1.6-3.3.2M50 49q2.1 1.6 3.3.2" stroke="#6B5A52" stroke-width="1" fill="none" opacity=".75"/>
    <g stroke="#CBB8A4" stroke-width=".85" opacity=".85">
      <path d="M43.4 47.4 31 45.8M43.8 50.2 31.4 51.2"/>
      <path d="M56.6 47.4 69 45.8M56.2 50.2 68.6 51.2"/>
    </g>
    <ellipse cx="50" cy="93" rx="23" ry="2.6" fill="#A58B71" opacity=".14"/>
  </g>
</template>
<script setup lang="ts">
import { useId } from 'vue'
const uid = useId()
const maskId = `keeper-mask-${uid}`
const muzzleId = `keeper-muzzle-${uid}`
const eyeId = `keeper-eye-${uid}`
const bodyShadeId = `keeper-body-${uid}`
const headClipId = `keeper-head-${uid}`
</script>
<style scoped>
.cafe-keeper{overflow:visible}
.keeper-eyes{transform-box:fill-box;transform-origin:center;animation:keeperBlink 6.5s infinite}
.keeper-tail{transform-box:fill-box;transform-origin:0% 100%;animation:keeperTail 4.6s ease-in-out infinite}
.keeper-ears{transform-box:fill-box;transform-origin:50% 100%;animation:keeperEar 9s ease-in-out infinite}
@keyframes keeperBlink{0%,90%,100%{transform:scaleY(1)}94%,96%{transform:scaleY(.08)}}
@keyframes keeperTail{0%,100%{rotate:-2deg}50%{rotate:3.5deg}}
@keyframes keeperEar{0%,86%,100%{rotate:0deg}90%{rotate:5deg}95%{rotate:-1.5deg}}
@media(prefers-reduced-motion:reduce){.keeper-eyes,.keeper-tail,.keeper-ears{animation:none}}
</style>
