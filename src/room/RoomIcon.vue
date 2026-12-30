<template>
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-linecap="round"
    stroke-linejoin="round"
    stroke-width="1.85"
    :width="size"
    :height="size"
    aria-hidden="true"
  >
    <path :d="paths[name]" :fill="name === 'play' ? 'currentColor' : 'none'" />
  </svg>
</template>
<script setup lang="ts">
const paths = {
  switch: 'M3 8h17l-4-4M21 16H4l4 4',
  arrow: 'M4.5 12h15m-6-6 6 6-6 6',
  play: 'M6 5Q6 2.7 8.1 4l12 7q1.6 1 0 2l-12 7Q6 21.3 6 19Z',
}
withDefaults(defineProps<{ name: keyof typeof paths; size?: number }>(), { size: 21 })
</script>
