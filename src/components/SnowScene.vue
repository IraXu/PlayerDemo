<script setup lang="ts">
import { onMounted, onBeforeUnmount, ref } from 'vue'

const emit = defineEmits<{ invite: [target: HTMLElement] }>()
const waving = ref(false)
function invite(event: MouseEvent) {
  waving.value = true
  emit('invite', event.currentTarget as HTMLElement)
}

const count = ref(0)
function resize() {
  count.value = Math.min(160, Math.max(48, Math.round(innerWidth * innerHeight / 8900)))
}
onMounted(() => { resize(); window.addEventListener('resize', resize) })
onBeforeUnmount(() => window.removeEventListener('resize', resize))

const flakes = Array.from({ length: 160 }, (_, i) => {
  const crystal = i % 6 === 0
  const size = crystal ? 12 + Math.random() * 9 : 2 + Math.random() * 4
  const duration = (crystal ? 10 : 7) + Math.random() * 9
  return { crystal, style: {
    left: Math.random() * 100 + '%', width: size + 'px', height: size + 'px',
    opacity: crystal ? .8 : .45 + Math.random() * .45,
    animationDuration: duration + 's', animationDelay: -duration * Math.random() + 's',
    '--wind': (Math.random() - .5) * 92 + 'px', '--spin': (Math.random() - .5) * 540 + 'deg',
  } }
})
</script>

<template>
  <div class="snow-scene">
    <svg width="0" height="0" class="defs">
      <defs>
        <path id="ice-arm" d="M0 0V-10M-3-7 0-4 3-7"/>
        <g id="ice-star" stroke-linecap="round" fill="none">
          <use v-for="n in 6" :key="n" href="#ice-arm" :transform="`rotate(${60*n})`"/>
        </g>
        <linearGradient id="drift" x2="0" y2="1">
          <stop stop-color="#fff"/><stop offset=".24" stop-color="#f3fbff"/><stop offset="1" stop-color="#b9d5e8"/>
        </linearGradient>
        <radialGradient id="powder" cx="32%" cy="24%" r="78%">
          <stop stop-color="#fff"/><stop offset=".56" stop-color="#f8fcff"/><stop offset="1" stop-color="#c6dfef"/>
        </radialGradient>
      </defs>
    </svg>
    <i v-for="({style, crystal}, i) in flakes.slice(0, count)" :key="i" :style="style" :class="{ crystal }">
      <svg v-if="crystal" viewBox="-12 -12 24 24">
        <use href="#ice-star" stroke="#7aaacb" stroke-width="2.6"/>
        <use href="#ice-star" stroke="white" stroke-width="1.15"/>
      </svg>
    </i>
    <svg class="bank" viewBox="0 0 1000 64" preserveAspectRatio="none">
      <path fill="url(#drift)" stroke="#b2cfdf" d="M-2 12Q26 4 58 16T128 26C182 12 200 39 272 29S360 15 414 26S512 38 559 28Q603 18 636 24C697 35 744 10 810 18S877 31 923 16Q962 2 1002 11V66H-2Z"/>
      <path fill="#a8cbe2" opacity=".45" d="M0 19Q41 13 83 29T201 34Q140 54 0 46ZM574 32Q611 22 665 34T790 27Q730 54 574 32M870 30Q977 5 1000 17V42Z"/>
      <path fill="url(#drift)" stroke="#fff" stroke-width="3" d="M-2 30C60 45 94 24 148 31S222 46 291 38S383 27 444 36Q523 49 595 37T722 36C803 49 853 21 909 30S982 31 1002 27V68H-2Z"/>
      <path fill="#f7fcff" d="M0 43Q38 32 92 44T215 49Q271 39 313 47T420 52C498 40 548 57 590 50S687 41 747 48S845 53 907 41Q954 34 1000 43V65H0Z"/>
      <path fill="#d5e9f4" d="M0 49Q38 42 100 52T238 53Q172 71 0 59ZM345 60Q392 57 466 51T578 55Q524 51 441 61ZM804 56Q892 40 947 46T1000 47V59Q951 45 804 56"/>
    </svg>
    <svg class="tracks" viewBox="0 0 150 30" fill="#9dbfd5">
      <g v-for="n in 6" :key="n" :transform="`translate(${n*23-12} ${19-5*Math.sin(n)+(-1)**n*4}) rotate(${82+15*Math.cos(n)})`">
        <path d="M-4 2Q0-5 4 2Q5 5 0 4Q-5 5-4 2"/><ellipse v-for="j in 3" :key="j" :cx="(j-2)*3.3" :cy="j===2?-4:-2.7" rx="1.25" ry="1.55"/>
      </g>
    </svg>
    <button class="snowman" type="button" aria-label="邀请小猫来和雪人玩" title="邀请小猫来和雪人玩" @click="invite">
    <svg aria-hidden="true" viewBox="0 0 100 112" fill="none" stroke-linecap="round" stroke-linejoin="round">
      <ellipse cx="51" cy="103" rx="39" ry="5" fill="#97bdd5" opacity=".5"/>
      <path stroke="#906e56" stroke-width="3" d="M31 80 10 63M15 67 15 58"/>
      <path class="arm" :class="{ waving }" @animationend="waving = false" stroke="#906e56" stroke-width="3" d="M70 77 91 56M85 62 94 61"/>
      <path fill="url(#powder)" stroke="#94b8ce" stroke-width="1.6" d="M50 54C19 54 8 103 43 104C80 109 88 90 75 69Q67 54 50 54Z"/>
      <g fill="#526970"><circle cx="46" cy="78" r="2.6"/><circle cx="46" cy="90" r="2.6"/></g>
      <path fill="#bd4e4c" stroke="#a54946" stroke-width="1.5" d="M58 62Q72 64 74 84L64 87Q64 73 54 69Z"/>
      <path stroke="#f8cf98" stroke-width="3" d="m65 80 8-2"/>
      <path fill="url(#powder)" stroke="#94b8ce" stroke-width="1.6" d="M49 19C18 19 14 64 48 64C84 64 81 19 49 19Z"/>
      <path fill="#db6659" stroke="#ad4e4a" stroke-width="1.5" d="M28 56Q43 64 69 55Q76 59 70 66Q49 74 28 66Q23 62 28 56Z"/>
      <path stroke="#f8b093" stroke-width="2" d="M31 60Q45 66 64 60"/>
      <g fill="#f2a59c" opacity=".78"><ellipse cx="32" cy="49" rx="4.7" ry="2.7"/><ellipse cx="60" cy="48" rx="5" ry="2.8"/></g>
      <g class="eyes" fill="#384f5c"><circle cx="35" cy="42" r="2.3"/><circle cx="55" cy="41" r="2.3"/></g>
      <path d="M41 52Q45 56 50 51" stroke="#536976" stroke-width="1.8"/>
      <path d="M46 44Q51 49 45 49L34 47Z" fill="#ed944d" stroke="#d57940"/>
      <g transform="rotate(-9 47 30)">
        <path d="M25 29Q27 6 50 9Q67 8 71 30Z" fill="#477e76" stroke="#36645f" stroke-width="1.6"/>
        <path d="M33 24Q35 16 41 13M44 23 48 13M57 23 55 14M65 24 61 17" stroke="#78a89a" stroke-width="2.4"/>
        <rect x="22" y="24" width="51" height="10" rx="5" fill="#699c8b" stroke="#396d64" stroke-width="1.6"/>
        <path d="M28 27H65" stroke="#98bdab" stroke-width="1.6"/>
        <circle cx="53" cy="8" r="7" fill="#fff9e9" stroke="#b4caca" stroke-width="1.5"/>
      </g>
      <path d="M6 105Q15 96 27 101Q34 95 46 103Q58 105 67 100Q81 92 96 104" fill="#f7fcff" stroke="#c6dfea" stroke-width="1.4"/>
    </svg>
    </button>
  </div>
