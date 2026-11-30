<template>
  <aside id="breaks" class="break-menu" :hidden="immersive" aria-label="猫咖">
    <button ref="trigger" class="break-trigger" type="button" title="猫咖 · 来坐一会儿" aria-label="猫咖 · 来坐一会儿" aria-haspopup="dialog" :aria-expanded="opened" aria-controls="break-sheet" @click="openMenu">
      <svg class="cafe-art" viewBox="0 0 60 56" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="cafe-window-light" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="#F9EDD2"/>
            <stop offset="1" stop-color="#E9D2AA"/>
          </linearGradient>
          <clipPath id="cafe-awning-stripes">
            <path d="M8 15C22 11 38 11 52 15L52 21C38 25 22 25 8 21Z"/>
          </clipPath>
        </defs>
        <g class="cafe-items" stroke="#809AAD" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round">
          <!-- 小店与暖光橱窗：猫才是主角，咖啡只是窗台上的小道具 -->
          <ellipse cx="30" cy="50.4" rx="19" ry="2.2" fill="#C7D6DF" stroke="none" opacity=".45"/>
          <path d="M11 21.5h38V49H11Z" fill="#FBFBF5"/>
          <path d="M8 15C22 11 38 11 52 15L52 21C38 25 22 25 8 21Z" fill="#A6BECE"/>
          <g clip-path="url(#cafe-awning-stripes)" stroke="none" fill="#FBFBF5" opacity=".92">
            <path d="M14 9h5v18h-5z"/>
            <path d="M24 8h5v20h-5z"/>
            <path d="M34 8h5v20h-5z"/>
            <path d="M44 9h5v18h-5z"/>
          </g>
          <path d="M8 15C22 11 38 11 52 15L52 21C38 25 22 25 8 21Z"/>

          <rect x="15" y="26" width="21.5" height="16" rx="2.4" fill="url(#cafe-window-light)"/>
          <path d="M15 40.4h21.5" stroke-width="1.1"/>

          <!-- 窗台上打盹的小猫 -->
          <path d="M19.4 40.3c0-1.2 1.3-2 3-2h7.2c1.7 0 3 .8 3 2Z" fill="#D9B9B2" stroke="none"/>
          <g stroke="none" fill="#748791">
            <ellipse cx="26.4" cy="38.2" rx="5.6" ry="3"/>
            <circle cx="21.8" cy="36.4" r="2.3"/>
            <path d="m20.2 34.7-.7-1.6 1.8.7ZM23.4 34.5l.7-1.5-1.8.6Z"/>
            <g class="cafe-tail"><path d="M31.1 39.7c1.6.4 2.4-.6 2.2-1.8-.1-.7-.5-1-.6-1.5" fill="none" stroke="#748791" stroke-width="1.3"/></g>
          </g>
          <g stroke="#F9EDD2" stroke-width=".55" fill="none" stroke-linecap="round">
            <path d="M20.7 36.3q.5.5 1 0M22.9 36.3q.5.5 1 0"/>
          </g>

          <!-- 咖啡只是小道具 -->
          <path d="M32.4 37.7h3.4v2.1a1.7 1.7 0 0 1-3.4 0Z" fill="#FBFBF5" stroke-width="1"/>
          <path d="M35.8 38.2c1.1 0 1.5.6 1.1 1.2" fill="none" stroke-width="1"/>
          <path class="cafe-steam" d="M34 36.3q-.7-.9 0-1.8t0-1.6" stroke="#A6BECE" stroke-width=".9"/>

          <path d="M39.5 29.4h8.6V49h-8.6Z" fill="#DDE9EF"/>
          <circle cx="43.8" cy="34.6" r="1.5" fill="url(#cafe-window-light)" stroke-width="1"/>
          <circle cx="46.5" cy="40.2" r=".65" fill="#809AAD" stroke="none"/>

          <path d="M11 21.5h38" stroke="#C9D8E1" stroke-width="1"/>
          <path d="M8 49h44" stroke="#B9CDD8" stroke-width="1.2"/>
          <path d="M38.8 49h9.8v2.2H38.8Z" fill="#C9D9C9" stroke-width="1"/>
        </g>
      </svg>
      <span class="cafe-tip" aria-hidden="true">猫咖</span>
      <i v-if="searching && !found" class="trigger-dot" aria-label="找猫中"></i>
    </button>
    <dialog id="break-sheet" ref="sheet" class="break-sheet" aria-labelledby="break-title" @cancel.prevent="closeMenu" @close="onClosed" @click="onBackdropClick">
      <span class="sheet-awning" aria-hidden="true"></span>
      <header class="sheet-header">
        <div class="sheet-brand">
          <span class="sheet-kicker">WELCOME TO THE CAT CAFÉ</span>
          <h2 id="break-title">猫咖<span class="sheet-open"><i aria-hidden="true"></i>营业中</span></h2>
        </div>
        <button class="sheet-close" type="button" aria-label="关闭猫咖" @click="closeMenu"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><path d="m7 7 10 10M17 7 7 17"/></svg></button>
      </header>
      <p class="sheet-note">猫店长在窗台打盹，随便坐，不催你。</p>
      <div class="menu-head" aria-hidden="true"><span>今日供应</span><i></i><small>TODAY'S MENU</small></div>
      <div class="break-tools" role="group" aria-label="猫咖功能">
      <button class="break-tool fortune-tool" type="button" title="收一份今天的小小鼓励" @click="choose('fortune')">
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 3h12v18H6Z" fill="#E1ECF3"/><path d="M6 3h12v18H6ZM9 16h6M9 18h4"/><path d="m12 6 1.1 2.2 2.4.4-1.7 1.7.4 2.4-2.2-1.1-2.2 1.1.4-2.4-1.7-1.7 2.4-.4Z" fill="#FBFBF5"/></svg>
        <span class="tool-copy"><strong>今日猫签</strong><small>收一份今天的小小鼓励</small></span><span class="tool-arrow" aria-hidden="true">↗</span>
      </button>
      <button class="break-tool hunt-tool" :class="{ searching: searching && !found, found }" type="button" :title="found ? '明天再来，换个地方见' : searching ? '查看找猫提示' : '在页面角落，找一位同事'" @click="choose('hunt')">
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 10V4l5 3q2-1 4 0l5-3v6q2 2 2 5c0 4-4 6-9 6s-9-2-9-6q0-3 2-5Z" fill="#F2F0E5"/><path d="M5 10V4l5 3q2-1 4 0l5-3v6q2 2 2 5c0 4-4 6-9 6s-9-2-9-6q0-3 2-5ZM8 13v1m8-1v1m-5 3h2"/><path v-if="found" d="m15 20 2 2 5-5" class="found-tick"/></svg>
        <span class="tool-copy"><strong>{{ found ? '已找到猫' : searching ? '找猫中' : '找找小猫' }}</strong><small>{{ found ? '明天换个地方见' : searching ? '看看它留下的线索' : '发现躲在角落的小同事' }}</small></span><span class="tool-arrow" aria-hidden="true">↗</span>
        <i v-if="searching && !found" class="search-dot" aria-hidden="true"></i>
      </button>
      <button class="break-tool share-tool" type="button" title="把猫猫工位存成一张卡片" @click="choose('share')">
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M3 4h18v17H3Z" fill="#F9F8EE"/><path d="M6 7h12v9H6Z" fill="#DDEAF2" stroke="none"/><path d="m6 16 4-5 3 3 2-2 3 4" fill="#BECEBF" stroke="none"/><circle cx="15" cy="9" r="1.5" fill="#FBFBF6" stroke="none"/><path d="M3 4h18v17H3ZM9 18h6"/></svg>
        <span class="tool-copy"><strong>工位卡片</strong><small>把此刻的画面带走</small></span><span class="tool-arrow" aria-hidden="true">↗</span>
      </button>
      <button class="break-tool tree-tool" type="button" title="把心事悄悄留在树洞" @click="choose('tree')">
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 21V10a6 6 0 0 1 12 0v11Z" fill="#D5E0D2"/><path d="M6 21V10a6 6 0 0 1 12 0v11M4 21h16M12 5v3"/><path d="M9 21v-6a3 3 0 0 1 6 0v6" fill="#8FAA94" stroke="none"/><path d="M6 12Q1 11 2 6q5 0 4 6ZM18 10q0-5 5-5 0 5-5 5Z" fill="#B3C9B4" stroke="none"/></svg>
        <span class="tool-copy"><strong>树洞</strong><small>有些心事，悄悄说给它听</small></span><span class="tool-arrow" aria-hidden="true">↗</span>
      </button>
      </div>
      <footer class="sheet-foot" aria-hidden="true"><span>猫咖 · 全天营业</span></footer>
    </dialog>
  </aside>
