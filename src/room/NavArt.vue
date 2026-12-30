<template>
  <svg
    viewBox="0 0 36 32"
    fill="white"
    stroke="currentColor"
    stroke-width="2"
    stroke-linejoin="round"
    stroke-linecap="round"
    aria-hidden="true"
  >
    <g v-if="name === 'home'">
      <path d="M5 14 4 4q0-2 2-1l8 5q4-1 8 0l8-5q2-1 2 1l-1 10C35 34 1 34 5 14Z" />
      <path fill="var(--wash)" d="M5 15 4 4q0-2 2-1l8 5q4-1 8 0l8-5q2-1 2 1l-1 11c-7 1-9-4-13-4s-6 5-13 4Z" />
      <path d="M12 17v2m12-2v2m-7 2h2m-12 0-5-1m6 4-5 1m26-4 5-1m-6 4 5 1" />
    </g>
    <g v-else-if="name === 'theater'">
      <path d="M4 9v19h28V9Z" />
      <path fill="var(--wash)" d="M4 9h11q0 8-6 10l3 9H4Zm28 0H21q0 8 6 10l-3 9h8Z" />
      <path d="M2 4h32v5c0 4-6 4-8 1-2 3-6 3-8 0-2 3-6 3-8 0-2 3-8 3-8-1Z" fill="var(--wash)" />
      <path d="m16 17 5 3-5 3Z" fill="currentColor" stroke-width="1.5" />
    </g>
    <g v-else-if="name === 'mail'">
      <path d="m3 12 13-9q2-1 4 0l13 9v16H3Z" fill="var(--wash)" />
      <path d="M8 17V6h20v11l-10 7Z" />
      <path d="M13 11h10m-10 4h6M3 12l15 10 15-10M4 27l10-7m18 7-10-7" fill="none" />
      <circle cx="18" cy="22" r="3" fill="var(--stamp)" stroke="none" />
    </g>
    <g v-else>
      <rect x="4" y="4" width="28" height="24" rx="6" />
      <path d="M10 11h16m-16 10h16" />
      <circle cx="15" cy="11" r="3.5" fill="var(--wash)" />
      <circle cx="22" cy="21" r="3.5" fill="var(--wash)" />
    </g>
  </svg>
</template>
<script setup lang="ts">
defineProps<{ name: 'home' | 'theater' | 'mail' | 'settings' }>()
</script>
