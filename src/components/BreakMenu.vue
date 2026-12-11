<template>
  <aside id="breaks" class="break-menu" :hidden="immersive" aria-label="猫咖">
    <button ref="trigger" class="break-trigger" type="button" title="猫咖 · 来坐一会儿" aria-label="猫咖 · 来坐一会儿" aria-haspopup="dialog" :aria-expanded="opened" aria-controls="break-sheet" popovertarget="break-sheet" popovertargetaction="toggle">
      <WinterCafeArtwork compact />
      <i v-if="searching && !found" class="trigger-dot" aria-label="找猫中"></i>
    </button>

    <section id="break-sheet" ref="sheet" popover="auto" role="dialog" class="break-sheet" aria-labelledby="break-title" @toggle="onToggle">
      <header class="cafe-fascia">
        <span class="fascia-mark" aria-hidden="true"><svg viewBox="0 0 24 24" fill="currentColor"><ellipse cx="7" cy="9" rx="2.2" ry="2.6"/><ellipse cx="12" cy="7.4" rx="2.2" ry="2.7"/><ellipse cx="17" cy="9" rx="2.2" ry="2.6"/><path d="M12 11.6c3 0 5.4 2.4 5.4 4.6 0 2-2.4 3.4-5.4 3.4s-5.4-1.4-5.4-3.4c0-2.2 2.4-4.6 5.4-4.6Z"/></svg></span>
        <div class="fascia-text"><span>A LITTLE CAT CAFÉ</span><h2 id="break-title">猫咖</h2></div>
        <span class="fascia-hours">ALL DAY<br>SLOW HOURS</span>
      </header>
      <button class="sheet-close" type="button" aria-label="关闭猫咖" autofocus @click="closeMenu"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><path d="m7 7 10 10M17 7 7 17"/></svg></button>

      <div class="cafe-scene">
        <svg class="scene-art" viewBox="0 0 360 360" fill="none" aria-hidden="true">
          <defs>
            <linearGradient :id="nightId" x1="234" y1="40" x2="234" y2="220" gradientUnits="userSpaceOnUse"><stop stop-color="#3F5A5C"/><stop offset="1" stop-color="#8CA396"/></linearGradient>
            <clipPath :id="winId"><path d="M180 218V102a54 54 0 0 1 108 0v116Z"/></clipPath>
            <pattern :id="wallId" width="18" height="18" patternUnits="userSpaceOnUse"><rect width="18" height="18" fill="#F4ECDB"/><rect width="2.2" height="18" fill="#EFE3CB"/></pattern>
          </defs>
          <rect width="360" height="360" :fill="`url(#${wallId})`"/>

          <!-- 橱窗 -->
          <path d="M170 218V100a64 64 0 0 1 128 0v118Z" fill="#C4B594"/>
          <path d="M180 218V102a54 54 0 0 1 108 0v116Z" :fill="`url(#${nightId})`"/>
          <g :clip-path="`url(#${winId})`">
            <circle cx="266" cy="64" r="11" fill="#F9E7B0"/>
            <path d="M176 202q32-20 66-8t46-2v26h-112Z" fill="#D9E3D5"/>
            <g fill="#FFFFFF" class="scene-snow"><circle cx="196" cy="70" r="1.4"/><circle cx="222" cy="96" r="1.1"/><circle cx="252" cy="120" r="1.3"/><circle cx="276" cy="88" r="1"/><circle cx="206" cy="130" r="1.2"/><circle cx="284" cy="146" r="1.4"/></g>
            <ellipse cx="231" cy="216" rx="38" ry="4" fill="#B7A37F" opacity=".45"/>
            <CafeKeeperArtwork transform="translate(166 95.5) scale(1.25)"/>
            <path d="M196 40h26l-56 180h-18Z" fill="#FFFFFF" opacity=".045"/>
            <path d="M238 38h9l-52 182h-8Z" fill="#FFFFFF" opacity=".07"/>
          </g>
          <path d="M170 218h128" stroke="#B8A98A" stroke-width="2"/>
          <rect x="167" y="218" width="134" height="6" rx="3" fill="#C9A57B"/>

          <!-- 左侧小相框 + 搁板 -->
          <rect x="32" y="92" width="40" height="32" rx="2" fill="#FBF6E7" stroke="#B8A98A"/>
          <g fill="#C9A57B"><ellipse cx="52" cy="112" rx="6" ry="5"/><circle cx="44" cy="104" r="2.2"/><circle cx="49" cy="101" r="2.2"/><circle cx="55" cy="101" r="2.2"/><circle cx="60" cy="104" r="2.2"/></g>
          <rect x="18" y="152" width="124" height="6" rx="3" fill="#C9A57B"/>
          <path d="M30 158v10M130 158v10" stroke="#A98A63" stroke-width="2"/>
          <rect x="34" y="130" width="20" height="22" rx="3" fill="#E9E2D2" stroke="#B8A98A"/>
          <rect x="38" y="126" width="12" height="5" rx="2" fill="#C9A57B"/>
          <rect x="64" y="134" width="16" height="18" rx="3" fill="#DCE6DA" stroke="#A9B49D"/>
          <path d="M96 138h14v9q0 5-7 5t-7-5Z" fill="#FBF6E7" stroke="#B8A98A"/>

          <!-- 右侧垂吊绿植 -->
          <path d="M336 58v12" stroke="#A98A63"/>
          <path d="M324 70h24l-3 11h-18Z" fill="#D9B98C" stroke="#A98A63"/>
          <path d="M329 81q-4 11 1 18M336 81q0 13 0 20M343 81q4 10-1 15" stroke="#7C9679" stroke-width="1.8" stroke-linecap="round"/>
          <g fill="#87A083"><ellipse cx="327" cy="89" rx="4.2" ry="2.2" transform="rotate(-28 327 89)"/><ellipse cx="332" cy="95" rx="4.2" ry="2.2" transform="rotate(22 332 95)"/><ellipse cx="334" cy="86" rx="4.2" ry="2.2" transform="rotate(24 334 86)"/><ellipse cx="339" cy="95" rx="4.2" ry="2.2" transform="rotate(-22 339 95)"/><ellipse cx="343" cy="88" rx="4.2" ry="2.2" transform="rotate(30 343 88)"/></g>

          <!-- 吧台 -->
          <rect y="288" width="360" height="9" fill="#C9A57B"/>
          <rect y="288" width="360" height="2.5" fill="#DFC294"/>
          <rect y="297" width="360" height="63" fill="#EADCC2"/>
          <path d="M0 297h360" stroke="#B99D77"/>
          <g stroke="#DECDA9" stroke-width="1"><path d="M72 297v63M162 297v63M252 297v63M342 297v63"/></g>
        </svg>

        <div class="hotspots" role="group" aria-label="猫咖功能">
          <button class="hotspot" type="button" title="今日猫签 · 拆开今天的小小鼓励" @click="choose('fortune')">
            <span class="hs-card">
              <span class="hs-ico" aria-hidden="true"><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="2.6" width="8" height="14.8" rx="1.6"/><path d="M8.6 6.4h2.8M8.6 9.2h2.8M8.6 12h2"/></svg></span>
              <span class="hs-name">今日猫签</span>
              <span class="hs-en">FORTUNE</span>
            </span>
          </button>

          <button class="hotspot" type="button" title="工位卡片 · 把此刻的画面带走" @click="choose('share')">
            <span class="hs-card">
              <span class="hs-ico" aria-hidden="true"><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"><rect x="2.6" y="5" width="14.8" height="10" rx="1.8"/><circle cx="7.4" cy="10" r="2"/><path d="M11.6 8.6h3M11.6 11.4h2.2"/></svg></span>
              <span class="hs-name">工位卡片</span>
              <span class="hs-en">POSTCARD</span>
            </span>
          </button>

          <button class="hotspot hs-hunt" :class="{ searching: searching && !found, found }" type="button" :title="found ? '已找到猫 · 明天换个地方见' : searching ? '找猫中 · 看看它留下的线索' : '找找小猫 · 发现躲着摸鱼的小猫'" @click="choose('hunt')">
            <span class="hs-card">
              <span class="hs-ico" aria-hidden="true"><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="6.4" cy="7.2" rx="1.7" ry="2.1"/><ellipse cx="10" cy="6.2" rx="1.7" ry="2.2"/><ellipse cx="13.6" cy="7.2" rx="1.7" ry="2.1"/><path d="M10 9.4c2.5 0 4.4 1.9 4.4 3.7 0 1.6-1.9 2.7-4.4 2.7s-4.4-1.1-4.4-2.7c0-1.8 1.9-3.7 4.4-3.7Z"/></svg></span>
              <span class="hs-name">{{ found ? '已找到猫' : searching ? '找猫中' : '找找小猫' }}</span>
              <span class="hs-en">FIND</span>
            </span>
            <i v-if="searching && !found" class="hs-dot" aria-hidden="true"></i>
          </button>

          <button class="hotspot" type="button" title="暖冬树洞 · 心事也有暖和的落脚处" @click="choose('tree')">
            <span class="hs-card">
              <span class="hs-ico" aria-hidden="true"><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 2.4 12.6 7H7.4Z"/><path d="M10 5.2 14 10.4H6Z"/><path d="M8.8 10.4h2.4v6H8.8Z"/><ellipse cx="10" cy="13.8" rx=".85" ry="1.2"/></svg></span>
              <span class="hs-name">暖冬树洞</span>
              <span class="hs-en">HOLLOW</span>
            </span>
          </button>
        </div>
      </div>

      <footer class="sheet-foot"><span class="keeper-stamp" aria-hidden="true">猫爪<br>留座</span><span>点一下店里的小东西，慢慢逛。</span><svg viewBox="0 0 30 20" fill="none" aria-hidden="true"><path d="M6 4h14v8q-7 8-14 0ZM20 6q10-1 5 6h-5M3 18h23" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"/></svg></footer>
    </section>
  </aside>
