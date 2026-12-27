<template>
  <g class="cafe-keeper">
    <g class="keeper-sway">
      <g class="keeper-breathe">
        <g class="keeper-tail">
          <image :href="tailSrc" x="0" y="0" width="289" height="330" />
        </g>
        <image :href="bodySrc" x="0" y="0" width="289" height="330" />
        <image :href="blinkSrc" class="keeper-blink" x="0" y="0" width="289" height="330" />
      </g>
    </g>
  </g>
</template>

<script setup lang="ts">
import bodySrc from '../assets/siamese-body.webp'
import tailSrc from '../assets/siamese-tail.webp'
import blinkSrc from '../assets/siamese-blink.webp'
</script>

<style scoped>
.keeper-sway{transform-box:fill-box;transform-origin:50% 100%;animation:keeperSway 9s ease-in-out infinite}
.keeper-breathe{transform-box:fill-box;transform-origin:50% 100%;animation:keeperBreathe 5.4s ease-in-out infinite}
.keeper-tail{transform-box:fill-box;transform-origin:2% 79%;animation:keeperTail 4.6s ease-in-out infinite}
.keeper-blink{opacity:0;animation:keeperBlink 6.2s linear infinite}
@keyframes keeperSway{0%,100%{rotate:-.4deg}50%{rotate:.4deg}}
@keyframes keeperBreathe{0%,100%{translate:0 0}50%{translate:0 -1.6px}}
@keyframes keeperTail{0%,100%{rotate:-2.5deg}50%{rotate:3deg}}
@keyframes keeperBlink{0%,90%{opacity:0}91.5%,95%{opacity:1}96.5%,100%{opacity:0}}
@media(prefers-reduced-motion:reduce){.keeper-sway,.keeper-breathe,.keeper-tail,.keeper-blink{animation:none}}
</style>
