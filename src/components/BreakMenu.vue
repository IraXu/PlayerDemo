<template>
  <aside id="breaks" class="break-menu" :hidden="immersive" aria-label="猫咖">
    <button ref="trigger" class="break-trigger" type="button" title="猫咖 · 来坐一会儿" aria-label="猫咖 · 来坐一会儿" aria-haspopup="dialog" :aria-expanded="opened" aria-controls="break-sheet" popovertarget="break-sheet" popovertargetaction="toggle">
      <WinterCafeArtwork compact />
      <i v-if="searching && !found" class="trigger-dot" aria-label="找猫中"></i>
    </button>

    <section id="break-sheet" ref="sheet" popover="auto" role="dialog" class="break-sheet" aria-labelledby="break-title" @toggle="onToggle">
      <svg class="sheet-awning" viewBox="0 0 312 24" preserveAspectRatio="none" aria-hidden="true">
        <defs><clipPath :id="awningId"><path d="M0 0h312v10a13 13 0 0 1-26 0 13 13 0 0 1-26 0 13 13 0 0 1-26 0 13 13 0 0 1-26 0 13 13 0 0 1-26 0 13 13 0 0 1-26 0 13 13 0 0 1-26 0 13 13 0 0 1-26 0 13 13 0 0 1-26 0 13 13 0 0 1-26 0 13 13 0 0 1-26 0 13 13 0 0 1-26 0Z"/></clipPath></defs>
        <g :clip-path="`url(#${awningId})`">
          <rect width="312" height="24" fill="#4D6B5B"/>
          <g fill="#F4EBDD" opacity=".9"><rect width="13" height="24"/><rect x="26" width="13" height="24"/><rect x="52" width="13" height="24"/><rect x="78" width="13" height="24"/><rect x="104" width="13" height="24"/><rect x="130" width="13" height="24"/><rect x="156" width="13" height="24"/><rect x="182" width="13" height="24"/><rect x="208" width="13" height="24"/><rect x="234" width="13" height="24"/><rect x="260" width="13" height="24"/><rect x="286" width="13" height="24"/></g>
          <rect y="20" width="312" height="4" fill="#405B4C" opacity=".16"/>
        </g>
      </svg>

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
            <CafeKeeperArtwork transform="translate(170.5 106.5) scale(1.15)"/>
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

        <div class="cafe-sign"><span>A LITTLE CAT CAFÉ</span><h2 id="break-title">猫咖</h2></div>
        <button class="sheet-close" type="button" aria-label="关闭猫咖" autofocus @click="closeMenu"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><path d="m7 7 10 10M17 7 7 17"/></svg></button>

        <div class="hotspots" role="group" aria-label="猫咖功能">
          <button class="hotspot hs-fortune" type="button" title="今日猫签 · 拆开今天的小小鼓励" @click="choose('fortune')">
            <svg class="hs-art" viewBox="0 0 84 80" fill="none" aria-hidden="true">
              <rect x="8" y="72" width="68" height="7" rx="3" fill="#B98F63" stroke="#8A5F3C"/>
              <path d="M14 73V16M70 73V16" stroke="#A9794F" stroke-width="4" stroke-linecap="round"/>
              <rect x="10" y="10" width="64" height="7" rx="3.5" fill="#A9794F" stroke="#8A5F3C"/>
              <g stroke="#C6B79A" stroke-width="1">
                <g transform="rotate(-4 26 40)"><rect x="18" y="17" width="16" height="42" rx="1.5" fill="#FFFDF4" stroke="#B9AE97" stroke-width=".8"/><path d="M21 29h10M21 34h10M21 39h7"/><circle cx="26" cy="19" r="1.6" fill="#C56F61" stroke="none"/></g>
                <g><rect x="34" y="17" width="16" height="46" rx="1.5" fill="#FFFDF4" stroke="#B9AE97" stroke-width=".8"/><path d="M37 31h10M37 36h10M37 41h8"/><circle cx="42" cy="19" r="1.6" fill="#C56F61" stroke="none"/></g>
                <g transform="rotate(4 58 40)"><rect x="50" y="17" width="16" height="40" rx="1.5" fill="#FFFDF4" stroke="#B9AE97" stroke-width=".8"/><path d="M53 29h10M53 34h10M53 39h6"/><circle cx="58" cy="19" r="1.6" fill="#C56F61" stroke="none"/></g>
              </g>
            </svg>
            <span class="hs-tag"><PawPrintIcon :size="9" aria-hidden="true" />今日猫签</span>
          </button>

          <button class="hotspot hs-share" type="button" title="工位卡片 · 把此刻的画面带走" @click="choose('share')">
            <svg class="hs-art" viewBox="0 0 66 52" fill="none" aria-hidden="true">
              <rect x="16" y="2" width="32" height="20" rx="2" fill="#FFFDF4" stroke="#B8A98A"/>
              <path d="m20 17 6-7 5 5 4-3 5 5" stroke="#A9BC9E" stroke-width="1.6" fill="none"/>
              <circle cx="24" cy="8" r="2" fill="#F2D28C"/>
              <rect x="3" y="16" width="60" height="32" rx="7" fill="#F1E7D2" stroke="#9E8B6C" stroke-width="1.4"/>
              <rect x="6" y="20" width="54" height="4" rx="2" fill="#E4D7BC"/>
              <circle cx="26" cy="34" r="10" fill="#4E6E70" stroke="#3C5457"/>
              <circle cx="26" cy="34" r="6" fill="#7FA3A4"/>
              <circle cx="23" cy="31" r="2" fill="#FFFFFF"/>
              <rect x="44" y="26" width="12" height="8" rx="2" fill="#FBF6E7" stroke="#B8A98A"/>
              <circle cx="55" cy="21" r="2.6" fill="#C56F61"/>
            </svg>
            <span class="hs-tag tag-b"><PawPrintIcon :size="9" aria-hidden="true" />工位卡片</span>
          </button>

          <button class="hotspot hs-hunt" :class="{ searching: searching && !found, found }" type="button" :title="found ? '已找到猫 · 明天换个地方见' : searching ? '找猫中 · 看看它留下的线索' : '找找小猫 · 发现躲着摸鱼的小猫'" @click="choose('hunt')">
            <svg class="hs-art" viewBox="0 0 74 62" fill="none" aria-hidden="true">
              <path d="M24 36 22 20q0-3 3-1l10 7M50 36 52 20q0-3-3-1l-10 7" fill="#B7ABA0" stroke="#7C6B5C" stroke-width="1.4" stroke-linejoin="round"/>
              <ellipse cx="37" cy="36" rx="16" ry="13" fill="#B7ABA0" stroke="#7C6B5C" stroke-width="1.4"/>
              <path d="M31 26v6M37 24v7M43 26v6" stroke="#9C8E82" stroke-width="1.4" stroke-linecap="round"/>
              <circle cx="31" cy="36" r="1.6" fill="#3B3129"/><circle cx="43" cy="36" r="1.6" fill="#3B3129"/>
              <path d="m37 39-2 2h4Z" fill="#C08A79"/>
              <ellipse cx="29" cy="48" rx="5" ry="3.2" fill="#F4E7CF" stroke="#7C6B5C" stroke-width="1.2"/>
              <ellipse cx="45" cy="48" rx="5" ry="3.2" fill="#F4E7CF" stroke="#7C6B5C" stroke-width="1.2"/>
              <path d="M14 44h46l-5 15q-18 5-36 0Z" fill="#D9B98C" stroke="#A98A63" stroke-width="1.4"/>
              <path d="M14 44h46" stroke="#A98A63" stroke-width="3"/>
              <path d="M22 48l3 9M32 48l2 11M42 48l-2 11M52 48l-3 9" stroke="#C4A374" stroke-width="1"/>
              <path v-if="found" d="m30 30 3 3 6-6" stroke="#638269" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
            </svg>
            <span class="hs-tag tag-c"><PawPrintIcon :size="9" aria-hidden="true" />{{ found ? '已找到猫' : searching ? '找猫中' : '找找小猫' }}</span>
            <i v-if="searching && !found" class="hs-dot" aria-hidden="true"></i>
          </button>

          <button class="hotspot hs-tree" type="button" title="暖冬树洞 · 心事也有暖和的落脚处" @click="choose('tree')">
            <svg class="hs-art" viewBox="0 0 58 82" fill="none" aria-hidden="true">
              <path d="M29 2 39 20H19Z" fill="#7C9679" stroke="#5F7B5C" stroke-width="1.3" stroke-linejoin="round"/>
              <path d="M29 10 42 32H16Z" fill="#87A083" stroke="#5F7B5C" stroke-width="1.3" stroke-linejoin="round"/>
              <path d="M29 20 45 42H13Z" fill="#93AC8E" stroke="#5F7B5C" stroke-width="1.3" stroke-linejoin="round"/>
              <path d="m29 2 4 7h-8Z" fill="#FFFDF4"/>
              <path d="M23 38h12v26H23Z" fill="#A9774F" stroke="#7C5638" stroke-width="1.4"/>
              <ellipse cx="29" cy="50" rx="5" ry="7" fill="#5A3F2C"/>
              <path d="M29 46c2.4 1.6 2.4 5.4 0 7-2.4-1.6-2.4-5.4 0-7Z" fill="#F6C97E"/>
              <path d="M16 66h26l-3 14H19Z" fill="#C4926A" stroke="#9E724C" stroke-width="1.4"/>
              <rect x="14" y="62" width="30" height="6" rx="2" fill="#D2A47C" stroke="#9E724C"/>
            </svg>
            <span class="hs-tag tag-d"><PawPrintIcon :size="9" aria-hidden="true" />暖冬树洞</span>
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
import { PawPrintIcon } from '../ui/icons'
const awningId = `cafe-awning-${useId()}`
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
.sheet-awning{display:block;width:100%;height:24px}
.cafe-scene{position:relative;aspect-ratio:1/1;overflow:hidden}
.scene-art{display:block;width:100%;height:100%}.scene-snow{animation:snowDrift 6s ease-in-out infinite}
.cafe-sign{position:absolute;left:18px;top:18px;z-index:3;padding:7px 14px 8px;border-radius:5px;background:linear-gradient(180deg,#57755F,#45624F);box-shadow:0 5px 12px #3547332E;transform:rotate(-1.6deg);pointer-events:none;animation:signSway 6s ease-in-out infinite}.cafe-sign::before,.cafe-sign::after{content:'';position:absolute;top:-15px;width:1.5px;height:15px;background:#8C8064}.cafe-sign::before{left:24px}.cafe-sign::after{right:24px}.cafe-sign>span{display:block;line-height:1.2;font:6.5px Georgia,serif;letter-spacing:.16em;color:#CFE0C8}.cafe-sign h2{margin:3px 0 0;line-height:1.2;font-family:'Songti SC','STSong',serif;font-size:18px;font-weight:600;letter-spacing:.16em;color:#FBF3DD}
.sheet-close{position:absolute;right:8px;top:8px;z-index:4;display:grid;place-items:center;width:34px;height:34px;padding:0;border:1px solid #E2D8BD;border-radius:50%;background:#FBF6E7E6;color:#8A8B74;cursor:pointer;box-shadow:0 1px 2px #35473314;transition:color .15s,background .15s,transform .15s;backdrop-filter:blur(2px)}.sheet-close svg{width:13px;height:13px}.sheet-close:active{transform:scale(.94)}
.hotspots{position:absolute;inset:0}
.hotspot{position:absolute;bottom:13%;display:flex;flex-direction:column;align-items:center;gap:3px;padding:0;border:0;background:none;cursor:pointer;transform:translateX(-50%)}
.hs-art{display:block;width:100%;height:auto;filter:drop-shadow(0 3px 3px #35473326);transition:transform .18s ease}
.hs-fortune{left:19%;width:23%}.hs-share{left:43%;width:18%}.hs-hunt{left:67%;width:20%}.hs-tree{left:88%;width:16%}
.hs-tag{display:inline-flex;align-items:center;gap:3px;padding:2.5px 7px 2.5px 5px;border:1px solid #D9CCB0;border-radius:4px;background:#FFFDF4;color:#6E7A5E;font-size:9.5px;line-height:1.2;letter-spacing:.03em;white-space:nowrap;box-shadow:0 2px 4px #35473314;transform:rotate(-2deg);transition:background .16s,border-color .16s,transform .16s}.tag-b{transform:rotate(1.5deg)}.tag-c{transform:rotate(-1deg)}.tag-d{transform:rotate(2deg)}.hs-tag>svg{color:#A6936F}
.hs-dot{position:absolute;right:2px;top:36%;width:6px;height:6px;border-radius:50%;background:#B38153;box-shadow:0 0 0 2px #FFFDF4}.searching .hs-tag,.found .hs-tag{border-color:#D9BE92;color:#967347}
.sheet-foot{display:flex;align-items:center;gap:9px;padding:9px 18px;border-top:1px solid #E4E3D1;background:repeating-linear-gradient(90deg,#F1F1E4 0 6px,#F5F4E8 6px 12px);color:#8D987C;font-size:9px}.keeper-stamp{display:grid;place-content:center;width:27px;height:27px;flex:none;border:1px solid #AA8B6E;border-radius:50%;color:#AA8B6E;font-family:'Songti SC',serif;font-size:8px;line-height:1.1;text-align:center;transform:rotate(-10deg)}.sheet-foot>svg{width:24px;height:19px;margin-left:auto;color:#9FAD8C}
@media(hover:hover){.break-trigger:hover>.winter-cafe-art{transform:translateY(-2px)}.hotspot:hover .hs-art{transform:translateY(-4px) rotate(-1deg)}.hotspot:hover .hs-tag{background:#FFFEF8;border-color:#CBB98F;transform:rotate(0) scale(1.04)}.sheet-close:hover{color:#4E6546;background:#F7F0DE}}
.hotspot:focus-visible{outline:2px dashed #8EA27A;outline-offset:3px;border-radius:8px}.hotspot:active .hs-art{transform:scale(.95)}.sheet-close:focus-visible,.break-trigger:focus-visible{outline:2px solid #8EA27A;outline-offset:2px}
.break-sheet:popover-open .hotspot{animation:hsIn .34s ease-out both}.break-sheet:popover-open .hs-share{animation-delay:.04s}.break-sheet:popover-open .hs-hunt{animation-delay:.08s}.break-sheet:popover-open .hs-tree{animation-delay:.12s}
@keyframes cafeEnter{from{opacity:0;translate:0 6px;scale:.985}to{opacity:1;translate:0;scale:1}}
@keyframes sheetUp{from{opacity:0;translate:0 26px;scale:.99}to{opacity:1;translate:0;scale:1}}
@keyframes hsIn{from{opacity:0;translate:0 5px}to{opacity:1;translate:0}}
@keyframes signSway{0%,100%{transform:rotate(-1.6deg)}50%{transform:rotate(-2.4deg)}}
@keyframes snowDrift{50%{translate:1px 3px;opacity:.6}}
@media(max-width:620px){.break-menu{right:10px;bottom:calc(36px + env(safe-area-inset-bottom))}.break-trigger,.break-trigger>.winter-cafe-art{width:72px;height:64px}.break-sheet{right:10px;left:10px;bottom:calc(10px + env(safe-area-inset-bottom));width:auto;max-width:none;max-height:min(80dvh,600px);border-radius:18px;transform-origin:50% 100%}.break-sheet:popover-open{animation:sheetUp .24s cubic-bezier(.2,1.1,.4,1)}.hs-tag{font-size:10px}.sheet-foot{font-size:10px}.sheet-foot>svg{width:26px}}
@media(max-width:360px){.hs-tag{font-size:9px;padding:2px 5px 2px 4px;gap:2px}.cafe-sign{padding:6px 10px 7px}.cafe-sign h2{font-size:16px}}
@media(max-height:500px){.break-sheet{bottom:12px;max-height:calc(100dvh - 24px);width:378px}.cafe-scene{aspect-ratio:auto;height:calc(100dvh - 100px)}}
@media(prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}}
</style>
