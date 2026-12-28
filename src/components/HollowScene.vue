<template>
  <svg
    class="hollow-scene"
    :class="{ 'is-delivered': delivered }"
    viewBox="0 0 520 186"
    preserveAspectRatio="xMaxYMid slice"
    fill="none"
    aria-hidden="true"
  >
    <defs>
      <linearGradient :id="id('sky')" x1="0" y1="0" x2="0" y2="186" gradientUnits="userSpaceOnUse">
        <stop stop-color="#17322D" />
        <stop offset=".56" stop-color="#2C4F45" />
        <stop offset="1" stop-color="#507565" />
      </linearGradient>
      <radialGradient :id="id('moon')" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(466 84) rotate(90) scale(42)">
        <stop stop-color="#F8E9BE" stop-opacity=".42" />
        <stop offset=".5" stop-color="#F8E9BE" stop-opacity=".13" />
        <stop offset="1" stop-color="#F8E9BE" stop-opacity="0" />
      </radialGradient>
      <radialGradient :id="id('hollow')" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(398 159) rotate(90) scale(27 26)">
        <stop stop-color="#FFF9DE" />
        <stop offset=".52" stop-color="#FFDF97" />
        <stop offset="1" stop-color="#ECAF5C" />
      </radialGradient>
      <radialGradient :id="id('spill')" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(398 177) rotate(90) scale(13 78)">
        <stop stop-color="#FFD788" stop-opacity=".52" />
        <stop offset="1" stop-color="#FFD788" stop-opacity="0" />
      </radialGradient>
      <linearGradient :id="id('trunk')" x1="370" y1="98" x2="428" y2="181" gradientUnits="userSpaceOnUse">
        <stop stop-color="#8A6247" />
        <stop offset=".55" stop-color="#75543D" />
        <stop offset="1" stop-color="#5E4232" />
      </linearGradient>
    </defs>

    <rect width="520" height="186" :fill="`url(#${id('sky')})`" />

    <!-- 月亮与星星 -->
    <circle cx="466" cy="84" r="42" :fill="`url(#${id('moon')})`" />
    <circle cx="466" cy="84" r="11.5" fill="#F8EDD0" />
    <circle cx="462.4" cy="80.4" r="2.4" fill="#E7D8B3" opacity=".55" />
    <circle cx="470" cy="87" r="1.7" fill="#E7D8B3" opacity=".5" />
    <circle cx="464" cy="88.5" r="1.1" fill="#E7D8B3" opacity=".45" />

    <g fill="#F8EDD2">
      <circle cx="322" cy="18" r="1.3" opacity=".75" />
      <circle cx="342" cy="38" r="1" opacity=".55" />
      <circle cx="416" cy="12" r="1.2" opacity=".7" />
      <circle cx="452" cy="31" r="1" opacity=".6" />
      <circle cx="500" cy="56" r="1.1" opacity=".55" />
      <circle cx="506" cy="112" r="1.3" opacity=".6" />
      <circle cx="480" cy="148" r="1.1" opacity=".45" />
      <path class="twinkle t1" d="m353 12 1.5 4.3 4.3 1.5-4.3 1.5-1.5 4.3-1.5-4.3-4.3-1.5 4.3-1.5Z" opacity=".85" />
      <path class="twinkle t2" d="m456 38 1.2 3.4 3.4 1.2-3.4 1.2-1.2 3.4-1.2-3.4-3.4-1.2 3.4-1.2Z" opacity=".75" />
    </g>

    <!-- 远处的雪丘与冷杉 -->
    <path d="M0 150c70-18 144-12 212-2s126 0 186-11 84-11 122-2v51H0Z" fill="#3B6055" />

    <g class="far-firs">
      <path d="M486 122 474 142h24Z" fill="#2F564B" />
      <path d="M486 134 470 154h32Z" fill="#294E44" />
      <path d="M486 146 468 164h36Z" fill="#24473E" />
      <path d="M486 122 479 134c4 2 10 2 14 0Z" fill="#EEF3EB" />
      <path d="M486 134 475 148c6 3 16 3 22 0Z" fill="#E4EDE4" opacity=".9" />
      <path d="M505 140 496 154h18Z" fill="#2A4F45" />
      <path d="M505 150 493 166h24Z" fill="#25483F" />
      <path d="M505 140 499 150c4 2 8 2 12 0Z" fill="#EEF3EB" />
    </g>

    <path d="M0 166c84-16 166-10 246-3s180-2 274-14v37H0Z" fill="#DCE8DE" />
    <path d="M0 176c100-10 196-5 292 1s156 0 228-8v17H0Z" fill="#F6F5EB" />

    <!-- 树干与积雪枝桠 -->
    <path
      d="M358 181C360 154 363 128 368 110 373 98 383 92 398 92s25 6 30 18c5 18 8 44 10 71Z"
      :fill="`url(#${id('trunk')})`"
      stroke="#5A3F2F"
      stroke-width="1.8"
      stroke-linejoin="round"
    />
    <path d="M421 114c12-4 22-3 31 4" stroke="#6E4E3A" stroke-width="5" stroke-linecap="round" />
    <path d="M451 116c-8-6-18-7-29-3" stroke="#F2F5EC" stroke-width="4" stroke-linecap="round" />

    <!-- 蓬松的树冠与积雪 -->
    <g class="tree-crown">
      <circle cx="378" cy="98" r="19" fill="#2A5245" stroke="#234439" stroke-width="1.4" />
      <circle cx="420" cy="97" r="19" fill="#285044" stroke="#234439" stroke-width="1.4" />
      <circle cx="364" cy="77" r="24" fill="#305B4C" stroke="#234439" stroke-width="1.4" />
      <circle cx="433" cy="75" r="23" fill="#2D5749" stroke="#234439" stroke-width="1.4" />
      <circle cx="398" cy="82" r="25" fill="#356350" stroke="#234439" stroke-width="1.4" />
      <circle cx="398" cy="47" r="27" fill="#3A6955" stroke="#234439" stroke-width="1.4" />

      <path d="M384 67c3-5 8-8 14-9" stroke="#4F8069" stroke-width="2.4" stroke-linecap="round" opacity=".65" />
      <path d="M412 91c4-2 8-2 12 0" stroke="#4A7A64" stroke-width="2.2" stroke-linecap="round" opacity=".55" />

      <path
        d="M374 44c-1-13 10-24 24-24s25 11 24 24c-4 4-9 4-13 1-4 4-11 4-15 0-5 4-13 4-18 0-1 0-1-1-2-1Z"
        fill="#F4F6EE"
        stroke="#D9E4DB"
        stroke-width="1.3"
        stroke-linejoin="round"
      />
      <path d="M345 70c2-11 10-18 20-18 0 7-5 13-12 16-3 1-5 2-8 2Z" fill="#F1F5ED" />
      <path d="M452 70c-1-11-9-18-18-18-1 7 4 13 11 16 3 1 5 2 7 2Z" fill="#EFF4EC" opacity=".95" />
    </g>

    <path d="M383 118c-2 16-3 34-1 51M413 116c1 17 2 35 1 53" stroke="#5A3F2F" stroke-width="1.3" stroke-linecap="round" opacity=".4" />
    <ellipse cx="408" cy="110" rx="3.2" ry="4" fill="#5A3F2F" opacity=".3" />
    <path
      d="M398 121c-3-1.9-4-3.6-2.8-4.8.9-.7 2-.3 2.8.6.8-.9 1.9-1.3 2.8-.6 1.2 1.2.2 2.9-2.8 4.8Z"
      fill="#DDBE91"
      opacity=".8"
    />

    <!-- 树洞 -->
    <path d="M372 176v-34c0-23 52-23 52 0v34Z" fill="#422E23" stroke="#5A3F2F" stroke-width="2" stroke-linejoin="round" />
    <path class="hollow-core" d="M379 174v-30c0-17 38-17 38 0v30Z" :fill="`url(#${id('hollow')})`" />
    <ellipse cx="398" cy="169" rx="13" ry="3.5" fill="#FFF3C8" opacity=".8" />

    <g transform="translate(398 160) rotate(-6)">
      <g v-if="!delivered" class="hollow-letter">
        <rect x="-10.5" y="-7.2" width="21" height="14" rx="2.4" fill="#FFF9EA" stroke="#B68B53" stroke-width="1.2" />
        <path d="m-8.8-5.6 8.8 7 8.8-7" stroke="#B68B53" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round" />
        <path
          d="M0 6c-3.2-2-4.4-3.7-3-5 .9-.7 2.1-.4 3 .6.9-1 2.1-1.3 3-.6 1.4 1.3.2 3-3 5Z"
          fill="#CE7C62"
        />
      </g>
    </g>
    <g v-if="delivered" transform="translate(398 158) scale(.92)">
      <path
        class="hollow-heart-inside"
        d="M0 9c-9-5.8-12.4-11-8.2-14.6 2.8-2.1 6-1 8.2 1.8 2.2-2.8 5.4-3.9 8.2-1.8C12.4-2 9 3.2 0 9Z"
        fill="#D47C5F"
        stroke="#FFF3D2"
        stroke-width="1.4"
      />
    </g>

    <!-- 树根处的积雪与暖光 -->
    <path d="M350 183c9-5 26-7 48-7s39 2 48 7Z" fill="#F5F4EA" />
    <ellipse cx="398" cy="177" rx="78" ry="12" :fill="`url(#${id('spill')})`" />

    <!-- 坐在雪地里的小猫：与站内打工猫同一套造型 -->
    <g transform="translate(281 92.5) scale(0.86)">
      <g class="scene-cat">
        <AnimalArtwork :animal="animal" blue-scarf>
          <template #face-details>
            <g
              v-if="delivered"
              class="scene-happy-eyes"
              fill="none"
              stroke="#596F80"
              stroke-width="2.1"
              stroke-linecap="round"
            >
              <path d="M33.2 47.6Q37 42.2 40.8 47.6" />
              <path d="M59.2 47.6Q63 42.2 66.8 47.6" />
            </g>
          </template>
        </AnimalArtwork>
      </g>
    </g>

    <!-- 树洞收下心事时飘起的小爱心 -->
    <g v-if="delivered" class="hollow-hearts" fill="#F7C7A6">
      <g transform="translate(370 102) scale(.44)">
        <path class="heart h1" d="M0 7C-8-1-10-7-6.2-9.2c2-1.1 4.6-.4 6.2 1.8 1.6-2.2 4.2-2.9 6.2-1.8C10-7 8-1 0 7Z" />
      </g>
      <g transform="translate(436 96) scale(.36)">
        <path class="heart h2" d="M0 7C-8-1-10-7-6.2-9.2c2-1.1 4.6-.4 6.2 1.8 1.6-2.2 4.2-2.9 6.2-1.8C10-7 8-1 0 7Z" fill="#F2B49B" />
      </g>
      <g transform="translate(396 70) scale(.3)">
        <path class="heart h3" d="M0 7C-8-1-10-7-6.2-9.2c2-1.1 4.6-.4 6.2 1.8 1.6-2.2 4.2-2.9 6.2-1.8C10-7 8-1 0 7Z" fill="#F6D2B4" />
      </g>
    </g>

    <!-- 飘雪 -->
    <g class="snow" fill="#F9F8F0">
      <circle class="s1" cx="332" cy="20" r="1.7" />
      <circle class="s2" cx="452" cy="110" r="1.4" />
      <circle class="s3" cx="428" cy="40" r="1.1" />
      <circle class="s4" cx="342" cy="118" r="1.2" />
      <circle class="s5" cx="486" cy="48" r="1.6" />
      <circle class="s6" cx="306" cy="74" r="1.1" />
      <circle class="s7" cx="470" cy="140" r="1.2" />
      <circle class="s8" cx="372" cy="56" r="1" />
    </g>
  </svg>
