<template>
  <g stroke="#758697" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
    <defs>
      <linearGradient :id="capeId" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#D98072" /><stop offset="1" stop-color="#B8584F" />
      </linearGradient>
      <linearGradient :id="hatId" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#DC8778" /><stop offset="1" stop-color="#BD5C53" />
      </linearGradient>
      <linearGradient :id="starId" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#FBE9B0" /><stop offset="1" stop-color="#DCB55B" />
      </linearGradient>
      <radialGradient :id="glowId" cx=".5" cy=".5" r=".5">
        <stop offset="0" stop-color="#F8E2A4" stop-opacity=".85" />
        <stop offset=".5" stop-color="#F8E2A4" stop-opacity=".3" />
        <stop offset="1" stop-color="#F8E2A4" stop-opacity="0" />
      </radialGradient>
    </defs>

    <ellipse cx="50" cy="93.5" rx="28" ry="3" fill="#A58B71" opacity=".12" stroke="none" />

    <!-- 尾巴缠一圈松绿缎带 -->
    <g class="companion-tail">
      <path d="M70 83C91 87 94 65 84 65" fill="none" stroke="#758697" stroke-width="9" />
      <path d="M70 83C91 87 94 65 84 65" fill="none" stroke="#F6EFE2" stroke-width="5.5" />
      <path d="M70 83C91 87 94 65 84 65" pathLength="100" fill="none" stroke="#7BA088" stroke-width="9" stroke-dasharray="6.5 93.5" stroke-dashoffset="-43.5" />
      <path d="M70 83C91 87 94 65 84 65" pathLength="100" fill="none" stroke="#A9C7B3" stroke-width="1.6" stroke-dasharray="6.5 93.5" stroke-dashoffset="-43.5" opacity=".9" />
    </g>

    <!-- 圣诞斗篷：奶白门襟、绒毛下摆与围领 -->
    <path d="M34 60C23 64 18 75 19 83 20 87.5 32 90.5 50 90.5S80 87.5 81 83C82 75 77 64 66 60Z" :fill="`url(#${capeId})`" stroke="#A9504A" stroke-width="1.6" />
    <path d="M45 65C42 73 39 82 38 90.2 42 90.7 58 90.7 62 90.2 61 82 58 73 55 65Z" fill="#FFF9EC" stroke="#E2D5BE" stroke-width="1.1" />
    <path d="M43.5 72C42 79 41 85 40.6 89.6M56.5 72C58 79 59 85 59.4 89.6" fill="none" stroke="#E7DCC7" stroke-width=".9" />
    <path d="M33 68C29 74 26.5 80 26 86M67 68C71 74 73.5 80 74 86" fill="none" stroke="#A9504A" stroke-width="1.1" opacity=".4" />
    <path d="M18.8 83.2C20.5 88.2 33 91.3 50 91.3S79.5 88.2 81.2 83.2L81.4 86.6C79.5 90.8 66 93 50 93S20.5 90.8 18.6 86.6Z" fill="#FFF9EC" stroke="#DCCFB8" stroke-width="1.2" />
    <path d="M32 61Q41 56.5 50 60.2 59 56.5 68 61L70 67Q64 72 57 70.4 54 74.6 50 73.8 46 74.6 43 70.4 36 72 30 67Z" fill="#FFF9EC" stroke="#DCCFB8" stroke-width="1.2" />

    <g class="animal-head">
      <g transform="rotate(-4 50 64)">
        <path d="M21 39 23 16Q24 12 28 15L42 25Q50 23 58 25L72 15Q76 12 77 16L79 39C88 58 75 70 50 70S12 58 21 39Z" fill="#F6EFE2" />
        <path d="M27 33 28 21 37 28" fill="#E7B5AE" stroke="none" />
        <g fill="#CEC2AE" stroke="none"><path d="M20 43 29 46 20 49ZM21 52 29 54 24 58Z" /></g>
        <g class="companion-eye" fill="#566D7E" stroke="none">
          <ellipse cx="37" cy="46" rx="2.7" ry="3.5" /><ellipse cx="63" cy="46" rx="2.7" ry="3.5" />
          <circle cx="37.8" cy="44.6" r=".95" fill="#FFF" /><circle cx="63.8" cy="44.6" r=".95" fill="#FFF" />
          <circle cx="36.4" cy="47.6" r=".45" fill="#FFF" opacity=".8" /><circle cx="62.4" cy="47.6" r=".45" fill="#FFF" opacity=".8" />
        </g>
        <g fill="#DDB1AC" stroke="none" opacity=".7">
          <ellipse cx="29" cy="54.5" rx="5.2" ry="2.7" /><ellipse cx="71" cy="54.5" rx="5.2" ry="2.7" />
        </g>
        <path d="M47 53Q50 51 53 53 53 55 50 56 47 55 47 53Z" fill="#C08D97" stroke="none" />
        <path d="M50 56V58M45.5 58Q48 61 50 58 52 61 54.5 58" stroke-width="1.3" fill="none" />
        <path d="M26 53 17 51M26 57 18 58M74 53 83 51M74 57 82 58" stroke-width="1.1" opacity=".5" />

        <!-- 圣诞帽：斜戴在右侧，帽尖垂下，左耳露出来 -->
        <path d="M36 29C36 15 47 4 60 4 66 4 69 7 71 12 70 19 69 24 68 30Z" :fill="`url(#${hatId})`" stroke="#A9504A" stroke-width="1.4" />
        <path d="M43 19Q48 11 58 9" fill="none" stroke="#FFFFFF" stroke-width="1.6" opacity=".28" />
        <circle cx="72.6" cy="12.5" r="4.5" fill="#FFF9EC" stroke="#DCCFB8" stroke-width="1.2" />
        <path d="M33 27Q52 20 70 25L69 32Q51 28 34 34Z" fill="#FFF9EC" stroke="#DCCFB8" stroke-width="1.2" />
        <path d="M38 26.5Q50 22.5 64 25.5" fill="none" stroke="#FFFFFF" stroke-width="1.4" opacity=".8" />
        <!-- 露出的左耳 -->
        <path d="M22 38 23.6 17Q24.3 12.8 28.4 15.6L38 22.5Q32 29 30 33Z" fill="#F6EFE2" />
        <path d="M27 31 28.4 21 35 27Z" fill="#E7B5AE" stroke="none" />
      </g>
      <slot name="face-details" />
    </g>

    <!-- 抱着许愿星 -->
    <circle cx="50" cy="79.5" r="15" :fill="`url(#${glowId})`" stroke="none" />
    <g class="animal-paws" fill="#FBF7EC" stroke-width="1.5">
      <ellipse cx="42" cy="84" rx="5.2" ry="3.6" transform="rotate(16 42 84)" />
      <ellipse cx="58" cy="84" rx="5.2" ry="3.6" transform="rotate(-16 58 84)" />
    </g>
    <path d="M40 86.2 42 85M46.4 87.4 47.6 85.6M60 86.2 58 85M53.6 87.4 52.4 85.6" fill="none" stroke-width=".8" opacity=".5" />
    <path d="M50 73.4 52.3 77.8 57.1 78.6 53.6 82 54.4 86.7 50 84.4 45.6 86.7 46.4 82 42.9 78.6 47.7 77.8Z" :fill="`url(#${starId})`" stroke="#C9A552" stroke-width="1.3" />
    <path d="M49.4 76.6 50.6 79.2 53 79.6 51 81.4 51.5 83.8 49.4 82.6" fill="none" stroke="#FFF7DC" stroke-width="1" opacity=".75" />

    <!-- 星屑 -->
    <g stroke="none" fill="#EDD28D">
      <path d="M14 30 14.9 32.2 17.1 33.1 14.9 34 14 36.2 13.1 34 10.9 33.1 13.1 32.2Z" opacity=".8" />
      <path d="M86 32 86.8 33.9 88.7 34.7 86.8 35.5 86 37.4 85.2 35.5 83.3 34.7 85.2 33.9Z" opacity=".65" />
    </g>

    <g v-if="speaking" class="companion-waves" fill="none"><path d="M83 39Q90 45 83 51" /><path d="M89 34Q100 45 89 56" /></g>
  </g>
</template>
<script setup lang="ts">
import { useId } from 'vue'
withDefaults(defineProps<{ speaking?: boolean }>(), { speaking: false })
const uid = useId()
const capeId = `xmas-cape-${uid}`
const hatId = `xmas-hat-${uid}`
const starId = `xmas-star-${uid}`
const glowId = `xmas-glow-${uid}`
</script>
