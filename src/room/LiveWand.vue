<template>
  <div class="live-wand" aria-hidden="true" :style="{ '--duration': duration + 'ms' }">
    <svg viewBox="0 0 250 155" fill="none">
      <g class="dance">
        <FeatherWand :angle="0" :swing="0" class="playing" />
        <path
          class="flick"
          d="M-18 -8l-12-6m10 17-14 2m23-21-4-8"
          stroke="#ffe275"
          stroke-width="3"
          stroke-linecap="round"
        />
      </g>
    </svg>
    <span class="signal">{{ label }}</span>
  </div>
</template>
<script setup lang="ts">
import FeatherWand from './FeatherWand.vue'
defineProps<{ label: string; duration: number }>()
</script>
<style scoped>
.live-wand {
  position: absolute;
  inset: 0;
  z-index: 2;
  pointer-events: none;
  container-type: inline-size;
}
svg {
  position: absolute;
  top: max(44px, 9%);
  right: 0;
  width: min(42%, 320px);
  overflow: visible;
  filter: drop-shadow(0 0 1px #fffc) drop-shadow(0 1px 1px #12264659);
}
.dance {
  transform: translate(81px, 64px);
  animation: dance var(--duration) ease-in-out both;
}
@keyframes dance {
  0%,
  100% {
    transform: translate(270px, 36px) rotate(-20deg);
  }
  10%,
  58% {
    transform: translate(65px, 90px) rotate(-10deg);
  }
  17%,
  64% {
    transform: translate(95px, 55px) rotate(9deg);
  }
  22%,
  70% {
    transform: translate(86px, 81px) rotate(-4deg);
  }
  32%,
  77% {
    transform: translate(145px, 64px) rotate(12deg);
  }
  42%,
  89% {
    transform: translate(41px, 99px) rotate(-11deg);
  }
  50% {
    transform: translate(103px, 54px) rotate(10deg);
  }
}
.flick {
  animation: flick var(--duration) ease-out both;
}
@keyframes flick {
  0%,
  8%,
  15%,
  39%,
  47%,
  56%,
  63%,
  86%,
  95%,
  100% {
    opacity: 0;
    transform: scale(0.6);
  }
  11%,
  42%,
  59%,
  89% {
    opacity: 1;
    transform: scale(1.15);
  }
}
.signal {
  position: absolute;
  left: 16px;
  top: 14px;
  overflow: hidden;
  padding: 8px 12px;
  border-radius: 18px;
  background: #122646d9;
  color: white;
  font: 600 clamp(11px, 2.7cqw, 13px)/1.4 system-ui;
}
.signal::after {
  content: '';
  position: absolute;
  inset: auto 0 0;
  height: 2px;
  background: #ffda52;
  transform-origin: left;
  animation: drain var(--duration) linear forwards;
}
@keyframes drain {
  to {
    transform: scaleX(0);
  }
}
.stage.mini svg {
  display: none;
}
@media (prefers-reduced-motion: reduce) {
  .dance,
  .flick,
  .signal::after {
    animation: none;
  }
  .signal::after {
    display: none;
  }
}
</style>
