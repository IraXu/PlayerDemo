<template>
  <div class="cafe-room">
    <div class="drinks">
      <h2 id="break-title">猫咖<small aria-hidden="true">CAT CAFÉ</small></h2>
      <h3>今日饮单</h3>
      <dl>
        <div><dt>小黄油美式</dt><dd>¥9.9</dd></div>
        <div><dt>苹果C 美式</dt><dd>¥9.9</dd></div>
        <div><dt>香娇拿铁</dt><dd>免费<small>17 特供</small></dd></div>
      </dl>
    </div>

    <svg viewBox="0 0 540 340" fill="none" aria-hidden="true">
      <g class="steam" stroke="#fff" stroke-width="1.55" stroke-linecap="round">
        <path d="M150 253c-7-9 7-13 1-21"/>
        <path d="M159 253c-4-6 5-9 2-15"/>
      </g>
      <!-- 保留猫咪画布的裁切尺寸，让猫爪落在木台的阴影上。 -->
      <foreignObject width="144" height="136" transform="translate(244 140) scale(1.16)">
        <KuroCat :paused="!opened" />
      </foreignObject>
    </svg>
  </div>
</template>

<script setup lang="ts">
import KuroCat from './KuroCat.vue'

defineProps<{ opened: boolean }>()
</script>

<style scoped>
.cafe-room {
  position: relative;
  container-type: inline-size;
  background: #ede3d1 url('../assets/cafe/window.webp') center / cover;
}
.cafe-room svg { display: block; width: 100%; }
.drinks {
  position: absolute;
  left: 6%;
  top: 10%;
  width: 26%;
  white-space: nowrap;
  font-size: clamp(10px, 3.12cqw, 15px);
}
h2 {
  margin: 0;
  font-size: 6.6cqw;
  font-weight: 600;
  line-height: 1;
  letter-spacing: .24em;
}
h2 small {
  display: block;
  font: 500 max(7px, 1.82cqw)/4.2cqw Georgia, serif;
  letter-spacing: .26em;
}
h3 {
  margin: 2.7cqw 0 1.2cqw;
  font-size: 1em;
  font-weight: 600;
  line-height: 1.5;
  letter-spacing: .13em;
}
dl { margin: 0; line-height: 4.6cqw; }
dl div { display: flex; justify-content: space-between; }
dd { margin: 0; text-align: right; }
dd small { display: block; font-size: .9em; color: #774b30; letter-spacing: .05em; }
@container (max-width: 480px) {
  .drinks { left: 4.5%; width: 28%; }
}
@container (max-width: 320px) {
  .drinks { top: 7%; left: 4%; width: 29%; }
}
.steam { opacity: .44; }
@media (prefers-reduced-motion: no-preference) {
  .steam { animation: rise 4.8s ease-in-out infinite; }
}
@keyframes rise {
  0% { opacity: 0; transform: translateY(5px); }
  50% { opacity: .55; }
  100% { opacity: 0; transform: translate(3px, -9px); }
}
</style>
