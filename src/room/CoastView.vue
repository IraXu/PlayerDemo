<template>
  <svg class="coast" :data-period="period" viewBox="0 0 1600 380" preserveAspectRatio="xMidYMid slice" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id="sea-sky" x2="0" y2="1">
        <stop :stop-color="colors.sky"/><stop offset="1" :stop-color="colors.horizon"/>
      </linearGradient>
      <linearGradient id="sea-water" x2=".2" y2="1">
        <stop :stop-color="colors.sea"/><stop offset=".65" :stop-color="colors.surf"/><stop offset="1" :stop-color="colors.shore"/>
      </linearGradient>
      <radialGradient id="coast-glow">
        <stop :stop-color="colors.light" stop-opacity=".52"/>
        <stop offset="1" :stop-color="colors.light" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="coast-beam" x2="1" y2="0">
        <stop stop-color="#fff1a1" stop-opacity=".62"/>
        <stop offset="1" stop-color="#fff1a1" stop-opacity="0"/>
      </linearGradient>
      <filter id="coast-grain">
        <feTurbulence type="fractalNoise" baseFrequency=".36" numOctaves="3" stitchTiles="stitch"/>
        <feColorMatrix type="saturate" values="0"/>
      </filter>
      <g id="coast-pine">
        <path d="M-5 0Q-9-61-2-93C2-108 9-43 5 1Z" fill="#235e60"/>
      </g>
      <g id="coast-house">
        <path d="M1-1v-19l10-10 11 10v19Z" fill="#fff6d8"/>
        <path d="M22-1v-19h30V0Z" fill="#ebdcaf"/>
        <path d="m9-32 31 1 15 12H22L11-29 0-18l-2-2Z" fill="#d87d50"/>
        <path d="M8-1v-11h6v11m18-8v-5h4v5m5 0v-5h4v5" :fill="night ? '#ffde84' : '#366378'"/>
      </g>
    </defs>
    <path fill="url(#sea-sky)" d="M0 0h1600v245H0Z"/>
    <g v-if="night" fill="#fff6cb">
      <circle v-for="i in 64" :key="i" :cx="(i*283)%1600" :cy="(i*i*17)%141 + 12" :r="i%3 === 0 ? 2 : 1.2"/>
      <path v-for="x in [172, 343, 632, 754, 980, 1138, 1355]" :key="x"
        :transform="`translate(${x} ${24 + (x*7)%97})`" d="M0-9Q1-1 7 0 1 1 0 9-1 1-7 0-1-1 0-9Z"/>
    </g>
    <circle v-if="period !== 'day'" cx="530" :cy="colors.y" r="152" fill="url(#coast-glow)"/>
    <g v-if="night" transform="translate(530 102)">
      <circle r="51" fill="#fff4c4"/>
      <g fill="#ecdca5" opacity=".7">
        <circle cx="-22" cy="15" r="10"/><circle cx="-15" cy="-16" r="5"/><circle cx="2" cy="30" r="6"/>
      </g>
    </g>
    <circle v-else cx="530" :cy="colors.y" r="62" :fill="colors.light"/>
    <g :fill="colors.cloud" class="clouds" :opacity="night ? .36 : 1">
      <path d="M-40 65Q42 51 123 60l87 4 51 11L-40 76m242 12 151-17 44 4 23 7 57 7-170 4Z"/>
      <path d="M638 54q56-13 123-14l71-12 81 12h72l89 15-266-3Zm735 81 119-27 61 4 69 10v17Z"/>
      <path d="m447 139 47-6 88 2 55 10-128-1Z" opacity=".86"/>
    </g>
    <g v-if="!night" stroke="#254660" stroke-width="3" stroke-linecap="round">
      <path d="M646 102q13-4 24 6 4-11 19-14m21-24q8-1 15 5 4-7 13-9m214 53q16-7 36 6 5-11 21-17"/>
    </g>
    <path d="m0 175 120-29 81 12 47-6 117 32 81-11 80 18 68-4 86 16 102-19 40 3 107-24 82 14 86-31 121-14 151 12 110-22 121 8v130H0Z" :fill="colors.hill"/>
    <path d="m0 170 135 18 214 13 65 14 263-2 151-8 166-25 85 11 126-22 97 3 102-18 196 4v94H0Z" :fill="colors.ridge"/>
    <path fill="url(#sea-water)" d="M0 207h1600v173H0Z"/>
    <path d="m0 211 355-3 484 2 367-2 394 6-833 3Z" :fill="colors.light" opacity=".68"/>
    <path :fill="colors.ridge" opacity=".66" d="m670 245 367-8 286-13 100-7 177 13v65l-149-22-251-10-218-14Z"/>
    <g :fill="colors.glint" opacity=".88">
      <path d="m523 211 64 2-125 3Zm-39 13 143-4-96 7Zm12 15 135-5-68 8Zm-4 19 129-7-69 8Zm-11 29 178-8-60 7Zm54 10 54-3-35 7Z"/>
      <path v-for="i in 34" :key="i" :transform="'translate('+ ((i*293)%1500) +' '+(221+(i*23)%120)+')'" :d="'m0 0 '+(10+i%7*10)+' -2 -12 3Z'"/>
    </g>
    <g fill="#fffef2">
      <path d="M1024 260V191l-33 69Zm5-50 19 50h-19Z"/>
      <path d="M988 264h64l-7 6-48-1Z" fill="#30556b"/>
      <path d="M681 236v-33l-17 33Zm3-24 9 24h-9ZM662 239h33l-5 3h-24Z"/>
    </g>
    <g :opacity="night ? .82 : 1">
      <path d="m0 186 125 25 145 9 81 4 114 37 23 12 81 18-175 2L0 310Z" fill="#356a69"/>
      <path d="m0 165 98 46 52 3 61-5 188 33 83 31-140-6L0 286Z" fill="#7eaa69"/>
      <g transform="translate(406 253) rotate(1)" fill="#fffbed">
        <path d="m-16 0 6-89h21l7 89Z"/>
        <path d="m1-89 10 2 7 87H4Z" fill="#cad9cb"/>
        <path d="M-12-65h25l1 17h-27Z" fill="#e66e4b"/>
        <path d="M-16-86v-5h31v5Zm6-5v-16h20v16Z" fill="#214662"/>
        <path d="M-14-107 0-119l14 12Z" fill="#d55634"/>
        <path d="M-6-103H6v9H-6Z" fill="#ffe084"/>
        <path d="M-3 0v-18h7V0Zm1-34v-7h4v7Z" fill="#16475b"/>
      </g>
      <use href="#coast-house" transform="translate(329 250) scale(.98)"/>
      <use href="#coast-house" transform="translate(300 253) scale(.72)"/>
      <use href="#coast-house" transform="translate(417 262) scale(.76)"/>
      <path fill="#e4bc68" d="M0 226q245-21 413 29l63 24-223-14L0 308Z"/>
      <path fill="#73a461" d="M0 271q255-59 497 36l170 32 104 41H0Z"/>
      <path d="m0 298 119-37 85-9 131 7 186 62-162-14-167-2Z" fill="#a7be65"/>
      <path d="m0 249 187 35 125 26 216 20 178 50H0Z" fill="#3c896f"/>
      <path d="M0 331q221-34 345-7l265 56H0Z" fill="#e4b960"/>
      <path d="m882 380 141-39 120-23 89-28 87-12 136-60 145-30v192Z" fill="#7faf6d"/>
      <path d="m1040 379 199-60 139-13 138-50 84-5v129Z" fill="#adc46f"/>
      <path d="m1221 380 138-46 85-2 156-32v80Z" fill="#33776d"/>
      <g>
        <use v-for="([x,y,s],i) of trees" :key="i" href="#coast-pine" :transform="'translate('+x+' '+y+') scale('+s+')'"/>
      </g>
      <path d="m0 334 172-16 101 22 87 2 201 38H0Zm1077 46 131-40 94-3 63 16 151-1 84-15v43Z" fill="#245d64"/>
    </g>
    <g v-if="period !== 'day'" pointer-events="none">
      <path d="M0 165 98 211 150 214 211 209 303 226 361 229 390 243 421 250 465 261 488 273 569 291 500 294 667 339 771 380H0Z"
        :fill="colors.tint" :opacity="night ? .68 : .22"/>
      <path d="m882 380 141-39 120-23 89-28 87-12 136-60 145-30v192Z"
        :fill="colors.tint" :opacity="night ? .68 : .22"/>
      <g v-if="night || period === 'dusk'">
        <path d="M408 151 809 86V190L408 160Z" fill="url(#coast-beam)"/>
        <circle cx="408" cy="155" r="39" fill="url(#coast-glow)"/>
        <rect x="402" y="150" width="12" height="10" rx="2" fill="#fff7ad"/>
        <path d="M326 244h5m9-2h5m-38 6h4m10-2h3m101 9h5m10 0h4" stroke="#ffdc80" stroke-width="4"/>
      </g>
    </g>
    <path fill="#fefbf3" filter="url(#coast-grain)" opacity=".23" style="mix-blend-mode:soft-light" d="M0 0h1600v380H0Z"/>
  </svg>
