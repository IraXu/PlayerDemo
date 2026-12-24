<template>
  <g fill="none" stroke-linecap="round" stroke-linejoin="round">
    <defs>
      <linearGradient :id="hatId" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#F07B6C" />
        <stop offset=".55" stop-color="#D8574D" />
        <stop offset="1" stop-color="#B33E3A" />
      </linearGradient>
      <radialGradient :id="eyeId" cx=".42" cy=".32" r=".8">
        <stop offset="0" stop-color="#74C8BC" />
        <stop offset=".5" stop-color="#3E8A8C" />
        <stop offset="1" stop-color="#234A5C" />
      </radialGradient>
      <linearGradient :id="starId" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#FFE9A2" />
        <stop offset="1" stop-color="#F0B64B" />
      </linearGradient>
      <radialGradient :id="glowId" cx=".5" cy=".5" r=".5">
        <stop offset="0" stop-color="#FFE08A" stop-opacity=".62" />
        <stop offset=".55" stop-color="#FFE08A" stop-opacity=".22" />
        <stop offset="1" stop-color="#FFE08A" stop-opacity="0" />
      </radialGradient>
    </defs>

    <ellipse cx="50" cy="93.2" rx="27" ry="3" fill="#A58B71" opacity=".14" stroke="none" />

    <!-- 蓬松长尾：从身后绕到右侧，尾尖轻卷 -->
    <g class="companion-tail">
      <path d="M61 83C71 87.5 84 84 87.5 73 90 64.5 87 55 80.5 50.5 78 48.6 74.5 50.8 76 54.2 79 57 81.5 61.5 81 66.5 80.2 74 73.5 79.5 63 77.5Z" fill="#FFF7E8" stroke="#5A5164" stroke-width="1.9" />
      <path d="M81.2 69.5C82.6 63.5 80.5 58 77.2 54.6" stroke="#E7D6BC" stroke-width="1.3" />
      <!-- 尾巴上的松绿缎带与金铃 -->
      <path d="M78.6 72.4C81.5 73.2 84.4 73.2 86.8 72.2L86 76.2C83.6 77.2 81 77.2 78 76.4Z" fill="#7FA089" stroke="#4E6C5B" stroke-width="1.1" />
      <circle cx="82.6" cy="77.8" r="2.2" fill="#F4CE6E" stroke="#B98B3B" stroke-width="1" />
    </g>

    <!-- 圆润的小身体与奶白胸毛 -->
    <path d="M39 60C29.5 64 25.5 76 27.5 85 29.5 92 70.5 92 72.5 85 74.5 76 70.5 64 61 60Z" fill="#FFF7E8" stroke="#5A5164" stroke-width="1.9" />
    <path d="M31 84.8C36 90.2 64 90.2 69 84.8 67.4 89.8 60 92.3 50 92.3 40 92.3 32.6 89.8 31 84.8Z" fill="#F2E4CD" stroke="none" opacity=".8" />
    <path d="M40 63C42.5 68 46 69 50 66.5 54 69 57.5 68 60 63 61.5 72 58.5 80 50 81 41.5 80 38.5 72 40 63Z" fill="#FFFFFF" stroke="none" opacity=".9" />

    <!-- 下垂的围巾尾与流苏 -->
    <g class="companion-scarf">
      <path d="M32.4 69C29.5 73.5 25.8 78 24.2 82.6L30.6 85.2C32.2 80 35 75.4 37 70.4Z" fill="#C6473F" stroke="#9E3F3A" stroke-width="1.6" />
      <path d="M27.4 80.6 32.8 82.9" stroke="#FFF3DF" stroke-width="1.8" />
      <path d="M26 84.4 25.6 87.4M28.8 85.4 28.6 88.4M31.4 86.2 31.4 89" stroke="#FFF3DF" stroke-width="1.2" />
    </g>

    <g class="animal-head">
      <!-- 立起的大耳朵 -->
      <path d="M30 41C26.5 32 25.8 20.5 28.2 13.8 29.3 10.8 32.2 10.8 34.4 13L46 24.5Z" fill="#FFF7E8" stroke="#5A5164" stroke-width="1.9" />
      <path d="M70 41C73.5 32 74.2 20.5 71.8 13.8 70.7 10.8 67.8 10.8 65.6 13L54 24.5Z" fill="#FFF7E8" stroke="#5A5164" stroke-width="1.9" />
      <path d="M32.2 32.5C30.2 26.5 30.2 20.6 31.5 17 33.2 18.2 37.4 22 41.4 26.6 38 29 35 31.4 32.2 32.5Z" fill="#F6BFB8" stroke="none" />
      <path d="M67.8 32.5C69.8 26.5 69.8 20.6 68.5 17 66.8 18.2 62.6 22 58.6 26.6 62 29 65 31.4 67.8 32.5Z" fill="#F6BFB8" stroke="none" />

      <!-- 带蓬松脸颊毛的大圆脸 -->
      <path d="M50 22C56.5 22 63 24.2 68.5 28.8 73.6 33 77.5 38.5 78.2 44L83 46.4 76.4 49.6C79 51.2 81.2 53.2 83 55.8L74.8 56.4C74 61.5 70 65.8 64.5 68.2 60.2 70.2 55 70.8 50 70.8S39.8 70.2 35.5 68.2C30 65.8 26 61.5 25.2 56.4L17 55.8C18.8 53.2 21 51.2 23.6 49.6L17 46.4 21.8 44C22.5 38.5 26.4 33 31.5 28.8 37 24.2 43.5 22 50 22Z" fill="#FFF7E8" stroke="#5A5164" stroke-width="1.9" />

      <!-- 大眼睛：青绿虹膜与双高光 -->
      <g class="companion-eye" stroke="none">
        <ellipse cx="38" cy="46.5" rx="4.2" ry="5.1" :fill="`url(#${eyeId})`" />
        <ellipse cx="62" cy="46.5" rx="4.2" ry="5.1" :fill="`url(#${eyeId})`" />
        <ellipse cx="38.4" cy="47.1" rx="2.1" ry="3" fill="#1F2B36" />
        <ellipse cx="62.4" cy="47.1" rx="2.1" ry="3" fill="#1F2B36" />
        <circle cx="36.7" cy="44.5" r="1.4" fill="#FFFFFF" />
        <circle cx="60.7" cy="44.5" r="1.4" fill="#FFFFFF" />
        <circle cx="39.7" cy="48.3" r=".62" fill="#FFFFFF" opacity=".85" />
        <circle cx="63.7" cy="48.3" r=".62" fill="#FFFFFF" opacity=".85" />
      </g>

      <!-- 腮红 -->
      <g fill="#F5B6B0" stroke="none" opacity=".6">
        <ellipse cx="29.6" cy="55.4" rx="4.8" ry="2.5" />
        <ellipse cx="70.4" cy="55.4" rx="4.8" ry="2.5" />
      </g>
      <g stroke="#FFFFFF" stroke-width=".9" opacity=".65">
        <path d="M27 56.2 28.4 54.6M30 56.4 31.4 54.8M67 56.2 68.4 54.6M70 56.4 71.4 54.8" />
      </g>

      <!-- 鼻子与嘴巴 -->
      <path d="M47.7 52.2C48.8 51.2 51.2 51.2 52.3 52.2 52.5 53.3 51.1 54.7 50 55 48.9 54.7 47.5 53.3 47.7 52.2Z" fill="#E58F97" stroke="none" />
      <path d="M48.5 52.2 49.6 51.8" stroke="#FFD3D3" stroke-width=".9" />
      <path d="M50 55V56.6M45.4 57.2C46.9 59.4 49.5 59.4 50 56.9 50.5 59.4 53.1 59.4 54.6 57.2" stroke="#5A5164" stroke-width="1.35" />

      <!-- 胡须 -->
      <g stroke="#5A5164" stroke-width="1.05" opacity=".55">
        <path d="M29.6 52.6 20 50.4M30 56.2 21 56.8M70.4 52.6 80 50.4M70 56.2 79 56.8" />
      </g>

      <slot name="face-details" />
    </g>

    <!-- 厚实的针织围脖与结扣 -->
    <path d="M31.5 62C40 66.5 60 66.5 68.5 62L69.5 67.5C64.5 72.5 56.5 74 50 73.6 43.5 74 35.5 72.5 30.5 67.5Z" fill="#D8574D" stroke="#9E3F3A" stroke-width="1.6" />
    <path d="M33.5 64.8C42 68.6 58 68.6 66.5 64.8" stroke="#FFF3DF" stroke-width="1.6" stroke-dasharray="1.2 3.2" opacity=".9" />
    <path d="M32 70.1C40 73.7 60 73.7 68 70.1" stroke="#B33E3A" stroke-width="1" opacity=".55" />
    <path d="M30.8 64.8C32.5 62.8 36.2 63.4 37.6 66 38.4 68.8 36.2 71.4 33.4 71.2 30.6 70.8 29.6 67.4 30.8 64.8Z" fill="#E0655A" stroke="#9E3F3A" stroke-width="1.6" />
    <path d="M32.4 66.4C33.2 65.4 34.8 65.6 35.4 66.8" stroke="#FFF3DF" stroke-width="1.2" opacity=".85" />

    <!-- 斜戴的小圣诞帽，两只耳朵都露在外面 -->
    <path d="M36.5 26.5C39 17 47 9.5 58 7.5 63 6.6 67 8 69 12.5 67.5 16 66.5 20 66 26Z" :fill="`url(#${hatId})`" stroke="#9E3F3A" stroke-width="1.6" />
    <path d="M44 19.5C47.5 13.5 53.5 10.5 60 9.5" stroke="#FFB4A6" stroke-width="1.5" opacity=".6" />
    <path d="M34 26.5C34.5 22 41.5 20.8 50 21.8 58.5 20.8 66 22 66.5 26.5 66.8 30.4 63.2 32.6 58.4 31.8 54.5 33.8 50.6 32.8 50 31.8 49.4 32.8 45.5 33.8 41.6 31.8 36.8 32.6 33.7 30.4 34 26.5Z" fill="#FFF9EE" stroke="#5A5164" stroke-width="1.6" />
    <path d="M38 30.2C42 31.2 46 31.6 50 30.2 54 31.6 58 31.2 62 30.2" stroke="#EADCC5" stroke-width="1.2" />
    <circle cx="68.6" cy="10.4" r="4.2" fill="#FFF9EE" stroke="#5A5164" stroke-width="1.6" />
    <path d="M67.2 8.9C67.9 8.2 69 7.9 70 8" stroke="#E6D8C1" stroke-width="1.1" />

    <!-- 挂在围脖上的许愿星吊坠 -->
    <circle cx="50" cy="78.8" r="16.5" :fill="`url(#${glowId})`" stroke="none" />
    <path d="M50 71.4 51.91 76.17 57.04 76.51 53.09 79.8 54.35 84.79 50 82.05 45.65 84.79 46.91 79.8 42.96 76.51 48.09 76.17Z" :fill="`url(#${starId})`" stroke="#C9963A" stroke-width="1.4" />
    <path d="M48.8 73.6 49.8 76.3" stroke="#FFF8D8" stroke-width="1.2" />
    <g stroke="none" fill="#FFE39A" opacity=".9">
      <path d="M34 72 34.5 73.7 36.2 74.2 34.5 74.7 34 76.4 33.5 74.7 31.8 74.2 33.5 73.7Z" />
      <path d="M65.6 75.2 66 76.6 67.4 77 66 77.4 65.6 78.8 65.2 77.4 63.8 77 65.2 76.6Z" />
    </g>

    <!-- 端坐的前爪 -->
    <g class="animal-paws" fill="#FFF6E6" stroke="#5A5164" stroke-width="1.8">
      <ellipse cx="38.4" cy="88.8" rx="6.1" ry="4.2" />
      <ellipse cx="61.6" cy="88.8" rx="6.1" ry="4.2" />
    </g>
    <g stroke="#5A5164" stroke-width=".85" opacity=".5">
      <path d="M36 89.8 36 91.4M39.4 90 39.4 91.6M64 89.8 64 91.4M60.6 90 60.6 91.6" />
    </g>

    <!-- 星屑 -->
    <g stroke="none" fill="#EDD28D">
      <path d="M13 27.8 13.9 30.1 16.2 31 13.9 31.9 13 34.2 12.1 31.9 9.8 31 12.1 30.1Z" opacity=".85" />
      <path d="M87.4 28.6 88 30.4 89.8 31 88 31.6 87.4 33.4 86.8 31.6 85 31 86.8 30.4Z" opacity=".7" />
    </g>

    <g v-if="speaking" class="companion-waves"><path d="M82 44Q87 48 82 52" /><path d="M87.5 39.5Q96.5 48 87.5 56.5" /></g>
  </g>
</template>

<script setup lang="ts">
import { useId } from 'vue'
withDefaults(defineProps<{ speaking?: boolean }>(), { speaking: false })
const uid = useId()
const hatId = `xmas-hat-${uid}`
const eyeId = `xmas-eye-${uid}`
const starId = `xmas-star-${uid}`
const glowId = `xmas-glow-${uid}`
</script>
