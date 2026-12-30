<template>
  <!-- The bell is the origin. The rod and feathers pivot independently around it. -->
  <g fill="none" stroke="#122646" stroke-linejoin="round" stroke-linecap="round" stroke-width="2.1">
    <g :transform="`rotate(${angle})`">
      <path :d="`M0 -4 Q${-1 + swing / 6} -24 23 -25`" stroke-width="1.6" />
      <path :d="rod" stroke-width="4.2" />
      <path :d="rod" stroke="#8ad1f4" stroke-width="1.5" />
      <path d="m100 -19 37 12" stroke-width="10" />
      <path d="m100 -19 37 12" stroke="#0071b9" stroke-width="6" />
      <path d="m106 -20-2 6m8-4-2 6" stroke="white" stroke-width="2" />
      <path d="m23 -26 1 3m3-4 1 3" stroke-width="1.6" />
    </g>
    <g :transform="`rotate(${swing})`">
      <g class="plume">
        <path d="M0 2Q19 4 13 28L4 20l1-4-3 1Q-2 10 0 2Z" fill="#78c9ee" />
        <path d="M1 5Q8 11 10 21" stroke-width="1.3" />
        <g :transform="`rotate(${swing * 0.24})`">
          <path d="M0 2Q-24 2-22 33q12-3 17-12l-6 1 8-6Z" fill="#f47248" />
          <path d="M-2 4Q-5 13-17 27" stroke-width="1.4" />
          <path d="m-14 14 4-4" stroke="#ffd1a8" stroke-width="1.6" />
        </g>
      </g>
    </g>
    <circle class="wand-bell" r="6.5" fill="#ffda52" />
    <path d="M-3-2q1-2 3-2" stroke="#fff" stroke-width="1.6" />
    <path d="M0 3v3" stroke-width="1.6" />
    <circle cy="2" r="1.4" fill="#122646" stroke="none" />
  </g>
</template>
<script setup lang="ts">
import { computed } from 'vue'
const props = defineProps<{ angle: number; swing: number }>()
const rod = computed(() => `M23 -25 Q55 ${-36 + props.swing * 0.16} 102 -18`)
</script>
<style scoped>
@media (prefers-reduced-motion: no-preference) {
  .plume {
    animation: sway 2.4s ease-in-out infinite;
  }
  .playing .plume {
    animation: flutter 1.1s ease-in-out infinite;
  }
  @keyframes flutter {
    0%,
    100% {
      transform: rotate(-30deg);
    }
    42% {
      transform: rotate(42deg);
    }
    64% {
      transform: rotate(12deg);
    }
    75% {
      transform: rotate(21deg);
    }
  }
  @keyframes sway {
    0%,
    100% {
      transform: rotate(-13deg);
    }
    50% {
      transform: rotate(14deg);
    }
  }
}
</style>