</template>
<script setup lang="ts">
import { onBeforeUnmount, ref, watch } from 'vue'
const props = defineProps<{ searching: boolean; found: boolean; immersive: boolean }>()
type BreakAction = 'fortune' | 'hunt' | 'share' | 'tree'
const emit = defineEmits<{ action: [value: BreakAction] }>()
const sheet = ref<HTMLDialogElement>()
const trigger = ref<HTMLButtonElement>()
const opened = ref(false)
let previousOverflow: string | undefined
function openMenu() {
  if (props.immersive || !sheet.value || sheet.value.open) return
  previousOverflow = document.body.style.overflow
  document.body.style.overflow = 'hidden'
  sheet.value.showModal()
  opened.value = true
}
function releaseScroll() {
  if (previousOverflow === undefined) return
  document.body.style.overflow = previousOverflow
  previousOverflow = undefined
}
function closeMenu() {
  sheet.value?.close()
  opened.value = false
  releaseScroll()
}
function onClosed() {
  opened.value = Boolean(sheet.value?.open)
  if (!opened.value) releaseScroll()
}
function choose(action: BreakAction) {
  closeMenu()
  emit('action', action)
}
function onBackdropClick(event: MouseEvent) {
  if (event.target !== sheet.value) return
  const bounds = sheet.value.getBoundingClientRect()
  if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) closeMenu()
}
watch(() => props.immersive, immersive => { if (immersive) closeMenu() })
onBeforeUnmount(closeMenu)
</script>
<style scoped>
.break-menu{position:fixed;right:20px;bottom:calc(52px + env(safe-area-inset-bottom));z-index:20;color:#809AAD}
.break-menu[hidden]{display:none}
.break-trigger{position:relative;display:grid;place-items:center;width:60px;height:54px;padding:1px 3px 0;border:0;border-radius:12px;background:none;font-family:inherit;cursor:pointer;transition:background .2s,transform .15s}
.cafe-art{display:block;width:100%;height:100%;overflow:visible}
.cafe-items{transform-origin:50% 100%;transition:transform .3s cubic-bezier(.34,1.56,.64,1)}
@media(hover:hover){.break-trigger:hover{background:#F1F5F0}.break-trigger:hover .cafe-items{transform:translateY(-2px)}}
.break-trigger:active{transform:scale(.96)}
.break-trigger:active .cafe-items{transform:translateY(0)}
.cafe-tip{position:absolute;right:calc(100% + 6px);top:50%;transform:translate(5px,-50%);padding:5px 9px;border:1px solid #D8E3E7;border-radius:999px;background:#FAFBF7;color:#7896AA;font-size:10px;line-height:1;letter-spacing:.04em;white-space:nowrap;opacity:0;pointer-events:none;transition:opacity .18s,transform .18s}
.cafe-tip::after{content:'';position:absolute;right:-4px;top:50%;width:7px;height:7px;margin-top:-3.5px;background:#FAFBF7;border-top:1px solid #D8E3E7;border-right:1px solid #D8E3E7;transform:rotate(45deg)}
@media(hover:hover){.break-trigger:hover .cafe-tip{opacity:1;transform:translate(0,-50%)}}
.break-trigger:focus-visible .cafe-tip{opacity:1;transform:translate(0,-50%)}
.cafe-steam{transform-box:fill-box;transform-origin:50% 100%;animation:steamRise 3.6s ease-out infinite}
.cafe-tail{transform-box:fill-box;transform-origin:0 60%}
@media(hover:hover){.break-trigger:hover .cafe-tail{animation:cafeTail 1.8s ease-in-out infinite}}
/* 触屏没有悬停：小场景轻轻起伏一下，提示可以点开 */
@media(hover:none){.cafe-items{animation:cafeBob 6s ease-in-out infinite}.break-trigger:active .cafe-items{animation:none;transform:translateY(1px)}}
.trigger-dot{position:absolute;right:4px;top:2px;width:5px;height:5px;border-radius:50%;background:#86A791;animation:dotPulse 2.2s ease-in-out infinite}
.break-sheet{position:fixed;inset:auto 24px 128px auto;transform-origin:100% 100%;margin:0;width:312px;max-width:calc(100vw - 32px);max-height:calc(100dvh - 32px);overflow:auto;padding:0 14px 12px;border:1px solid #E5DCC8;border-radius:16px;background:#FCFAF3;color:#5F7A8B;box-shadow:0 16px 36px #3F5A4E12;overscroll-behavior:contain}
.break-sheet::backdrop{background:rgb(41 63 76 / .17)}
.break-sheet[open]{animation:breakOpen .2s ease-out}
.sheet-awning{display:block;height:16px;margin:0 -14px 12px;border-radius:15px 15px 0 0;background:repeating-linear-gradient(90deg,#A9C0CE 0 15px,#FBF6E9 15px 30px);box-shadow:inset 0 -1px 0 #D8CEB8}
.sheet-header{display:flex;align-items:flex-start;justify-content:space-between;gap:16px;padding:12px 8px 11px;border-bottom:1px dashed #E3DAC6}
.sheet-brand{display:flex;flex-direction:column;gap:5px;min-width:0}
.sheet-kicker{display:block;font-size:7px;letter-spacing:.14em;color:#A4B2B8}
.sheet-header h2{display:flex;align-items:center;gap:8px;margin:0;font-size:19px;font-weight:400;line-height:1.3;letter-spacing:.04em;color:#54727F}
.sheet-open{display:inline-flex;align-items:center;gap:4px;padding:2px 7px;border:1px solid #D8E2D4;border-radius:999px;background:#F1F5EA;color:#7E9884;font-size:8px;font-weight:400;letter-spacing:.08em;line-height:1.5;white-space:nowrap}
.sheet-open i{width:4px;height:4px;border-radius:50%;background:#88A995;animation:openPulse 2.4s ease-in-out infinite}
.sheet-note{margin:9px 8px 11px;font-size:10px;line-height:1.7;color:#98A79F}
.sheet-close{display:grid;place-items:center;align-self:flex-start;width:32px;height:32px;border:0;border-radius:50%;background:transparent;color:#8BA1AE;cursor:pointer;transition:background .16s}
.sheet-close>svg{width:18px;height:18px}
@media(hover:hover){.sheet-close:hover{background:#F3EEDF}}
.menu-head{display:flex;align-items:center;gap:7px;margin:0 8px 3px}
.menu-head span{flex:none;font-size:8.5px;letter-spacing:.14em;color:#A8B5AE}
.menu-head i{flex:1;height:1px;background:repeating-linear-gradient(90deg,#E1D8C3 0 3px,transparent 3px 7px)}
.menu-head small{flex:none;font-size:6.5px;letter-spacing:.16em;color:#BEC7BF}
.break-tools{display:grid;gap:0;margin:0 1px}
.break-tool{position:relative;display:flex;align-items:center;gap:12px;min-height:58px;padding:8px;border:0;border-radius:10px;background:transparent;color:inherit;text-align:left;font-family:inherit;cursor:pointer;transition:background .16s,color .16s}
.break-tool+.break-tool::before{content:'';position:absolute;left:9px;right:9px;top:0;border-top:1px dashed #E8E0CD;pointer-events:none}
.break-tool>svg{display:block;flex:none;width:34px;height:34px;padding:6px;border:1px solid #E7DFCC;border-radius:10px;background:#FBF7EC;stroke:#7E9AAB;stroke-width:1.15;stroke-linecap:round;stroke-linejoin:round;transition:background .16s,border-color .16s}
.tool-copy{display:flex;flex-direction:column;gap:4px;min-width:0}
.tool-copy strong{font-size:12px;font-weight:400;line-height:1.3;letter-spacing:.02em}
.tool-copy small{font-size:10px;line-height:1.4;color:#9BA9A2}
.tool-arrow{margin-left:auto;font-size:11px;color:#B3BFB6}
@media(hover:hover){.break-tool:hover{background:#F6F1E2;color:#4F7080}.break-tool:hover>svg{background:#FFFDF6;border-color:#D8CEB6}}
.break-tool:active{background:#EEE7D5}
.break-tool:focus-visible,.sheet-close:focus-visible,.break-trigger:focus-visible{outline:2px solid #9DBBD0;outline-offset:2px}
.tree-tool{color:#78947C}
.tree-tool>svg{stroke:#88A18C}
@media(hover:hover){.tree-tool:hover{background:#F2F4E4;color:#5D7E62}}
.found-tick{stroke:#6F9277;stroke-width:2;paint-order:stroke;stroke-linecap:round}
.search-dot{position:absolute;left:35px;top:9px;width:4px;height:4px;border-radius:50%;background:#88A995}
.sheet-foot{display:flex;align-items:center;justify-content:center;margin-top:8px;padding-top:9px;border-top:1px dashed #E8E0CD;font-size:8px;letter-spacing:.16em;color:#B0BCB4}
@keyframes breakOpen{from{opacity:0;transform:translateY(7px) rotate(-1.2deg)}to{opacity:1;transform:translateY(0) rotate(0)}}
@keyframes openPulse{0%,100%{box-shadow:0 0 0 0 #88A9954D}60%{box-shadow:0 0 0 3px #88A99500}}
@keyframes steamRise{0%{opacity:0;transform:translateY(3px) scaleY(.5)}28%{opacity:.85}60%,100%{opacity:0;transform:translateY(-3.5px) scaleY(1.15)}}
@keyframes cafeTail{0%,100%{transform:rotate(0)}50%{transform:rotate(7deg)}}
@keyframes cafeBob{0%,86%,100%{transform:none}92%{transform:translateY(-1.5px)}96%{transform:translateY(0)}}
@keyframes dotPulse{0%,100%{box-shadow:0 0 0 0 #86A7914D}55%{box-shadow:0 0 0 4px #86A79100}}
@media(max-width:720px){.break-menu{right:14px;bottom:calc(52px + env(safe-area-inset-bottom))}.break-trigger{width:62px;height:54px}.break-sheet{inset:auto auto calc(12px + env(safe-area-inset-bottom)) 50%;transform:translateX(-50%);width:calc(100% - 24px);max-width:420px;max-height:calc(100dvh - 24px - env(safe-area-inset-bottom));padding:0 14px 14px;border-radius:19px}.break-sheet[open]{animation:sheetOpen .22s ease-out}.sheet-awning{border-radius:18px 18px 0 0}.sheet-header{padding:12px 8px 12px}.break-tool{min-height:58px;padding-inline:10px;gap:13px}.tool-copy strong{font-size:13px}}
@keyframes sheetOpen{from{opacity:0;translate:0 8px}to{opacity:1;translate:0 0}}
@media(prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}}
</style>
