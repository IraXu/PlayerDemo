<template>
  <aside id="breaks" class="break-menu" :hidden="immersive" aria-label="猫咖">
    <button ref="trigger" class="break-trigger" type="button" title="猫咖 · 来坐一会儿" aria-label="猫咖 · 来坐一会儿" aria-haspopup="dialog" :aria-expanded="opened" aria-controls="break-sheet" popovertarget="break-sheet" popovertargetaction="toggle">
      <WinterCafeArtwork compact />
      <i v-if="searching && !found" class="trigger-dot" aria-label="找猫中"></i>
    </button>
    <section id="break-sheet" ref="sheet" popover="auto" role="dialog" class="break-sheet" aria-labelledby="break-title" @toggle="onToggle">
      <header class="sheet-header">
        <CafeCounterArtwork />
        <div class="cafe-sign"><span class="sign-eyebrow">CHESTNUT'S CAFÉ</span><h2 id="break-title">栗子的猫咖</h2><p>一杯热的，一会儿闲的。</p><span class="open-sign"><i aria-hidden="true"></i>冬日营业中</span></div>
        <button class="sheet-close" type="button" aria-label="关闭猫咖" autofocus @click="closeMenu"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><path d="m7 7 10 10M17 7 7 17"/></svg></button>
      </header>
      <div class="menu-heading" aria-hidden="true"><PawPrintIcon :size="11" /><span>今日小单</span><i></i><small>FOR YOUR BREAK</small></div>
      <div class="break-tools" role="group" aria-label="猫咖功能">
      <button class="break-tool fortune-tool" type="button" title="收一份今天的小小鼓励" @click="choose('fortune')">
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 3h12v18H6Z" fill="#E4E8D5"/><path d="M6 3h12v18H6ZM9 16h6M9 18h4"/><path d="m12 6 1.1 2.2 2.4.4-1.7 1.7.4 2.4-2.2-1.1-2.2 1.1.4-2.4-1.7-1.7 2.4-.4Z" fill="#FFFDF0"/></svg>
        <span class="tool-copy">
          <span class="tool-line"><strong>今日猫签</strong><i class="tool-leader" aria-hidden="true"></i><span class="menu-number" aria-hidden="true">01</span><span class="tool-arrow" aria-hidden="true">↗</span></span>
          <small>拆开今天的小小鼓励</small>
        </span>
      </button>
      <button class="break-tool hunt-tool" :class="{ searching: searching && !found, found }" type="button" :title="found ? '明天再来，换个地方见' : searching ? '查看找猫提示' : '在页面角落，找一位同事'" @click="choose('hunt')">
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 10V4l5 3q2-1 4 0l5-3v6q2 2 2 5c0 4-4 6-9 6s-9-2-9-6q0-3 2-5Z" fill="#F2F0E5"/><path d="M5 10V4l5 3q2-1 4 0l5-3v6q2 2 2 5c0 4-4 6-9 6s-9-2-9-6q0-3 2-5ZM8 13v1m8-1v1m-5 3h2"/><path v-if="found" d="m15 20 2 2 5-5" class="found-tick"/></svg>
        <span class="tool-copy">
          <span class="tool-line"><strong>{{ found ? '已找到猫' : searching ? '找猫中' : '找找小猫' }}</strong><i class="tool-leader" aria-hidden="true"></i><span class="menu-number" aria-hidden="true">02</span><span class="tool-arrow" aria-hidden="true">↗</span></span>
          <small>{{ found ? '明天换个地方见' : searching ? '看看它留下的线索' : '发现躲着摸鱼的小猫' }}</small>
        </span>
        <i v-if="searching && !found" class="search-dot" aria-hidden="true"></i>
      </button>
      <button class="break-tool share-tool" type="button" title="把猫猫工位存成一张卡片" @click="choose('share')">
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M3 4h18v17H3Z" fill="#FFFAED"/><path d="M6 7h12v9H6Z" fill="#E2E8DB" stroke="none"/><path d="m6 16 4-5 3 3 2-2 3 4" fill="#A9BC9E" stroke="none"/><circle cx="15" cy="9" r="1.5" fill="#FBFBF6" stroke="none"/><path d="M3 4h18v17H3ZM9 18h6"/></svg>
        <span class="tool-copy">
          <span class="tool-line"><strong>工位卡片</strong><i class="tool-leader" aria-hidden="true"></i><span class="menu-number" aria-hidden="true">03</span><span class="tool-arrow" aria-hidden="true">↗</span></span>
          <small>把此刻的画面带走</small>
        </span>
      </button>
      <button class="break-tool tree-tool" type="button" title="把心事悄悄留在树洞" @click="choose('tree')">
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 21V10a6 6 0 0 1 12 0v11Z" fill="#D5E0D2"/><path d="M6 21V10a6 6 0 0 1 12 0v11M4 21h16M12 5v3"/><path d="M9 21v-6a3 3 0 0 1 6 0v6" fill="#8FAA94" stroke="none"/><path d="M6 12Q1 11 2 6q5 0 4 6ZM18 10q0-5 5-5 0 5-5 5Z" fill="#B3C9B4" stroke="none"/></svg>
        <span class="tool-copy">
          <span class="tool-line"><strong>暖冬树洞</strong><i class="tool-leader" aria-hidden="true"></i><span class="menu-number" aria-hidden="true">04</span><span class="tool-arrow" aria-hidden="true">↗</span></span>
          <small>心事也有暖和的落脚处</small>
        </span>
      </button>
      </div>
      <footer class="sheet-foot"><span class="keeper-stamp" aria-hidden="true">栗子<br>留座</span><span>不赶时间，坐一会儿再走。</span><svg viewBox="0 0 30 20" fill="none" aria-hidden="true"><path d="M6 4h14v8q-7 8-14 0ZM20 6q10-1 5 6h-5M3 18h23" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"/></svg></footer>
    </section>
  </aside>
