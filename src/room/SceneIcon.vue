<template>
  <svg
    viewBox="0 0 40 40"
    stroke="#17375c"
    stroke-width="1.9"
    stroke-linejoin="round"
    stroke-linecap="round"
    fill="#fff"
    aria-hidden="true"
  >
    <g v-if="name === 'random'">
      <path d="M5 11h13v23H5z" fill="#81c9ed" transform="rotate(-14 11 22)" />
      <rect x="15" y="6" width="19" height="26" rx="3" transform="rotate(12 24 19)" />
      <path d="m25 12 4 8-7 6-4-8Z" fill="#f78758" />
    </g>
    <g v-else-if="name === 'pet'" fill="#ffcc86">
      <ellipse cx="8" cy="17" rx="3.7" ry="5" transform="rotate(-21 8 17)" />
      <ellipse cx="16" cy="10" rx="3.5" ry="5" />
      <ellipse cx="25" cy="10" rx="3.5" ry="5" />
      <ellipse cx="33" cy="17" rx="3.7" ry="5" transform="rotate(23 33 17)" />
      <path d="M11 26Q20 11 29 26c6 9-3 10-8 7-7 4-16 1-10-7Z" />
    </g>
    <g v-else-if="name === 'nuzzle' || name === 'bite'">
      <path d="M7 21 5 6l11 7h8L35 6l-2 15 3 4-16 10-16-10Z" fill="#f89d67" />
      <path d="M4 25q7-6 16 4 9-10 16-4L20 35Z" />
      <path v-if="name === 'nuzzle'" d="M11 22q3-4 6 0m6 0q3-4 6 0" fill="none" />
      <path v-else d="m11 18 5 3-5 1m18-4-5 3 5 1M15 28l1 7 4-5 4 5 1-7" />
      <path d="M18 28h4l-2 2z" fill="#17375c" />
    </g>
    <g v-else-if="name === 'grape'">
      <path d="M18 13q0-8 12-9M21 10Q11 0 7 7q4 7 14 3" fill="#9ac598" />
      <g fill="#c1b9ed">
        <circle cx="20" cy="30" r="5" />
        <circle cx="15" cy="23" r="5.5" />
        <circle cx="25" cy="23" r="5.5" />
        <circle v-for="x in [10, 20, 30]" :key="x" :cx="x" cy="15" r="5.5" />
      </g>
    </g>
    <g v-else-if="name === 'coffee'">
      <path d="m21 15 4-11h7M9 13h22l-3 23H12Z" />
      <path d="M10 19h20l-2 14H12Z" fill="#d89155" />
      <path d="M7 11h26v5H7Zm8 10 6 1-1 6-6-1Z" fill="#b7e6fc" />
    </g>
    <g v-else-if="name === 'cry'">
      <path d="M20 34Q-3 17 7 10q7-6 13 3 6-9 13-3 10 7-13 24Z" fill="#ffb19d" />
      <path d="M9 20Q1 30 9 31q8 0 0-11Z" fill="#8ecff6" />
    </g>
    <g v-else>
      <path d="M8 19a6 6 0 1 1 7-9q5-2 10 0a6 6 0 1 1 7 9c6 21-30 21-24 0Z" fill="#ffc08f" />
      <ellipse cx="20" cy="25" rx="7" ry="5" />
      <path d="M15 18v1m10-1v1m-6 4h2l-1 2Z" />
    </g>
  </svg>
</template>
<script setup lang="ts">
import type { SceneChoice } from '../companion/selection'
defineProps<{ name: SceneChoice }>()
</script>
<style scoped>
svg {
  width: clamp(27px, 8.4vw, 38px);
  flex: none;
}
</style>
