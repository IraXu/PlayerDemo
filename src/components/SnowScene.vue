<script setup lang="ts">
import { onMounted, onBeforeUnmount, ref } from 'vue'

const emit = defineEmits<{ invite: [target: HTMLElement] }>()
const waving = ref(false)
function invite(event: MouseEvent) {
  waving.value = true
  emit('invite', event.currentTarget as HTMLElement)
}

// Snow density follows the window area. Reuse the same particles on resize.
const count = ref(0)
function resize() {
  count.value = Math.min(116, Math.max(28, Math.round(innerWidth * innerHeight / 12400)))
}
onMounted(() => { resize(); window.addEventListener('resize', resize) })
onBeforeUnmount(() => window.removeEventListener('resize', resize))

const flakes = Array.from({ length: 116 }, (_, i) => {
  const depth = Math.random()
  const crystal = i % 17 === 5
  const size = crystal ? 9 + depth * 5 : 1.8 + depth ** 2 * 5.2
  const fall = 29 - depth * 16 + Math.random() * 6
  return { crystal, style: {
    left: Math.random() * 104 - 2 + '%',
    width: size + 'px',
    height: size + 'px',
    opacity: crystal ? .55 : .44 + depth * .48,
    '--fall': fall + 's',
    '--phase': -Math.random() * fall + 's',
    '--sway': 4 + Math.random() * 5 + 's',
    '--wind': 10 + depth * 28 + 'px',
    '--drift': (Math.random() - .23) * 100 + 'px',
    '--spin': (Math.random() - .5) * 290 + 'deg',
  } }
})

// Fixed clusters leave an open clearing for the cat and snowman.
const groves = [
  [0, 82], [1.4, 57], [2.3, 69], [4, 44], [5, 34], [6, 39],
  [10.4, 36], [11.2, 49], [12.1, 57], [13, 74], [14.1, 43], [14.8, 55], [15.8, 37], [17, 32],
  [28, 21], [28.7, 29], [29.5, 22], [31, 19],
  [58, 21], [59, 28], [60.3, 24], [61, 32], [62.2, 22],
  [84.6, 37], [85.4, 54], [86.4, 46], [87.3, 68], [88.4, 56], [89.4, 39], [90, 36],
  [95, 46], [96, 55], [97, 43], [98, 67], [99.6, 92],
]
</script>

