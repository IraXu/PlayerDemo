<template>
  <svg :viewBox="compact ? '57 8 213 167' : '0 0 340 178'" fill="none" aria-hidden="true" class="winter-cafe-art" :class="{ compact }">
    <defs>
      <linearGradient :id="lightId" x1="103" y1="64" x2="191" y2="143" gradientUnits="userSpaceOnUse"><stop stop-color="#F8DE9E"/><stop offset="1" stop-color="#F4C77B"/></linearGradient>
      <clipPath :id="windowId"><path d="M101 103a43 43 0 0 1 86 0v43h-86Z"/></clipPath>
    </defs>
    <g v-if="!compact" class="cafe-outdoors">
      <path fill="#E4ECE8" d="M0 0h340v178H0z"/>
      <circle cx="285" cy="32" r="17" fill="#F7F6E6"/>
      <path d="M0 150Q60 129 121 151T244 148 340 145V178H0Z" fill="#F6F8F1"/>
      <g stroke="#98AEA3" stroke-width="1.3" stroke-linecap="round"><path d="M38 151V77M20 105l18-28 18 28M17 124l21-31 22 31M13 144l25-34 27 34"/><path d="M295 153V99M282 122l13-23 14 23M276 143l19-33 21 33"/></g>
      <g fill="#FFF" class="cafe-snow"><circle cx="23" cy="36" r="2"/><circle cx="70" cy="66" r="1.6"/><circle cx="315" cy="67" r="2.2"/><circle cx="254" cy="23" r="1.6"/><circle cx="13" cy="118" r="1.5"/><circle cx="275" cy="111" r="1.6"/></g>
    </g>
    <ellipse cx="168" cy="163" rx="104" ry="6" fill="#536F6019"/>
    <g stroke-linejoin="round" stroke-linecap="round">
      <path d="M78 53h180v104H78Z" fill="#F4EBDD" stroke="#BDB6A3" stroke-width="1.5"/>
      <path d="M74 45 99 19h137l27 26v13H74Z" fill="#4D6B5B" stroke="#405B4C" stroke-width="1.5"/>
      <path d="M71 43 96 16Q98 14 103 14h131q4 0 6 3l26 26q3 7-4 9c-8 2-9-5-17-3s-10 5-18 2-11-3-19 0-10 2-18 0-11-2-19 0-11 2-19 0-10-2-18 0-11 2-19 0-9-3-17 0-12 3-16-1q-5-2-1-7Z" fill="#FFFEF7" stroke="#B8C7BA" stroke-width="1.4"/>
      <path d="M88 58h160" stroke="#C6BAA2"/>
      <path d="M101 103a43 43 0 0 1 86 0v43h-86Z" :fill="`url(#${lightId})`" stroke="#486653" stroke-width="4"/>
      <g :clip-path="`url(#${windowId})`">
        <path d="M103 70q13 16 12 46l-14 7ZM186 70q-13 16-12 46l14 7Z" fill="#E3B271" opacity=".6"/>
        <path d="M103 111h83" stroke="#EAC27E"/>
        <ellipse cx="144" cy="145" rx="31" ry="7" fill="#C6A28A"/>
        <CafeKeeperArtwork transform="translate(107 64.6) scale(.256)" />
      </g>
      <path d="M97 146h94v6H97Z" fill="#8EAC91" stroke="#58735D"/>
      <path d="M204 77q0-4 4-4h32q4 0 4 4v80h-40Z" fill="#4C6956" stroke="#405B4C" stroke-width="1.5"/>
      <path d="M210 82h28v40h-28Z" fill="#EDCF92" stroke="#80927A"/>
      <path d="M224 82v40M210 102h28" stroke="#6C8065" stroke-width="2"/>
      <circle cx="236" cy="133" r="2" fill="#D7B578"/>
      <path d="M215 108h18v9h-18Z" fill="#FFFAEA"/>
      <text x="224" y="114.6" text-anchor="middle" font-size="5" fill="#5B725D" font-family="system-ui,sans-serif">OPEN</text>
      <path d="M199 157h50v5h-50" fill="#B9C6B4" stroke="#8EAA94"/>
      <path d="M201 155q3-3 7-1t9 0 10 0 11 0 10 0" stroke="#FFFEF7" stroke-width="3"/>
      <g fill="#FFFCED" stroke="#A09D81" stroke-width="1"><path d="M127 35h34v18h-34z"/></g>
      <text x="144" y="47.5" text-anchor="middle" font-size="8" letter-spacing="1" fill="#526F58" font-family="'PingFang SC',system-ui,sans-serif">CAFE</text>
      <path d="M91 62v12m-4 0h8v10h-8Z" stroke="#6B7C64" fill="#FFE3A2"/>
      <g class="cafe-steam" stroke="#FCF6DF" stroke-width="1.6" fill="none"><path d="M176 132q-3-4 0-7t0-6"/></g>
      <path d="M171 134h10v7q-5 5-10 0Z" fill="#FFFCF0" stroke="#A99D7F"/><path d="M181 135q7 0 3 5h-3" stroke="#A99D7F"/>
      <path d="M72 162h121" stroke="#D1DBCE" stroke-width="2"/>
    </g>
  </svg>
</template>
<script setup lang="ts">
import { useId } from 'vue'
import CafeKeeperArtwork from './CafeKeeperArtwork.vue'
defineProps<{ compact?: boolean }>()
const lightId = `cafe-light-${useId()}`
const windowId = `cafe-window-${useId()}`
</script>
<style scoped>
.winter-cafe-art{display:block;width:100%;height:auto;overflow:visible}.cafe-steam{animation:cafeWarmth 4s ease-in-out infinite;transform-box:fill-box;transform-origin:center}.cafe-snow{animation:snowDrift 7s ease-in-out infinite}@keyframes cafeWarmth{0%,100%{opacity:.3;translate:0 1px}50%{opacity:1;translate:0 -2px}}@keyframes snowDrift{50%{translate:1px 3px;opacity:.6}}@media(prefers-reduced-motion:reduce){*{animation:none!important}}
</style>
