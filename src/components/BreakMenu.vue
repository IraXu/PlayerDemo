<template>
  <aside id="breaks" class="break-menu" :hidden="immersive" aria-label="猫咖">
    <button ref="trigger" class="break-trigger" type="button" title="猫咖 · 来坐一会儿" aria-label="猫咖 · 来坐一会儿" aria-haspopup="dialog" :aria-expanded="opened" aria-controls="break-sheet" popovertarget="break-sheet" popovertargetaction="toggle">
      <WinterCafeArtwork compact />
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
            <foreignObject x="180" y="102" width="108" height="116">
              <div class="kuro-mount" xmlns="http://www.w3.org/1999/xhtml">
                <KuroCat :paused="!opened" />
              </div>
            </foreignObject>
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
          <button class="hotspot hs-fortune" type="button" title="今日猫签 · 拆开今天的小小鼓励" @click="choose('fortune')">
            <svg class="hs-art" viewBox="0 0 84 84" fill="none" aria-hidden="true">
              <defs>
                <linearGradient :id="woodId" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#D9B287"/><stop offset="1" stop-color="#AD7E52"/></linearGradient>
                <linearGradient :id="paperId" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#FFFEF8"/><stop offset="1" stop-color="#F3E9D4"/></linearGradient>
              </defs>
              <rect x="5" y="75" width="74" height="8" rx="4" fill="url(#woodId)" stroke="#8A5F3C" stroke-width="1"/>
              <path d="M9 76.8h66" stroke="#EFD3AB" stroke-width="1.5" stroke-linecap="round" opacity=".8"/>
              <rect x="11" y="15" width="6" height="62" rx="3" fill="url(#woodId)" stroke="#8A5F3C" stroke-width="1"/>
              <rect x="67" y="15" width="6" height="62" rx="3" fill="url(#woodId)" stroke="#8A5F3C" stroke-width="1"/>
              <rect x="7" y="8" width="70" height="9" rx="4.5" fill="url(#woodId)" stroke="#8A5F3C" stroke-width="1"/>
              <path d="M11 10.2h62" stroke="#EFD3AB" stroke-width="1.6" stroke-linecap="round" opacity=".85"/>
              <circle cx="14" cy="12.6" r="1.5" fill="#EBD3A2"/><circle cx="70" cy="12.6" r="1.5" fill="#EBD3A2"/>
              <g stroke="#BFAE90" stroke-width=".7"><path d="M26 17v4M42 17v3M57 17v4"/></g>
              <g transform="rotate(-5 26 40)">
                <rect x="17.5" y="20" width="17" height="43" rx="1.5" fill="url(#paperId)" stroke="#C9BBA0" stroke-width=".8"/>
                <circle cx="26" cy="25" r="2" fill="#C56F61"/>
                <path d="M21.5 32h9M21.5 37h9M21.5 42h6" stroke="#CFC3AB" stroke-width="1" stroke-linecap="round"/>
                <path d="M22 55q3-3 4 0t3-1" stroke="#C9B9A0" stroke-width=".9" fill="none"/>
              </g>
              <g>
                <rect x="33.5" y="20" width="17" height="47" rx="1.5" fill="url(#paperId)" stroke="#C9BBA0" stroke-width=".8"/>
                <circle cx="42" cy="25" r="2" fill="#C56F61"/>
                <path d="M37.5 33h9M37.5 38h9M37.5 43h7" stroke="#CFC3AB" stroke-width="1" stroke-linecap="round"/>
                <path d="M38 59q3-3 4 0t3-1" stroke="#C9B9A0" stroke-width=".9" fill="none"/>
              </g>
              <g transform="rotate(4 58 40)">
                <rect x="49.5" y="20" width="17" height="41" rx="1.5" fill="url(#paperId)" stroke="#C9BBA0" stroke-width=".8"/>
                <circle cx="58" cy="25" r="2" fill="#C56F61"/>
                <path d="M53.5 32h9M53.5 37h9M53.5 42h5" stroke="#CFC3AB" stroke-width="1" stroke-linecap="round"/>
                <path d="M54 53q3-3 4 0t3-1" stroke="#C9B9A0" stroke-width=".9" fill="none"/>
              </g>
            </svg>
            <span class="hs-tag tag-a"><PawPrintIcon :size="9" aria-hidden="true" />今日猫签</span>
          </button>

          <button class="hotspot hs-share" type="button" title="工位卡片 · 把此刻的画面带走" @click="choose('share')">
            <svg class="hs-art" viewBox="0 0 88 62" fill="none" aria-hidden="true">
              <defs><linearGradient :id="camId" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#F8EFDC"/><stop offset="1" stop-color="#E4D2B3"/></linearGradient></defs>
              <g transform="rotate(6 68 12)">
                <rect x="54" y="0" width="28" height="24" rx="1.8" fill="#FFFDF6" stroke="#CFC2A7" stroke-width=".9"/>
                <rect x="57.5" y="3.5" width="21" height="15" fill="#5F7C74"/>
                <circle cx="67.5" cy="11.8" r="3.8" fill="#F2E5D0"/>
                <path d="M63.2 9.6 64.6 6l1.6 3.4M69 9.6 70.4 6l1.6 3.4" fill="#3B2A22"/>
                <path d="M65 13.4q2.5 1.9 5 0" stroke="#8A7563" stroke-width=".7" fill="none"/>
                <circle cx="66.2" cy="11.2" r=".6" fill="#3B2A22"/><circle cx="68.8" cy="11.2" r=".6" fill="#3B2A22"/>
              </g>
              <rect x="3" y="17" width="82" height="42" rx="9" fill="url(#camId)" stroke="#9E8B6C" stroke-width="1.2"/>
              <path d="M7.5 26h73M7.5 50h73" stroke="#D8C6A6" stroke-width="1"/>
              <path d="M12 30.5h64" stroke="#C9B99C" stroke-width=".8" stroke-dasharray="2 2"/>
              <circle cx="28" cy="38" r="14" fill="#3C5457"/>
              <circle cx="28" cy="38" r="14" fill="none" stroke="#C9A57B" stroke-width="1.1"/>
              <circle cx="28" cy="38" r="10.4" fill="#4E6E70"/>
              <circle cx="28" cy="38" r="6.6" fill="#7FA3A4"/>
              <circle cx="23.4" cy="33.4" r="2.6" fill="#FFFFFF" opacity=".92"/>
              <circle cx="32.2" cy="43.2" r="1.2" fill="#FFFFFF" opacity=".5"/>
              <rect x="58" y="26" width="15" height="10" rx="2.4" fill="#3F5557"/>
              <rect x="60" y="28.2" width="11" height="5.6" rx="1.4" fill="#8FB3B4" opacity=".75"/>
              <rect x="46" y="24" width="9" height="5" rx="1.6" fill="#FFF9EA" stroke="#C9B99C" stroke-width=".8"/>
              <circle cx="79" cy="23" r="3.2" fill="#C56F61" stroke="#A85A4E" stroke-width=".7"/>
              <circle cx="5.5" cy="30" r="1.4" fill="#C9A57B"/><circle cx="82.5" cy="30" r="1.4" fill="#C9A57B"/>
              <rect x="12" y="57.5" width="9" height="3.4" rx="1.7" fill="#B99F7C"/><rect x="67" y="57.5" width="9" height="3.4" rx="1.7" fill="#B99F7C"/>
            </svg>
            <span class="hs-tag tag-b"><PawPrintIcon :size="9" aria-hidden="true" />工位卡片</span>
          </button>

          <button class="hotspot hs-weather" type="button" title="猫爪气象 · 猫猫替你看今天和明天的天气还有穿什么" @click="choose('weather')">
            <svg class="hs-art" viewBox="0 0 92 58" fill="none" aria-hidden="true">
              <g transform="rotate(3 46 30)">
                <rect x="8" y="10" width="78" height="45" rx="2" fill="#EADCC2" stroke="#CDBA97" stroke-width=".9"/>
              </g>
              <g transform="rotate(-3 46 28)">
                <rect x="9" y="6" width="76" height="46" rx="2" fill="#FBF3DE" stroke="#CDBB9A" stroke-width=".9"/>
                <path d="M9 30h76" stroke="#D8C7A5" stroke-width="1.4"/>
                <path d="M9 31.4h76" stroke="#FFFDF6" stroke-width="1"/>
                <text x="47" y="18.4" text-anchor="middle" font-family="'Songti SC','STSong',serif" font-size="10" letter-spacing="2" fill="#4F6A50">猫爪气象</text>
                <text x="47" y="23.6" text-anchor="middle" font-family="Georgia,serif" font-size="3.4" letter-spacing="1" fill="#A99C80">PAWCAST · DAILY</text>
                <path d="M13 26.4h68" stroke="#B99D77" stroke-width=".7"/>
                <g transform="translate(13 31.5)">
                  <circle cx="6" cy="4.4" r="4" fill="#EFC06B"/>
                  <g stroke="#E7B262" stroke-width=".9" stroke-linecap="round"><path d="M6-1.4v-1.4M6 10.2v1.4M-1 4.4h-1.4M13 4.4h1.4"/></g>
                  <path d="M4.6 13.4h8.4a2.8 2.8 0 0 0 .2-5.6 4 4 0 0 0-7.6-.6 3.1 3.1 0 0 0-1 6.2Z" fill="#C6D2CA"/>
                </g>
                <g stroke="#CFC3AA" stroke-width=".8" stroke-linecap="round">
                  <path d="M33 34h14M33 37h14M33 40h11M33 43h14"/>
                  <path d="M53 34h13M53 37h13M53 40h9M53 43h13"/>
                  <path d="M71 34h11M71 37h11M71 40h7"/>
                </g>
                <circle cx="76" cy="45" r="6" fill="none" stroke="#C9A57B" stroke-width="1.4" opacity=".38"/>
                <g transform="translate(15 44)" fill="#C56F61" opacity=".85">
                  <circle cx="0" cy="0" r="1.3"/><circle cx="-2.4" cy="-1.6" r=".9"/><circle cx="0" cy="-2.6" r=".9"/><circle cx="2.4" cy="-1.6" r=".9"/>
                </g>
              </g>
            </svg>
            <span class="hs-tag tag-c"><PawPrintIcon :size="9" aria-hidden="true" />猫爪气象</span>
          </button>

          <button class="hotspot hs-tree" type="button" title="暖冬树洞 · 心事也有暖和的落脚处" @click="choose('tree')">
            <svg class="hs-art" viewBox="0 0 56 82" fill="none" aria-hidden="true">
              <defs><linearGradient :id="potId" x1="0" y1="0" x2="1" y2="0"><stop stop-color="#D2A47C"/><stop offset="1" stop-color="#B37F58"/></linearGradient></defs>
              <path d="M13 64h30l-3.4 15H16.4Z" fill="url(#potId)" stroke="#9E724C" stroke-width="1.1"/>
              <rect x="10" y="59" width="36" height="6" rx="2.6" fill="#D8AE86" stroke="#9E724C" stroke-width="1"/>
              <path d="M11.4 60.8q5-2.8 9 0t9-1.8 9 1.8 6.2 0" stroke="#FFFDF4" stroke-width="2.4" stroke-linecap="round" fill="none"/>
              <rect x="25.5" y="40" width="5.5" height="21" rx="1.4" fill="#A9774F" stroke="#7C5638" stroke-width=".9"/>
              <ellipse cx="28" cy="51" rx="5.4" ry="6.6" fill="#4A3426"/>
              <path d="M28 47.6c2.3 1.7 2.3 5.2 0 6.9-2.3-1.7-2.3-5.2 0-6.9Z" fill="#F6C97E"/>
              <path d="M28 2 39.5 20h-23Z" fill="#8FAA8A" stroke="#5F7B5C" stroke-width="1.1" stroke-linejoin="round"/>
              <path d="M28 9.5 43 30H13Z" fill="#87A083" stroke="#5F7B5C" stroke-width="1.1" stroke-linejoin="round"/>
              <path d="M28 19 46 42H10Z" fill="#7C9679" stroke="#5F7B5C" stroke-width="1.1" stroke-linejoin="round"/>
              <path d="M28 5v13M21 22l5 7M35 24l-4 6" stroke="#A8BFA2" stroke-width="1" stroke-linecap="round" opacity=".75"/>
              <path d="M28 2l2.3 3.8h-4.6Z" fill="#FFFDF4"/>
              <path d="M18.6 20.4q4.2-2.2 7 0t6-1.2" stroke="#FFFDF4" stroke-width="1.7" stroke-linecap="round" fill="none"/>
              <path d="M14.6 42.4q5-2.6 9 0t8-1.2" stroke="#FFFDF4" stroke-width="1.7" stroke-linecap="round" fill="none" opacity=".85"/>
              <ellipse cx="14" cy="36" rx="4.5" ry="2.1" transform="rotate(-28 14 36)" fill="#93AC8E"/>
              <ellipse cx="42" cy="36" rx="4.5" ry="2.1" transform="rotate(26 42 36)" fill="#93AC8E"/>
            </svg>
            <span class="hs-tag tag-d"><PawPrintIcon :size="9" aria-hidden="true" />暖冬树洞</span>
          </button>

          <button class="hotspot hs-play" type="button" title="和猫玩 · 让小猫光标陪你玩一会儿" @click="choose('play')">
            <svg class="hs-art" viewBox="0 0 84 84" fill="none" aria-hidden="true">
              <ellipse cx="43" cy="77" rx="27" ry="4" fill="#354733" opacity=".12"/>
              <circle cx="63" cy="61" r="12" fill="#E9B53A" stroke="#B98717" stroke-width="1.2"/>
              <path d="M54 54c4 4 5 10 3 17M59 50c3 5 5 12 4 19M68 49c-1 6-2 13-7 19M75 56c-5 2-8 6-11 11M51 60c5-1 12 0 19 4" stroke="#B98717" stroke-width="1.1" stroke-linecap="round" opacity=".75"/>
              <path d="M69 72c7 5 12 1 12-4" stroke="#B98717" stroke-width="1.5" stroke-linecap="round"/>
              <g transform="translate(13 7) scale(.84)">
                <path d="M9 6C8 5 6 6 6 8L9 41C10 50 18 54 27 53L38 52C41 56 45 60 51 60C56 60 60 56 58 52C57 50 54 50 53 52C52 54 49 53 47 50C52 45 53 39 51 33L52 17C52 14 49 13 47 15L37 24C34 23 31 23 28 24Z" fill="#050505" stroke="#FBF6E7" stroke-width="7" stroke-linejoin="round"/>
                <path d="M9 6C8 5 6 6 6 8L9 41C10 50 18 54 27 53L38 52C41 56 45 60 51 60C56 60 60 56 58 52C57 50 54 50 53 52C52 54 49 53 47 50C52 45 53 39 51 33L52 17C52 14 49 13 47 15L37 24C34 23 31 23 28 24Z" fill="#050505"/>
                <g fill="none" stroke="#E9B53A" stroke-width="3.4"><circle cx="21" cy="37" r="4.6"/><circle cx="37" cy="36" r="4.6"/></g>
              </g>
            </svg>
            <span class="hs-tag tag-e"><PawPrintIcon :size="9" aria-hidden="true" />和猫玩</span>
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
import KuroCat from './KuroCat.vue'
import { PawPrintIcon } from '../ui/icons'
const nightId = `cafe-night-${useId()}`
const winId = `cafe-win-${useId()}`
const wallId = `cafe-wall-${useId()}`
const woodId = `cafe-wood-${useId()}`
const paperId = `cafe-paper-${useId()}`
const camId = `cafe-cam-${useId()}`
const potId = `cafe-pot-${useId()}`
const props = defineProps<{ immersive: boolean }>()
type BreakAction = 'fortune' | 'weather' | 'share' | 'tree' | 'play'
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
.break-trigger{position:relative;display:block;width:84px;height:74px;padding:0;border:0;background:none;cursor:pointer;transition:transform .2s}.break-trigger>.winter-cafe-art{width:84px;height:74px;filter:drop-shadow(0 3px 3px #52654a16);transition:transform .3s}.break-trigger:active{transform:scale(.95)}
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
.hotspots{position:absolute;inset:0}
.hotspot{position:absolute;bottom:12.4%;display:flex;flex-direction:column;align-items:center;gap:2px;padding:0;border:0;background:none;cursor:pointer;transform:translateX(-50%)}
.hs-fortune{left:10.5%;width:18.5%}.hs-share{left:30%;width:19.5%}.hs-weather{left:50.2%;width:20.5%}.hs-tree{left:69.8%;width:14.5%}.hs-play{left:89.2%;width:18%}
.hs-art{display:block;width:100%;height:auto;filter:drop-shadow(0 3px 3px #35473326);transition:transform .18s ease}
.hs-tag{display:inline-flex;align-items:center;gap:3px;padding:2.5px 7px 2.5px 5px;border:1px solid #D9CCB0;border-radius:4px;background:#FFFDF4;color:#6E7A5E;font-size:9.5px;line-height:1.2;letter-spacing:.03em;white-space:nowrap;box-shadow:0 2px 4px #35473314;transform:rotate(-2deg);transition:background .16s,border-color .16s,transform .16s}
.tag-b{transform:rotate(1.5deg)}.tag-c{transform:rotate(-1deg)}.tag-d{transform:rotate(2deg)}.tag-e{transform:rotate(-1.5deg)}
.hs-tag>svg{color:#A6936F}
.sheet-foot{display:flex;align-items:center;gap:9px;padding:9px 18px;border-top:1px solid #E4E3D1;background:repeating-linear-gradient(90deg,#F1F1E4 0 6px,#F5F4E8 6px 12px);color:#8D987C;font-size:9px}.keeper-stamp{display:grid;place-content:center;width:27px;height:27px;flex:none;border:1px solid #AA8B6E;border-radius:50%;color:#AA8B6E;font-family:'Songti SC',serif;font-size:8px;line-height:1.1;text-align:center;transform:rotate(-10deg)}.sheet-foot>svg{width:24px;height:19px;margin-left:auto;color:#9FAD8C}
@media(hover:hover){.break-trigger:hover>.winter-cafe-art{transform:translateY(-2px)}.hotspot:hover .hs-art{transform:translateY(-3px) rotate(-1deg)}.hotspot:hover .hs-tag{background:#FFFEF8;border-color:#CBB98F;transform:rotate(0) scale(1.04)}.sheet-close:hover{color:#FBF3DD;background:#FFFFFF26}}
.hotspot:focus-visible{outline:2px dashed #8EA27A;outline-offset:3px;border-radius:8px}.hotspot:active .hs-art{transform:scale(.96)}.sheet-close:focus-visible,.break-trigger:focus-visible{outline:2px solid #8EA27A;outline-offset:2px}
.break-sheet:popover-open .hotspot{animation:hsIn .34s ease-out both}.break-sheet:popover-open .hotspot:nth-child(2){animation-delay:.04s}.break-sheet:popover-open .hotspot:nth-child(3){animation-delay:.08s}.break-sheet:popover-open .hotspot:nth-child(4){animation-delay:.12s}.break-sheet:popover-open .hotspot:nth-child(5){animation-delay:.16s}
@keyframes cafeEnter{from{opacity:0;translate:0 6px;scale:.985}to{opacity:1;translate:0;scale:1}}
@keyframes sheetUp{from{opacity:0;translate:0 26px;scale:.99}to{opacity:1;translate:0;scale:1}}
@keyframes hsIn{from{opacity:0;translate:0 5px}to{opacity:1;translate:0}}
@keyframes snowDrift{50%{translate:1px 3px;opacity:.6}}
@media(max-width:620px){.break-menu{right:10px;bottom:calc(36px + env(safe-area-inset-bottom))}.break-trigger,.break-trigger>.winter-cafe-art{width:72px;height:64px}.break-sheet{right:10px;left:10px;bottom:calc(10px + env(safe-area-inset-bottom));width:auto;max-width:none;max-height:min(80dvh,600px);border-radius:18px;transform-origin:50% 100%}.break-sheet:popover-open{animation:sheetUp .24s cubic-bezier(.2,1.1,.4,1)}.hs-tag{font-size:10px}.sheet-foot{font-size:10px}.sheet-foot>svg{width:26px}}
@media(max-width:360px){.hs-tag{font-size:9px;padding:2px 5px 2px 4px;gap:2px}.fascia-text h2{font-size:15px}.fascia-hours{display:none}}
@media(max-height:500px){.break-sheet{bottom:12px;max-height:calc(100dvh - 24px);width:378px}.cafe-scene{aspect-ratio:auto;height:calc(100dvh - 100px)}}
@media(prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}}
</style>