<template>
  <div class="snow-scene">
    <svg aria-hidden="true" width="0" height="0" class="defs">
      <defs>
        <path id="ice-arm" d="M0 0V-10M-3-8 0-5 3-8M-2-4 0-2 2-4"/>
        <g id="ice-star" stroke-linecap="round" fill="none">
          <use v-for="n in 6" :key="n" href="#ice-arm" :transform="`rotate(${60*n})`"/>
        </g>
        <linearGradient id="snow-far" x2="0" y2="1">
          <stop stop-color="#bfd4dd"/><stop offset="1" stop-color="#f9fcff"/>
        </linearGradient>
        <linearGradient id="snow-field" x1=".3" y1="0" x2=".32" y2="1">
          <stop stop-color="#fffefa"/><stop offset=".28" stop-color="#f2f8fb"/>
          <stop offset=".76" stop-color="#dbe9f1"/><stop offset="1" stop-color="#edf5fa"/>
        </linearGradient>
        <linearGradient id="snow-front" x2="0" y2="1">
          <stop stop-color="#fff"/><stop offset="1" stop-color="#e8f2f7"/>
        </linearGradient>
        <radialGradient id="frost-shadow">
          <stop stop-color="#7391a7" stop-opacity=".42"/><stop offset="1" stop-color="#779db6" stop-opacity="0"/>
        </radialGradient>
        <symbol id="frost-fir" viewBox="0 0 48 100">
          <path fill="currentColor" d="M23 0 20 17l-4 7 4-1-9 16 6-2-10 18 7-2-12 20 9-3L0 89l21-5 1 16h4l1-16 21 5-12-20 9 3-12-21 7 3-11-19 7 3-9-16 4 2Z"/>
          <path fill="#f9fcff" opacity=".91" d="M23 0 20 17l-4 7 7-5 8 5-4-8ZM19 25l-8 14 8-4 3 1 4-5 10 7-8-13-5 3ZM16 39 7 55l11-6 4 1 4-6 14 10-10-16-6 3-3 3ZM14 54 2 73l15-7 5 1 5-7 7 7 11 5-13-20-6 4-4 5-2-4ZM12 71 0 89l17-7 5-5 6-4 7 7 13 9-13-19-8-3-5 7-4-4Z"/>
        </symbol>
        <radialGradient id="powder" cx="32%" cy="24%" r="78%">
          <stop stop-color="#fff"/><stop offset=".56" stop-color="#f8fcff"/><stop offset="1" stop-color="#c6dfef"/>
        </radialGradient>
      </defs>
    </svg>
    <div class="flurry" aria-hidden="true">
      <i v-for="({style, crystal}, i) in flakes.slice(0, count)" :key="i" :style="style">
        <svg v-if="crystal" viewBox="-12 -12 24 24">
          <use href="#ice-star" stroke="#9dbacb" stroke-width="1.25"/>
        </svg>
        <span v-else></span>
      </i>
    </div>
    <div class="bank" aria-hidden="true">
      <svg viewBox="0 0 1440 110" preserveAspectRatio="none">
        <path fill="url(#snow-far)" opacity=".52" d="M0 46Q100 61 186 54T370 70Q485 82 638 75T885 68Q984 45 1085 60T1244 47T1440 39V110H0Z"/>
        <path fill="url(#snow-far)" d="M0 55Q80 48 201 69T380 72Q517 62 640 78T921 72T1158 71Q1305 74 1440 42V110H0Z"/>
      </svg>
      <svg class="grove">
        <use v-for="([x,h],i) in groves" :key="x" href="#frost-fir"
          :x="x+'%'" :y="(76 - h*.64)+'%'" :height="h*.74+'%'" :width="h*.4"
          :opacity=".31 + (i%4)*.09" :transform="'translate('+(-h*.2)+' 0)'"/>
      </svg>
      <svg viewBox="0 0 1440 110" preserveAspectRatio="none">
        <path fill="url(#snow-field)" d="M0 57C167 61 193 91 414 80S710 91 891 79Q1016 63 1164 73T1440 62V110H0Z"/>
        <path fill="url(#frost-shadow)" opacity=".55" d="M0 60Q171 89 325 85L0 116Z"/>
        <path fill="url(#snow-front)" d="M0 81Q80 65 189 85T502 98Q653 87 763 99T1068 93Q1230 73 1440 83V110H0Z"/>
        <path fill="url(#snow-field)" d="M0 94Q140 85 303 105T719 108Q922 86 1063 100T1440 87V110H0Z"/>
      </svg>
    </div>
    <svg class="tracks" aria-hidden="true" viewBox="0 0 150 30" fill="#93aec1">
      <g v-for="n in 6" :key="n" :transform="`translate(${n*23-12} ${15-4*Math.sin(n)+(-1)**n*4}) rotate(${82+15*Math.cos(n)})`">
        <path d="M-4 2Q0-5 4 2Q5 5 0 4Q-5 5-4 2"/><ellipse v-for="j in 3" :key="j" :cx="(j-2)*3.3" :cy="j===2?-4:-2.7" rx="1.25" ry="1.55"/>
      </g>
    </svg>
    <button class="snowman" type="button" aria-label="邀请小猫来和雪人玩" title="邀请小猫来和雪人玩" @click="invite">
    <svg aria-hidden="true" viewBox="0 0 100 112" fill="none" stroke-linecap="round" stroke-linejoin="round">
      <defs>
        <linearGradient id="knit" x1="0" y1=".2" x2=".88" y2=".8">
          <stop stop-color="#bad4de"/><stop offset=".64" stop-color="#88abbe"/><stop offset="1" stop-color="#698da6"/>
        </linearGradient>
        <linearGradient id="wool" x2=".2" y2="1">
          <stop stop-color="#f5ceb0"/><stop offset=".65" stop-color="#df997c"/><stop offset="1" stop-color="#c88269"/>
        </linearGradient>
        <radialGradient id="blush">
          <stop stop-color="#f2aa9e"/><stop offset="1" stop-color="#f9b2a3" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <ellipse cx="49" cy="103" rx="50" ry="8" fill="url(#frost-shadow)"/>
      <!-- Snowballs and mittened branches -->
      <path d="M30 82 13 71" stroke="#977f70" stroke-width="2.6"/>
      <g transform="rotate(-35 13 71)">
        <path d="M8 73Q4 60 12 60q5 0 5 8 6-5 4 1l-4 5Z" fill="url(#knit)" stroke="#7899ae"/>
        <rect x="7" y="72" width="12" height="4" rx="2" fill="#c8dee7"/>
      </g>
      <g class="arm" :class="{ waving }" @animationend="waving = false">
        <path d="M71 80 86 65" stroke="#977f70" stroke-width="2.6"/>
        <g transform="rotate(32 86 65)">
          <path d="M81 66q-8-8-5-9 2-1 5 2 0-10 6-10 9 0 5 17Z" fill="url(#knit)" stroke="#7899ae"/>
          <rect x="79" y="63" width="15" height="5" rx="2.5" fill="#c8dee7"/>
          <path d="M87 53v6m-3-3h6" stroke="#f3fafc" stroke-width="1.5"/>
        </g>
      </g>
      <path d="M49 54C15 54 3 101 37 104Q49 106 62 104C95 100 84 54 49 54Z" fill="url(#powder)" stroke="#b1c9d6"/>
      <path d="M24 72Q42 84 74 71L69 65H28Z" fill="#b4cbd9" opacity=".48"/>
      <g fill="#7c96a9" stroke="#6c879a">
        <circle cx="46" cy="84" r="2.4"/><circle cx="46" cy="94" r="2.4"/>
      </g>
      <path d="M57 68Q61 77 60 90L71 89Q74 78 68 68Z" fill="url(#wool)" stroke="#c98d75"/>
      <path d="m61 85 10-1m-9 7v2m4-2v2m4-3v2" stroke="#eac0a3" stroke-width="2"/>
      <path d="M22 62Q45 72 74 61Q80 65 74 73Q48 82 23 73Q17 69 22 62Z" fill="url(#wool)" stroke="#ce937b"/>
      <path d="M24 68Q45 76 73 67" stroke="#ffe3c9" stroke-width="2" stroke-dasharray="2 4"/>
      <!-- The face looks toward the approaching cat. -->
      <g transform="rotate(-5 49 45)">
        <path d="M49 16C9 16 4 67 45 68Q81 70 81 46C81 28 68 16 49 16Z" fill="url(#powder)" stroke="#acc7d6" stroke-width="1.2"/>
        <ellipse cx="29" cy="54" rx="8" ry="5.6" fill="url(#blush)"/>
        <ellipse cx="63" cy="54" rx="8" ry="5.6" fill="url(#blush)"/>
        <g class="eyes" fill="#41566a">
          <ellipse cx="34" cy="47" rx="2.8" ry="3.5"/><ellipse cx="57" cy="47" rx="2.8" ry="3.5"/>
          <g fill="white"><circle cx="33" cy="46" r=".95"/><circle cx="56" cy="46" r=".95"/></g>
        </g>
        <path d="M47 49q4 3 0 5l-8-2q-1-1 1-1Z" fill="#eca25d"/>
        <path d="M42 57q4 4 8 0" stroke="#657785" stroke-width="1.8"/>
        <!-- Soft cat-ear cap with a folded ribbed edge -->
        <path d="M18 34Q17 15 22 7Q24 3 38 14Q49 11 60 14Q75 2 77 9L79 33Z" fill="url(#knit)" stroke="#789eb4" stroke-width="1.4"/>
        <path d="M23 21 25 12 33 18M65 18 73 12 74 21" fill="#f3d7cd"/>
        <path d="M26 26Q46 19 72 26" stroke="#f2f8fc" stroke-width="3.6" stroke-dasharray=".6 6"/>
        <path d="M18 30Q49 21 79 30Q84 32 80 40Q47 33 18 40Q13 35 18 30Z" fill="#b4cfdd" stroke="#829fb4" stroke-width="1.3"/>
        <path d="M21 35Q49 28 77 35" stroke="#87aabd" stroke-width="5.5" stroke-dasharray=".5 4"/>
        <rect x="61" y="29" width="11" height="8" rx="2" fill="#fff0d6" transform="rotate(7 66 33)"/>
        <path d="m64 32 2 2 3-2" stroke="#cd9373" stroke-width="1.5"/>
      </g>
      <path d="M6 105q11-8 23-4 8-3 18 3 15 1 25-5 13-1 21 6" fill="#f5fbff"/>
    </svg>
    </button>
  </div>