</template>

<style scoped>
.snow-scene{position:fixed;inset:0;z-index:16;pointer-events:none;overflow:hidden}
.defs,.bank,.tracks,.snowman,i{position:absolute}
i{top:-24px;border-radius:50%;background:white;box-shadow:0 1px 3px #659fc799,inset 0 -1px 1px #98c6e5;animation:fall linear infinite}
.crystal{background:none;box-shadow:none}
.crystal svg{display:block;width:100%}
@keyframes fall{
  0%{transform:translate(0,0)}
  28%{transform:translate(var(--wind),28dvh) rotate(calc(var(--spin)*.28))}
  62%{transform:translate(calc(var(--wind)*-.45),62dvh) rotate(calc(var(--spin)*.62))}
  100%{transform:translate(var(--wind),calc(100dvh + 24px)) rotate(var(--spin))}
}
.bank{bottom:0;width:100%;height:clamp(48px,7vh,68px);left:0}
.tracks{bottom:2px;right:calc(clamp(98px,18vw,250px) + 77px);width:min(150px,34vw);opacity:.73}
.snowman{right:clamp(98px,18vw,250px);bottom:calc(14px + env(safe-area-inset-bottom));width:78px;transform-origin:50% 92%}
.snowman{pointer-events:auto;cursor:pointer;background:none;padding:0;border:0;touch-action:manipulation}
.snowman:focus-visible{outline:2px dashed #477e76;outline-offset:3px;border-radius:50%}
.snowman svg{display:block;width:100%;overflow:visible;transform-origin:50% 92%}
.snowman:active svg{scale:.95}
.eyes{transform-origin:45px 41.5px;animation:blink 5s infinite}
.arm{transform-origin:70px 77px}
.waving{animation:wave .55s ease-in-out 3}
@keyframes blink{0%,90%,96%,100%{scale:1 1}93%{scale:1 .1}}
@keyframes wave{30%{rotate:-36deg}75%{rotate:12deg}}
.snow-scene:has(~ .snow-visit) .snowman svg{animation:wobble 1.4s .5s ease-in-out 2}
@keyframes wobble{15%{rotate:9deg}35%{rotate:-4deg}55%{rotate:2deg}75%{rotate:0deg}}
@media(max-width:720px){.snowman{width:63px}.bank{height:46px}.tracks{right:165px}}
@media(prefers-reduced-motion:reduce){i{animation-play-state:paused}.snowman *{animation:none!important}}
</style>
