<template>
  <div class="cafe-room">
    <CafeWindow />
    <div class="worktop" aria-hidden="true"></div>
    <div class="drinks">
      <h2 id="break-title">猫咖<small aria-hidden="true">CAT CAFÉ</small></h2>
      <h3>今日饮单</h3>
      <dl>
        <div><dt>小黄油美式</dt><dd>¥9.9</dd></div>
        <div><dt>苹果C 美式</dt><dd>¥9.9</dd></div>
        <div><dt>香娇拿铁</dt><dd>免费<small>17 特供</small></dd></div>
      </dl>
    </div>

    <svg class="counter" viewBox="0 0 540 340" fill="none" aria-hidden="true">
      <defs>
        <radialGradient id="cafe-shadow">
          <stop stop-color="#382114" stop-opacity=".68"/>
          <stop offset="1" stop-color="#533219" stop-opacity="0"/>
        </radialGradient>
        <linearGradient id="cafe-china">
          <stop stop-color="#edcfac"/>
          <stop offset=".18" stop-color="#ae8867"/>
          <stop offset=".6" stop-color="#ebd5b9"/>
          <stop offset=".95" stop-color="#fffceb"/>
          <stop offset="1" stop-color="#e0c3a0"/>
        </linearGradient>
      </defs>
      <g class="leaf-shadows">
        <use href="#cafe-sprig" transform="translate(192 4) rotate(-23) scale(1.05)"/>
        <use href="#cafe-sprig" transform="translate(52 -4) rotate(-15) scale(1.05)"/>
        <use href="#cafe-sprig" transform="translate(554 296) rotate(-12) scale(1.05)"/>
      </g>
      <g fill="url(#cafe-shadow)">
        <ellipse cx="227" cy="312" rx="114" ry="15" transform="rotate(-9 227 312)"/>
        <ellipse cx="310" cy="299" rx="57" ry="10"/>
        <ellipse cx="104" cy="306" rx="100" ry="14" transform="rotate(-9 104 306)"/>
        <ellipse cx="142" cy="302" rx="53" ry="12"/>
      </g>
      <g transform="translate(145 261)">
        <ellipse cy="37" rx="47" ry="11" fill="url(#cafe-china)" stroke="#fff7df" stroke-width="3"/>
        <ellipse cy="37" rx="33" ry="8" fill="url(#cafe-shadow)"/>
        <path stroke="#b89975" stroke-width="5" d="M-25 7c-24-9-17 16 6 18"/>
        <path stroke="#fffae8" stroke-width="3" d="M-25 6c-24-10-17 14 6 18"/>
        <path fill="url(#cafe-china)" stroke="#bd9b73" stroke-width=".7" d="M-30 2q2 21 12 28v5q18 5 36 0v-5Q28 23 30 2Z"/>
        <path stroke="#a27752" d="M-18 31q17 5 36 0"/>
        <ellipse cy="2" rx="29" ry="7.5" fill="#b4652c" stroke="#fffbe9" stroke-width="2.5"/>
        <ellipse cy="2" rx="22" ry="5.6" fill="#d78a48" stroke="#ffcc89"/>
        <path fill="#fff5dc" d="M0 7Q-8 3-13 2C-20-2-4-4 0 0 5-4 21-1 13 2Q5 4 0 7"/>
        <path stroke="#fff5dc" d="M-14-1Q-28 2 0 7 28 2 14-1"/>
        <path class="steam" stroke="#fff" stroke-width="1.7" stroke-linecap="round" d="M-4-10c-9-11 9-16 0-27m10 27c-5-7 6-10 2-17"/>
      </g>
    </svg>
    <KuroCat class="keeper" :paused="!opened" />
  </div>
</template>

<script setup lang="ts">
import CafeWindow from './CafeWindow.vue'
import KuroCat from './KuroCat.vue'

defineProps<{ opened: boolean }>()
</script>

<style scoped>
.cafe-room {
  position: relative;
  container-type: inline-size;
  background:
    repeating-linear-gradient(90deg, transparent 0 1px, #70471e17 2px, transparent 3px 4px),
    linear-gradient(90deg, #c59c70 36%, #996a45 37%, #edc591 39%, #8e603c 40%, #ac8058 94%, #ffd698 94.5%, #906342 95%, #684529 100%);
}
.cafe-room::before {
  content: '';
  position: absolute;
  inset: 0 64% 27% 0;
  background:
    radial-gradient(ellipse at 80% 6%, #917c4530, transparent 26%),
    linear-gradient(144deg, #77563125 12%, transparent 31%, #fffcf0ba 35% 64%, transparent 68%),
    linear-gradient(90deg, #f5ebd8, #fff8e9 90%, #e8d2b2);
  box-shadow: inset -.4cqw 0 .45cqw #6b421e47, .55cqw 0 1cqw #542e195e;
}
.counter { position: relative; display: block; width: 100%; pointer-events: none; }
/* 在 540 × 340 的场景里把猫爪对齐台面的影子，画布独立于 SVG。 */
.keeper {
  position: absolute;
  left: calc(244 / 540 * 100%);
  top: calc(140 / 340 * 100%);
  width: calc(144 * 1.16 / 540 * 100%);
  aspect-ratio: 144 / 136;
}
.worktop {
  position: absolute;
  inset: 73% 0 0;
  background:
    linear-gradient(154deg, #5033245c 28%, transparent 30% 68%, #70402145 70% 73%, transparent 75%),
    radial-gradient(ellipse at 84% -10%, #fffcdca8, transparent 53%),
    repeating-linear-gradient(178deg, transparent 0 3px, #ffecc72e 4px, transparent 5px 7px),
    repeating-linear-gradient(181deg, transparent 0 1px, #98512910 2px, transparent 3px),
    linear-gradient(100deg, #b88d65, #ebc491 46%, #ffe1af 73%, #daa775);
  border-top: 1px solid #fff3d4;
  box-shadow: inset 0 1cqw 1cqw -.8cqw #5f341e6b;
}
.worktop::after {
  content: '';
  position: absolute;
  inset: 88% 0 0;
  background: linear-gradient(#fbe0b8 10%, #a3744f 25%, #704729 86%, #ab7a55);
}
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
  display: flex;
  align-items: center;
  gap: .75em;
  font-weight: 600;
  line-height: 1.5;
  letter-spacing: .13em;
}
h3::after { content: ''; flex: 1; height: 1px; background: #aa856757; }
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
.leaf-shadows { opacity: .32; filter: blur(4px); }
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