</template>

<style scoped>
:global(.page:has(.snow-scene) .stage.live:not(.mini,.pseudo,:fullscreen)){z-index:17}
.snow-scene{position:fixed;inset:0;z-index:16;pointer-events:none;overflow:hidden}
.defs,.bank,.tracks,.snowman,.flurry,i{position:absolute}
.flurry{inset:0;mask-image:linear-gradient(#0009,#000 22%,#000 75%,#0004)}
i{
  top:-20px;
  animation:fall var(--fall) linear var(--phase) infinite;
}
i>*{
  display:block;width:100%;height:100%;
  animation:sway var(--sway) ease-in-out var(--phase) infinite alternate;
}
i span{
  border-radius:50%;
  background:radial-gradient(circle at 42% 35%,white 22%,#ffffffed 36%,#a2c2d7a1 57%,transparent 73%);
}
@keyframes fall{
  to{transform:translate(var(--drift),calc(100dvh + 40px))}
}
@keyframes sway{
  from{transform:translateX(calc(-1 * var(--wind))) rotate(0)}
  to{transform:translateX(var(--wind)) rotate(var(--spin))}
}
.bank{
  bottom:0;width:100%;height:clamp(84px,12vh,124px);left:0;
  background:linear-gradient(transparent 20%,#e5edf34d 51%,#e8f3f9b8 73%,#f5f9fc);
}
.bank svg{position:absolute;inset:0;width:100%;height:100%}
.grove{color:#7194a3}
.tracks{bottom:1px;right:calc(clamp(98px,18vw,250px) + 77px);width:min(135px,34vw);opacity:.48;filter:drop-shadow(0 1px 0 white)}
.snowman{right:clamp(98px,18vw,250px);bottom:calc(14px + env(safe-area-inset-bottom));width:78px;transform-origin:50% 92%}
.snowman{pointer-events:auto;cursor:pointer;background:none;padding:0;border:0;touch-action:manipulation}
.snowman:focus-visible{outline:2px dashed #789eb4;outline-offset:3px;border-radius:50%}
.snowman svg{display:block;width:100%;overflow:visible;transform-origin:50% 92%}
.snowman:active svg{scale:.95}
.eyes{transform-origin:45px 47px;animation:blink 5s infinite}
.arm{transform-origin:71px 80px}
.waving{animation:wave .55s ease-in-out 3}
@keyframes blink{0%,90%,96%,100%{scale:1 1}93%{scale:1 .1}}
@keyframes wave{30%{rotate:-23deg}75%{rotate:12deg}}
.snow-scene:has(~ .snow-visit) .snowman svg{animation:wobble 1.4s .5s ease-in-out 2}
@keyframes wobble{15%{rotate:9deg}35%{rotate:-4deg}55%{rotate:2deg}75%{rotate:0deg}}
@media(max-width:720px){.snowman{width:63px}.bank{height:76px}.grove use:nth-child(3n){display:none}.grove{opacity:.7}.tracks{right:165px}}
@media(prefers-reduced-motion:reduce){i,i>*{animation-play-state:paused}.snowman *{animation:none!important}}
</style>
