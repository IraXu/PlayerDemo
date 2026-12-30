<template>
  <div class="weather-sea" aria-hidden="true">
    <svg class="water" viewBox="0 0 640 60" preserveAspectRatio="none" fill="none">
      <path d="M0 20Q80 1 145 16T290 20Q347 3 430 19T640 10V60H0Z" fill="#89c9df" />
      <path d="M0 22Q60 14 166 23T351 22T507 21T640 20V60H0Z" fill="#319bd0" />
      <path d="M0 35Q55 42 120 33T251 35T405 37T528 39T640 32V60H0Z" fill="#0071b9" />
      <path
        d="M27 29h45m13 0h15m41 17h49m12 0h9m49-16h35m-19 21h47m30-8h34m171 3h40m22-19h20"
        stroke="#b8e7f6"
        stroke-width="2"
        stroke-linecap="round"
      />
      <path d="M12 52h41m164-22h14m105 5h26m218 17h33" stroke="white" stroke-width="2" stroke-linecap="round" />
    </svg>
    <svg
      class="sail"
      viewBox="0 0 310 188"
      fill="none"
      stroke="var(--ink)"
      stroke-linejoin="round"
      stroke-linecap="round"
    >
      <WeatherMark :kind="kind" x="34" y="9" width="78" height="78" stroke-width="1.9" />
      <path d="M1 96q12-4 18 4 6-12 20-12m-22 33q7-2 12 3 4-7 13-7M155 36q8 0 12 6 6-8 15-6" stroke-width="2.5" />
      <path d="M93 72q35-7 74-1ZM210 25q41-10 99-2ZM251 91q36-7 70-1Z" fill="white" stroke="none" />
      <ellipse cx="180" cy="174" rx="80" ry="4" fill="#075f9b" stroke="none" />
      <g class="boat" stroke-width="3">
        <path d="m77 116 100-35 102 35-98 29Z" fill="#b7def3" />
        <path d="M202 115c37-21 7-41 28-50 13-6 23 4 17 14" stroke-width="13" />
        <path d="M128 121q-2-29 20-41h41q20 11 19 41" fill="white" />
        <path d="M191 86q17 11 17 35h-21q10-13-5-27Z" fill="var(--ink)" />
        <path
          d="M140 82q28 11 54-1l5 12q-28 10-61 0ZM197 83q17 9 30 2l11 11q-25 11-42-4Z"
          fill="#f5794c"
          stroke-width="2.4"
        />
        <path d="M133 48l-1-27 23 15q10-3 23 0l19-18 2 30c18 30-8 40-32 40s-50-10-34-40Z" fill="var(--ink)" />
        <path d="M129 67q19 0 29-18 3-6 7 1 10 14 36 15c-1 26-69 28-72 2Z" fill="white" stroke="none" />
        <path
          d="M147 66q3-6 7-1m17 0q4-5 7 0m-18 5h5l-2.5 2.5Zm2.5 3q-2 5-7 2m7-2q2 5 7 2m-30-5-18-3m18 7-18 3m68-7 20-4m-20 8 17 3"
          stroke-width="2.2"
        />
        <path d="M77 116l97 23 105-23-46 53H123Z" fill="#fffdf6" />
        <path d="m77 116 107 25 49 28H123Z" fill="#d9eff9" />
        <path d="m123 169 58-68 52 68Z" fill="#fffdf6" />
        <path d="m181 101-5 67h56Z" fill="#b7def3" stroke="none" />
        <path d="m181 101 52 68h-57Z" stroke-width="2" />
        <path
          d="M130 128q-2-17 10-16 10 1 9 19-7 10-19-3Zm69 4q-3-17 9-18 10 0 10 14-5 12-19 4Z"
          fill="white"
          stroke-width="2.5"
        />
      </g>
      <path d="M91 169h38m11 0h10m77 1h35m10 0h8" stroke="white" stroke-width="3" />
    </svg>
  </div>
</template>

<script setup lang="ts">
import type { WeatherIcon } from '../weather'
import WeatherMark from './WeatherMark.vue'
defineProps<{ kind: WeatherIcon }>()
</script>

<style scoped>
.weather-sea,
.water,
.sail {
  position: absolute;
  inset: auto 0 0;
  width: 100%;
  pointer-events: none;
}
.water {
  height: clamp(43px, 10vw, 60px);
}
.sail {
  left: auto;
  right: 1%;
  width: min(48%, 310px);
}
@media (prefers-reduced-motion: no-preference) {
  .boat {
    animation: drift 5s ease-in-out infinite;
    transform-origin: 180px 158px;
  }
  @keyframes drift {
    0%,
    100% {
      transform: rotate(-1.6deg);
    }
    50% {
      transform: translateY(-5px) rotate(1.6deg);
    }
  }
}
</style>