</template>
<script setup lang="ts">
import { onBeforeUnmount, ref, watch } from 'vue'
import WinterCafeArtwork from './WinterCafeArtwork.vue'
import CafeCounterArtwork from './CafeCounterArtwork.vue'
import { PawPrintIcon } from '../ui/icons'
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
.break-sheet{box-sizing:border-box;position:fixed;inset:auto 24px calc(122px + env(safe-area-inset-bottom)) auto;margin:0;width:312px;max-width:calc(100vw - 24px);max-height:calc(100dvh - 142px - env(safe-area-inset-bottom));overflow:auto;padding:0;border:1px solid #D1CDBA;border-radius:15px;background:#FBF8ED;color:#52644E;box-shadow:0 12px 36px #35473324,0 2px 6px #3547330D;overscroll-behavior:contain;scrollbar-width:thin;scrollbar-color:#BEC5AE transparent;transform-origin:100% 100%}.break-sheet:popover-open{animation:cafeEnter .2s ease-out}.break-sheet::backdrop{background:transparent;pointer-events:none}
.sheet-header{position:sticky;top:0;z-index:2;height:116px;overflow:hidden;background:#EDE5D1}.sheet-header>.cafe-counter{position:absolute;inset:0}.cafe-sign{position:relative;padding:18px 0 0 18px;pointer-events:none}.sign-eyebrow{display:block;line-height:1.2;font:7px Georgia,serif;letter-spacing:.14em;color:#8C8064}.cafe-sign h2{margin:5px 0;line-height:1.25;font-family:'Songti SC','STSong',serif;font-size:21px;font-weight:600;letter-spacing:.07em;color:#4F634E}.cafe-sign p{margin:0;font-size:10px;color:#8D816A}.open-sign{display:inline-flex;align-items:center;gap:4px;margin-top:6px;line-height:1.2;font-size:8px;color:#7D8A6B}.open-sign i{width:4px;height:4px;border-radius:50%;background:#8A9D73}.sheet-close{position:absolute;right:3px;top:4px;display:grid;place-items:center;width:44px;height:44px;padding:14px;border:0;border-radius:50%;background:none;color:#7B8975;cursor:pointer}.sheet-close svg{width:16px;height:16px;background:#F9F6EA;border-radius:50%;box-shadow:0 0 0 5px #F9F6EA}
.menu-heading{display:flex;align-items:center;gap:8px;padding:14px 18px 4px}.menu-heading>svg{flex:none;color:#AC9E7C}.menu-heading>span{font-size:10px;letter-spacing:.12em;color:#7F896D}.menu-heading i{flex:1;border-top:1px solid #E0DFCF}.menu-heading small{font:7px Georgia,serif;letter-spacing:.06em;color:#9CA18B}
.break-tools{padding:0 12px 4px}.break-tool{box-sizing:border-box;position:relative;display:flex;align-items:center;gap:10px;min-height:55px;width:100%;padding:9px 6px;border:0;border-bottom:1px dashed #DDDCC9;border-radius:0;background:transparent;text-align:left;color:#54674D;font-family:inherit;cursor:pointer;transition:background .16s,transform .16s}.break-tool:last-child{border-bottom:0}.break-tool>svg{width:27px;height:27px;flex:none;padding:3px;background:#ECEEDE;border-radius:8px;stroke:#7C8C66;stroke-width:1.2;stroke-linecap:round;stroke-linejoin:round}.fortune-tool>svg{background:#F0E6CE;stroke:#9B8456}.share-tool>svg{background:#EDE4D9;stroke:#9A8166}.tree-tool>svg{background:#E4EBDA}
.tool-copy{display:flex;flex-direction:column;gap:4px;flex:1;min-width:0}.tool-line{display:flex;align-items:baseline;gap:6px;min-width:0}.tool-line strong{flex:none;font-size:12px;font-weight:500;letter-spacing:.04em}.tool-leader{flex:1;min-width:6px;border-bottom:1px dotted #D8D2BC;transform:translateY(-3px)}.menu-number{font:italic 10px Georgia,serif;color:#B3A986}.tool-arrow{font-size:11px;color:#A7AE94;transition:transform .16s,color .16s}.tool-copy small{font-size:10px;color:#869177;line-height:1.4}.found-tick{stroke:#638269;stroke-width:2}.search-dot{position:absolute;left:28px;top:10px;width:5px;height:5px;border-radius:50%;background:#B38153}.searching .tool-line strong,.found .tool-line strong{color:#967347}
.sheet-foot{display:flex;align-items:center;gap:9px;padding:9px 18px;border-top:1px solid #E4E3D1;background:repeating-linear-gradient(90deg,#F1F1E4 0 6px,#F5F4E8 6px 12px);color:#8D987C;font-size:9px}.keeper-stamp{display:grid;place-content:center;width:27px;height:27px;flex:none;border:1px solid #AA8B6E;border-radius:50%;color:#AA8B6E;font-family:'Songti SC',serif;font-size:8px;line-height:1.1;text-align:center;transform:rotate(-10deg)}.sheet-foot>svg{width:24px;height:19px;margin-left:auto;color:#9FAD8C}
@media(hover:hover){.break-trigger:hover>.winter-cafe-art{transform:translateY(-2px)}.break-tool:hover{background:#F1EEE0}.break-tool:hover .tool-line strong{color:#405D49}.break-tool:hover .tool-arrow{transform:translate(1px,-1px);color:#8B7D5E}.sheet-close:hover{color:#4E6546}}
.break-tool:active{background:#E9E5D2}.break-tool:focus-visible,.sheet-close:focus-visible,.break-trigger:focus-visible{outline:2px solid #8EA27A;outline-offset:-2px}
@keyframes cafeEnter{from{opacity:0;translate:0 5px;scale:.98}to{opacity:1;translate:0;scale:1}}
@media(max-width:620px){.break-menu{right:10px;bottom:calc(36px + env(safe-area-inset-bottom))}.break-trigger,.break-trigger>.winter-cafe-art{width:72px;height:64px}.break-sheet{right:12px;bottom:calc(106px + env(safe-area-inset-bottom));width:min(360px,calc(100vw - 24px));max-height:min(470px,calc(100dvh - 124px - env(safe-area-inset-bottom)));border-radius:16px}.sheet-header{height:118px}.cafe-sign{padding-left:20px}.break-tools{padding-inline:14px}.break-tool{min-height:59px;gap:12px}.tool-line strong{font-size:13px}.tool-copy small{font-size:11px}.menu-number{font-size:11px}.menu-heading{padding-inline:20px}.sheet-foot{font-size:10px}.sheet-foot>svg{width:26px}}
@media(max-height:500px){.break-sheet{bottom:12px;max-height:calc(100dvh - 24px);width:312px}.sheet-header{height:90px}.cafe-sign{padding-top:12px}.sign-eyebrow{font-size:6px}.cafe-sign h2{font-size:18px}.open-sign{margin-top:5px}.break-tools{padding-bottom:0}.break-tool{min-height:49px}.menu-heading{padding-top:9px}}
@media(prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}}
</style>