</template>

<script setup lang="ts">
import { useId } from 'vue'
import AnimalArtwork from './AnimalArtwork.vue'

withDefaults(defineProps<{ delivered?: boolean; animal?: 'cat' | 'bear' }>(), {
  delivered: false,
  animal: 'cat',
})
const uid = useId()
const id = (name: string) => `${uid}-${name}`
</script>

<style scoped>
.hollow-scene {
  display: block;
  width: 100%;
  height: 100%;
}
@media (prefers-reduced-motion: no-preference) {
  .snow circle {
    animation: hollowSnow 8s linear infinite;
  }
  .s1 { animation-delay: -1s; animation-duration: 8.6s; }
  .s2 { animation-delay: -4.6s; animation-duration: 9.4s; }
  .s3 { animation-delay: -2.4s; animation-duration: 7.4s; }
  .s4 { animation-delay: -6.2s; animation-duration: 10s; }
  .s5 { animation-delay: -3.5s; animation-duration: 9s; }
  .s6 { animation-delay: -7.4s; animation-duration: 8.2s; }
  .s7 { animation-delay: -5.2s; animation-duration: 9.8s; }
  .s8 { animation-delay: -3s; animation-duration: 7.8s; }

  .twinkle {
    transform-box: fill-box;
    transform-origin: center;
    animation: starTwinkle 3.8s ease-in-out infinite;
  }
  .t2 { animation-delay: -1.6s; }

  .scene-cat :deep(.companion-eye) {
    transform-box: fill-box;
    transform-origin: center;
    animation: catBlink 6.2s ease infinite;
  }
  .is-delivered .scene-cat :deep(.companion-eye) {
    opacity: 0;
    animation: none;
  }
  .scene-cat :deep(.companion-tail) {
    transform-box: fill-box;
    transform-origin: 0% 50%;
    animation: tailFlick 5.2s ease-in-out infinite;
  }
  .hollow-letter {
    transform-box: fill-box;
    transform-origin: center;
    animation: letterSway 3.6s ease-in-out infinite;
  }
  .hollow-core {
    animation: coreBreathe 3.2s ease-in-out infinite;
  }
  .is-delivered .hollow-core {
    animation: coreBreathe 2.8s ease-in-out infinite;
  }
  .is-delivered .hollow-heart-inside {
    transform-box: fill-box;
    transform-origin: center;
    animation: heartBeat 1.8s ease-in-out infinite;
  }
  .is-delivered .scene-cat {
    transform-box: fill-box;
    transform-origin: 50% 100%;
    animation: catJoy 2.6s ease-in-out infinite;
  }
  .is-delivered .hollow-hearts .heart {
    animation: heartFloat 3.2s ease-in-out infinite;
  }
  .is-delivered .hollow-hearts .h2 { animation-delay: -1s; }
  .is-delivered .hollow-hearts .h3 { animation-delay: -2s; }
}
@keyframes hollowSnow {
  0% { transform: translate3d(0, -14px, 0); opacity: 0; }
  14% { opacity: .85; }
  82% { opacity: .65; }
  100% { transform: translate3d(-16px, 152px, 0); opacity: 0; }
}
@keyframes starTwinkle {
  0%, 100% { opacity: .3; transform: scale(.82); }
  50% { opacity: .95; transform: scale(1.08); }
}
@keyframes catBlink {
  0%, 89%, 95%, 100% { transform: scaleY(1); }
  92% { transform: scaleY(.1); }
}
@keyframes tailFlick {
  0%, 100% { transform: rotate(0deg); }
  50% { transform: rotate(-5deg); }
}
@keyframes letterSway {
  0%, 100% { transform: translateY(0) rotate(0deg); }
  50% { transform: translateY(-1.6px) rotate(2.5deg); }
}
@keyframes coreBreathe {
  50% { opacity: .84; }
}
@keyframes heartBeat {
  50% { transform: scale(1.08); }
}
@keyframes catJoy {
  50% { transform: translateY(-1.5px); }
}
@keyframes heartFloat {
  0%, 100% { opacity: .22; transform: translateY(4px); }
  50% { opacity: 1; transform: translateY(-5px); }
}
</style>
