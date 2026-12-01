<template>
  <g stroke="#758697" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
    <ellipse cx="50" cy="93.5" rx="27" ry="3" fill="#A58B71" opacity=".12" stroke="none" />

    <!-- 拐杖糖条纹尾巴 -->
    <g class="companion-tail">
      <path d="M69 84c19 3 23-13 13-19" fill="none" stroke="#B8493F" stroke-width="9.5" />
      <path d="M69 84c19 3 23-13 13-19" fill="none" stroke="#FBF7EB" stroke-width="3" stroke-dasharray="2.6 4.2" />
    </g>

    <!-- 圣诞披风 -->
    <path d="M33 61c-8 7-10 17-5 24 6 6 38 6 44 0 5-7 3-17-5-24Z" fill="#C6504A" />
    <path d="M30 84c13 5 27 5 40 0l-2 6c-12 3-24 3-36 0Z" fill="#FBF7EB" stroke="#E2DCCD" stroke-width="1" />

    <g class="animal-head">
      <!-- 脸与耳朵 -->
      <path d="M21 39 23 16q1-4 5-1l14 10q8-2 16 0l14-10q4-3 5 1l2 23c9 19-4 31-29 31S12 58 21 39Z" fill="#F6EEDD" />
      <path d="M27 33 28 21l9 7ZM73 33 72 21l-9 7Z" fill="#E7B9B4" stroke="none" />
      <g fill="#E7B9B4" stroke="none" opacity=".5">
        <ellipse cx="29" cy="55" rx="5.4" ry="2.8" /><ellipse cx="71" cy="55" rx="5.4" ry="2.8" />
      </g>
      <g class="companion-eye" fill="#4E6575" stroke="none">
        <ellipse cx="38" cy="47" rx="2.6" ry="3.4" /><ellipse cx="62" cy="47" rx="2.6" ry="3.4" />
        <circle cx="38.8" cy="45.8" r=".9" fill="#FFF" /><circle cx="62.8" cy="45.8" r=".9" fill="#FFF" />
      </g>
      <path d="M47 54Q50 52 53 54 53 56 50 57 47 56 47 54Z" fill="#C88C93" stroke="none" />
      <path d="M50 57v2M45.5 59Q48 62 50 59 52 62 54.5 59" stroke-width="1.3" fill="none" />
      <path d="M25 54 16 52M25 58 17 59M75 54 84 52M75 58 83 59" stroke-width="1.1" opacity=".5" />

      <!-- 圣诞帽 -->
      <path d="M28 31C30 13 42 4 55 6c11 2 17 9 17 19-6-3-11-1-13 3-4-3-10-4-15-2-5 2-10 4-16 5Z" fill="#C6504A" stroke="#A94440" stroke-width="1.2" />
      <path d="M24 30q26-11 52-1l-1 7q-25-9-50 1Z" fill="#FBF7EB" stroke="#E2DCCD" stroke-width="1" />
      <circle cx="72" cy="11" r="4.4" fill="#FBF7EB" stroke="#E2DCCD" stroke-width="1" />
      <slot name="face-details" />
    </g>

    <!-- 绿围巾与金铃铛 -->
    <path d="M32 67q18 9 36 0l2 6q-20 9-40 0Z" fill="#7FA383" stroke="#5F8467" stroke-width="1.2" />
    <path d="M35 70q15 7 30 0" fill="none" stroke="#FBF7EB" stroke-width="1" opacity=".7" />
    <circle cx="50" cy="75" r="2.8" fill="#E8C979" stroke="#C9A855" stroke-width=".9" />

    <!-- 怀里的小礼物 -->
    <g>
      <rect x="39" y="76" width="22" height="13" rx="2.4" fill="#FBF7EB" stroke="#D9D2C2" stroke-width="1.2" />
      <path d="M50 76v13M39 82.5h22" stroke="#7FA383" stroke-width="2.4" />
      <path d="M50 76c-6-7-11-3-7 1M50 76c6-7 11-3 7 1" fill="none" stroke="#7FA383" stroke-width="2" />
    </g>

    <!-- 两只前爪搭在礼物上 -->
    <g class="animal-paws">
      <ellipse cx="33" cy="89" rx="9" ry="4.6" fill="#FBF8EF" />
      <ellipse cx="67" cy="89" rx="9" ry="4.6" fill="#FBF8EF" />
      <path d="M31 88v2M35 88v2M65 88v2M69 88v2" stroke-width=".8" opacity=".5" />
    </g>

    <g v-if="speaking" class="companion-waves" fill="none"><path d="M84 40Q91 46 84 52" /><path d="M90 35Q101 46 90 57" /></g>
  </g>
</template>
<script setup lang="ts">
withDefaults(defineProps<{ speaking?: boolean }>(), { speaking: false })
</script>
