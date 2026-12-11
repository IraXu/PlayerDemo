<template>
  <svg class="weather-glyph" viewBox="0 0 48 48" fill="none" aria-hidden="true" :style="{ width: `${size}px`, height: `${size}px` }">
    <template v-if="kind === 'sun'">
      <circle cx="24" cy="24" r="8.4" fill="#EFC06B" />
      <g stroke="#E7B262" stroke-width="2" stroke-linecap="round">
        <path d="M24 6.4v3.6M24 38v3.6M6.4 24H10M38 24h3.6" />
        <path d="m11.6 11.6 2.5 2.5M33.9 33.9l2.5 2.5M36.4 11.6l-2.5 2.5M14.1 33.9l-2.5 2.5" />
      </g>
    </template>

    <template v-else-if="kind === 'moon'">
      <path d="M30 9a15 15 0 1 0 8.6 20.5A12 12 0 0 1 30 9Z" fill="#DCCDA6" />
      <circle cx="16.6" cy="30.4" r="1.2" fill="#CBB98D" />
      <circle cx="21.8" cy="37.2" r=".9" fill="#CBB98D" />
    </template>

    <template v-else-if="kind === 'partly'">
      <circle cx="31.6" cy="16.4" r="6.6" fill="#EFC06B" />
      <g stroke="#E7B262" stroke-width="1.8" stroke-linecap="round">
        <path d="M31.6 4.6v2.6M43.4 16.4H41M40 8.4l-1.9 1.9M23.2 8.4l1.9 1.9M19.8 16.4h2.6" />
      </g>
      <path d="M13.6 36h22.2a6.7 6.7 0 0 0 .9-13.3 10.7 10.7 0 0 0-20.7-1.6A7.4 7.4 0 0 0 13.6 36Z" fill="#CBD6CE" stroke="#FBF7EC" stroke-width="2" />
    </template>

    <template v-else-if="kind === 'fog'">
      <path d="M14.4 31.4h21a6.3 6.3 0 0 0 .9-12.5A10.2 10.2 0 0 0 16.4 17a7 7 0 0 0-2 14.4Z" fill="#CBD6CE" />
      <g stroke="#B6C2BA" stroke-width="2" stroke-linecap="round">
        <path d="M12.6 38.4h23M17 43.2h15.4" />
      </g>
    </template>

    <template v-else-if="kind === 'rain'">
      <path d="M14 34.6h21a6.5 6.5 0 0 0 .9-12.9A10.5 10.5 0 0 0 16 20a7.2 7.2 0 0 0-2 14.6Z" fill="#CBD6CE" />
      <g stroke="#8FB6C6" stroke-width="2.2" stroke-linecap="round">
        <path d="m16.4 38.4-2.1 4.4M24 38.4l-2.1 4.4M31.6 38.4l-2.1 4.4" />
      </g>
    </template>

    <template v-else-if="kind === 'snow'">
      <path d="M14 34.6h21a6.5 6.5 0 0 0 .9-12.9A10.5 10.5 0 0 0 16 20a7.2 7.2 0 0 0-2 14.6Z" fill="#CBD6CE" />
      <g stroke="#A9C6D2" stroke-width="1.8" stroke-linecap="round">
        <path d="M14.4 39.4h3.2M16 37.8v3.2M22.4 41.4h3.2M24 39.8v3.2M30.4 39.4h3.2M32 37.8v3.2" />
      </g>
    </template>

    <template v-else-if="kind === 'thunder'">
      <path d="M14 33.6h21a6.5 6.5 0 0 0 .9-12.9A10.5 10.5 0 0 0 16 19a7.2 7.2 0 0 0-2 14.6Z" fill="#CBD6CE" />
      <path d="m25.6 32.4-4.4 8h3.9l-1.7 6.2 6.6-9h-4l2.3-5.2Z" fill="#E3B34F" />
    </template>

    <template v-else>
      <path d="M13.8 35.6h21.6a6.6 6.6 0 0 0 .9-13.1A10.6 10.6 0 0 0 15.8 21a7.3 7.3 0 0 0-2 14.6Z" fill="#CBD6CE" />
    </template>
  </svg>
</template>

<script setup lang="ts">
import type { WeatherIcon } from '../weather'

withDefaults(defineProps<{ kind: WeatherIcon; size?: number }>(), { size: 44 })
</script>
