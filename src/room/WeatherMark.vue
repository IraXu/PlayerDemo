<template>
  <svg
    viewBox="0 0 64 64"
    fill="none"
    stroke="var(--ink)"
    stroke-linecap="round"
    stroke-linejoin="round"
    stroke-width="2.6"
    aria-hidden="true"
  >
    <g
      v-if="kind === 'sun' || kind === 'partly'"
      :transform="kind === 'partly' ? 'translate(19 0) scale(.69)' : undefined"
    >
      <circle cx="32" cy="32" r="18" fill="#ffe054" />
      <path v-for="n in 12" :key="n" :transform="'rotate(' + n * 30 + ' 32 32)'" d="M32 3v5" />
    </g>
    <g v-if="kind === 'moon'" fill="#ffe780">
      <path d="M33 9a23 23 0 1 0 22 32Q24 45 33 9Z" />
      <path d="m48 6 2 7 7 2-7 2-2 7-2-7-7-2 7-2Z" fill="white" stroke-width="1.8" />
    </g>
    <g
      v-else-if="kind !== 'sun'"
      :transform="kind === 'partly' || kind === 'cloud' ? 'translate(0 9)' : undefined"
    >
      <path
        d="M16 40C0 40 2 18 16 19c5-21 33-17 33 3 14-2 14 18 1 18Z"
        :fill="kind === 'thunder' ? '#91b9d4' : 'white'"
      />
      <path v-if="kind === 'rain'" d="m19 47-4 9m18-9-5 12m19-12-4 9" stroke="#0071b9" stroke-width="4" />
      <path v-else-if="kind === 'thunder'" d="M32 32 21 49h10l-2 12 15-19H34l6-10Z" fill="#ffe054" />
      <path v-else-if="kind === 'fog'" d="M11 48h42M19 56h26" stroke="#46789d" stroke-width="3.5" />
      <g v-else-if="kind === 'snow'" fill="#0071b9" stroke="none">
        <circle cx="17" cy="51" r="3.5" />
        <circle cx="32" cy="56" r="3.5" />
        <circle cx="47" cy="51" r="3.5" />
      </g>
    </g>
  </svg>
</template>

<script setup lang="ts">
import type { WeatherIcon } from '../weather'
defineProps<{ kind: WeatherIcon }>()
</script>