</template>
<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{ hour: number }>()
const period = computed(() => {
  if (props.hour < 5 || props.hour >= 19) return 'night'
  if (props.hour < 8) return 'dawn'
  if (props.hour < 17) return 'day'
  return 'dusk'
})
const night = computed(() => period.value === 'night')
const palettes = {
  dawn: {
    sky: '#94bce0', horizon: '#ffe3b8', sea: '#629cb9', surf: '#89c6ce', shore: '#80c6c1',
    hill: '#91a8b5', ridge: '#638eaa', light: '#fff0bc', glint: '#ffefcf', cloud: '#fff4e6', tint: '#e89371', y: 151,
  },
  day: {
    sky: '#65c4e4', horizon: '#abe0d9', sea: '#459fb9', surf: '#65c6cc', shore: '#6dc7be',
    hill: '#619ea7', ridge: '#45839b', light: '#fff1af', glint: '#ebf8de', cloud: '#f8f6e7', tint: 'transparent', y: 114,
  },
  dusk: {
    sky: '#ad8ec9', horizon: '#ffb77f', sea: '#836e9b', surf: '#a683a2', shore: '#526e99',
    hill: '#a97991', ridge: '#685e89', light: '#ffda86', glint: '#ffe2a6', cloud: '#ffd2b0', tint: '#983f65', y: 164,
  },
  night: {
    sky: '#12254f', horizon: '#43699d', sea: '#234572', surf: '#376498', shore: '#1e4569',
    hill: '#334978', ridge: '#1c365c', light: '#fff4c4', glint: '#b3dcf3', cloud: '#7797c8', tint: '#0f2451', y: 102,
  },
}
const colors = computed(() => palettes[period.value])
const trees = [[63,287,1.7],[96,293,1.2],[268,248,.62],[284,250,.88],[311,254,.42],[350,336,1.07],[368,336,.89],[382,345,.7],[1188,346,1.3],[1210,349,1],[1243,350,.86],[1460,339,1.5],[1481,334,1.7]]
</script>
<style scoped>
.coast { width:100%; height:100%; display:block }
@media(prefers-reduced-motion:no-preference) {
  .clouds { animation:clouds 30s ease-in-out infinite alternate }
  @keyframes clouds { to { transform:translateX(45px) } }
}
</style>