</template>
<script setup lang="ts">
import { onBeforeUnmount, ref, useId, watch } from 'vue'
import WinterCafeArtwork from './WinterCafeArtwork.vue'
import CafeKeeperArtwork from './CafeKeeperArtwork.vue'
const nightId = `cafe-night-${useId()}`
const winId = `cafe-win-${useId()}`
const wallId = `cafe-wall-${useId()}`
const props = defineProps<{ searching: boolean; found: boolean; immersive: boolean }>()
type BreakAction = 'fortune' | 'hunt' | 'share' | 'tree'
const emit = defineEmits<{ action: [value: BreakAction] }>()
const sheet = ref<HTMLElement>()
const trigger = ref<HTMLButtonElement>()
const opened = ref(false)
function closeMenu() {
  if (!sheet.value?.matches(':popover-open')) return
  sheet.value.hidePopover()
  opened.value = false
  trigger.value?.focus({ preventScroll: true })
}
function onToggle(event: Event) {
  opened.value = (event as ToggleEvent).newState === 'open'
}
function choose(action: BreakAction) {
  closeMenu()
  emit('action', action)
}
watch(() => props.immersive, immersive => { if (immersive) closeMenu() })
onBeforeUnmount(closeMenu)
</script>
<style scoped>
.break-menu{position:fixed;right:20px;bottom:calc(40px + env(safe-area-inset-bottom));z-index:20}.break-menu[hidden]{display:none}
.break-trigger{position:relative;display:block;width:84px;height:74px;padding:0;border:0;background:none;cursor:pointer;transition:transform .2s}.break-trigger>.winter-cafe-art{width:84px;height:74px;filter:drop-shadow(0 3px 3px #52654a16);transition:transform .3s}.break-trigger:active{transform:scale(.95)}.trigger-dot{position:absolute;right:7px;top:10px;width:7px;height:7px;border:2px solid #FFF8E9;border-radius:50%;background:#B67C51}
.break-sheet{box-sizing:border-box;position:fixed;inset:auto 24px calc(122px + env(safe-area-inset-bottom)) auto;margin:0;width:378px;max-width:calc(100vw - 24px);max-height:calc(100dvh - 142px - env(safe-area-inset-bottom));overflow:auto;padding:0;border:1px solid #D1CDBA;border-radius:16px;background:#FBF8ED;color:#52644E;box-shadow:0 14px 40px #3547332B,0 2px 6px #3547330F;overscroll-behavior:contain;scrollbar-width:thin;scrollbar-color:#BEC5AE transparent;transform-origin:100% 100%}.break-sheet:popover-open{animation:cafeEnter .22s ease-out}.break-sheet::backdrop{background:transparent;pointer-events:none}
.cafe-fascia{position:relative;z-index:3;display:flex;align-items:center;gap:10px;padding:10px 52px 11px 15px;background:linear-gradient(180deg,#4B6854 0%,#3A5243 100%);color:#F3E9D2}
.cafe-fascia::after{content:'';position:absolute;left:0;right:0;bottom:0;height:2px;background:linear-gradient(90deg,#C9A57B00,#C9A57B8C 22%,#C9A57B8C 78%,#C9A57B00)}
.fascia-mark{display:grid;place-items:center;width:26px;height:26px;flex:none;border:1px solid #C9A57B5C;border-radius:50%;color:#E5CFA6}
.fascia-mark svg{width:14px;height:14px}
.fascia-text>span{display:block;font:6.5px Georgia,serif;letter-spacing:.2em;color:#B9CCB9}
.fascia-text h2{margin:2px 0 0;font-family:'Songti SC','STSong',serif;font-size:17px;font-weight:600;line-height:1.15;letter-spacing:.22em;color:#FBF3DD}
.fascia-hours{margin-left:auto;text-align:right;font:7px Georgia,serif;line-height:1.55;letter-spacing:.16em;color:#9FB49F}
.cafe-scene{position:relative;aspect-ratio:1/1;overflow:hidden}
.scene-art{display:block;width:100%;height:100%}.scene-snow{animation:snowDrift 6s ease-in-out infinite}
.sheet-close{position:absolute;right:9px;top:9px;z-index:4;display:grid;place-items:center;width:30px;height:30px;padding:0;border:1px solid #C9A57B4D;border-radius:50%;background:#FFFFFF14;color:#E9DCC2;cursor:pointer;transition:color .15s,background .15s,transform .15s;backdrop-filter:blur(2px)}.sheet-close svg{width:12px;height:12px}.sheet-close:active{transform:scale(.94)}
.hotspots{position:absolute;left:12px;right:12px;bottom:8.5%;display:flex;align-items:flex-end;justify-content:center;gap:7px}
.hotspot{position:relative;flex:0 1 78px;display:flex;justify-content:center;padding:0;border:0;background:none;cursor:pointer}
.hs-card{display:flex;flex-direction:column;align-items:center;gap:4px;width:100%;padding:9px 3px 7px;border:1px solid #DCD0B6;border-radius:7px 7px 4px 4px;background:linear-gradient(180deg,#FFFDF6,#F7F0DF);box-shadow:0 4px 8px #35473324,0 1px 0 #FFFFFF inset;transition:transform .18s ease,box-shadow .18s ease}
.hs-ico{display:grid;place-items:center;width:26px;height:26px;border-radius:50%;background:#E9EEDF;color:#5A7357}
.hs-ico svg{width:16px;height:16px}
.hs-name{font-size:9.5px;line-height:1.2;letter-spacing:.02em;color:#5C6B52;white-space:nowrap}
.hs-en{font:5.2px Georgia,serif;letter-spacing:.14em;color:#B0A991}
.hs-dot{position:absolute;right:6px;top:6px;width:6px;height:6px;border-radius:50%;background:#B38153;box-shadow:0 0 0 2px #FFFDF4}
.found .hs-ico{background:#DDEBD8;color:#4F7A55}
.searching .hs-ico{background:#F3E7D2;color:#A2793F}
.sheet-foot{display:flex;align-items:center;gap:9px;padding:9px 18px;border-top:1px solid #E4E3D1;background:repeating-linear-gradient(90deg,#F1F1E4 0 6px,#F5F4E8 6px 12px);color:#8D987C;font-size:9px}.keeper-stamp{display:grid;place-content:center;width:27px;height:27px;flex:none;border:1px solid #AA8B6E;border-radius:50%;color:#AA8B6E;font-family:'Songti SC',serif;font-size:8px;line-height:1.1;text-align:center;transform:rotate(-10deg)}.sheet-foot>svg{width:24px;height:19px;margin-left:auto;color:#9FAD8C}
@media(hover:hover){.break-trigger:hover>.winter-cafe-art{transform:translateY(-2px)}.hotspot:hover .hs-card{transform:translateY(-4px);box-shadow:0 9px 16px #35473329,inset 0 1px 0 #FFFFFF}.sheet-close:hover{color:#FBF3DD;background:#FFFFFF26}}
.hotspot:focus-visible{outline:2px dashed #8EA27A;outline-offset:3px;border-radius:8px}.hotspot:active .hs-card{transform:translateY(-1px) scale(.98)}.sheet-close:focus-visible,.break-trigger:focus-visible{outline:2px solid #8EA27A;outline-offset:2px}
.break-sheet:popover-open .hotspot{animation:hsIn .34s ease-out both}.break-sheet:popover-open .hotspot:nth-child(2){animation-delay:.04s}.break-sheet:popover-open .hotspot:nth-child(3){animation-delay:.08s}.break-sheet:popover-open .hotspot:nth-child(4){animation-delay:.12s}
@keyframes cafeEnter{from{opacity:0;translate:0 6px;scale:.985}to{opacity:1;translate:0;scale:1}}
@keyframes sheetUp{from{opacity:0;translate:0 26px;scale:.99}to{opacity:1;translate:0;scale:1}}
@keyframes hsIn{from{opacity:0;translate:0 5px}to{opacity:1;translate:0}}
@keyframes snowDrift{50%{translate:1px 3px;opacity:.6}}
@media(max-width:620px){.break-menu{right:10px;bottom:calc(36px + env(safe-area-inset-bottom))}.break-trigger,.break-trigger>.winter-cafe-art{width:72px;height:64px}.break-sheet{right:10px;left:10px;bottom:calc(10px + env(safe-area-inset-bottom));width:auto;max-width:none;max-height:min(80dvh,600px);border-radius:18px;transform-origin:50% 100%}.break-sheet:popover-open{animation:sheetUp .24s cubic-bezier(.2,1.1,.4,1)}.hs-name{font-size:10px}.sheet-foot{font-size:10px}.sheet-foot>svg{width:26px}}
@media(max-width:360px){.hs-card{padding:9px 2px 7px;gap:4px}.hs-name{font-size:9px}.hs-en{display:none}.fascia-text h2{font-size:15px}.fascia-hours{display:none}}
@media(max-height:500px){.break-sheet{bottom:12px;max-height:calc(100dvh - 24px);width:378px}.cafe-scene{aspect-ratio:auto;height:calc(100dvh - 100px)}}
@media(prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}}
</style>
