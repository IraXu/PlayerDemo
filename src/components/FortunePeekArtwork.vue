<template>
  <svg
    class="peek-art"
    :class="{ 'is-happy': happy }"
    viewBox="0 0 180 118"
    fill="none"
    aria-hidden="true"
  >
    <g class="peek-sparkles">
      <path
        class="spark s1"
        d="M21 17.5 23 23.5 29 25.5 23 27.5 21 33.5 19 27.5 13 25.5 19 23.5Z"
        fill="#DDBE86"
      />
      <path
        class="spark s2"
        d="M159 19 160.6 23.6 165 25.2 160.6 26.8 159 31.4 157.4 26.8 153 25.2 157.4 23.6Z"
        fill="#E2C792"
      />
      <path
        class="spark s3"
        d="M158 46 159 49 162 50 159 51 158 54 157 51 154 50 157 49Z"
        fill="#D9B77F"
      />
      <circle cx="27" cy="46" r="1.4" fill="#E0C48F" />
      <circle cx="149" cy="13" r="1.2" fill="#E0C48F" opacity=".8" />
    </g>

    <!-- 与站内打工猫同一套造型：奶油色毛、灰蓝描边、蓝色羊毛围巾 -->
    <g class="peek-cat" transform="translate(16.5 -16.2) scale(1.35)">
      <AnimalArtwork :animal="animal" blue-scarf>
        <template #face-details>
          <g
            v-if="happy"
            class="peek-happy-eyes"
            fill="none"
            stroke="#596F80"
            stroke-width="2"
            stroke-linecap="round"
          >
            <path d="M33.2 47.6Q37 42.2 40.8 47.6" />
            <path d="M59.2 47.6Q63 42.2 66.8 47.6" />
          </g>
        </template>
      </AnimalArtwork>
    </g>
  </svg>
</template>

<script setup lang="ts">
import AnimalArtwork from './AnimalArtwork.vue'

withDefaults(defineProps<{ animal?: 'cat' | 'bear'; happy?: boolean }>(), {
  animal: 'cat',
  happy: false,
})
</script>

<style scoped>
.peek-art {
  display: block;
  overflow: visible;
}
.peek-art.is-happy :deep(.companion-eye) {
  opacity: 0;
}
@media (prefers-reduced-motion: no-preference) {
  .spark {
    transform-box: fill-box;
    transform-origin: center;
    animation: sparkle 3.4s ease-in-out infinite;
  }
  .s2 { animation-delay: -1.1s; }
  .s3 { animation-delay: -2.2s; }
  .is-happy .spark {
    animation-duration: 2.6s;
  }
  .peek-art:not(.is-happy) :deep(.companion-eye) {
    transform-box: fill-box;
    transform-origin: center;
    animation: peekBlink 5.8s ease infinite;
  }
  .peek-cat :deep(.companion-tail) {
    transform-box: fill-box;
    transform-origin: 0% 50%;
    animation: peekTail 4.8s ease-in-out infinite;
  }
}
@keyframes sparkle {
  0%, 100% { opacity: .4; transform: scale(.86); }
  50% { opacity: 1; transform: scale(1.08); }
}
@keyframes peekBlink {
  0%, 91%, 97%, 100% { transform: scaleY(1); }
  94% { transform: scaleY(.08); }
}
@keyframes peekTail {
  0%, 100% { transform: rotate(0deg); }
  50% { transform: rotate(-3.5deg); }
}
</style>
