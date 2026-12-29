<template>
  <div class="settings-entry">
    <button
      class="settings-btn"
      type="button"
      aria-haspopup="dialog"
      :aria-expanded="open"
      @click="open = true"
    >
      <svg class="settings-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M3.5 8h4.2M12.5 8h8M3.5 16h8.3M16.6 16h3.9" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/>
        <circle cx="10" cy="8" r="2" stroke="currentColor" stroke-width="1.3"/>
        <circle cx="14.1" cy="16" r="2" stroke="currentColor" stroke-width="1.3"/>
      </svg>
      <span>设置</span>
    </button>

    <CompanionSettingsPanel v-if="open" v-model:open="open" />
  </div>
</template>
<script setup lang="ts">
import { defineAsyncComponent, ref } from 'vue'
const CompanionSettingsPanel = defineAsyncComponent(() => import('./CompanionSettingsPanel.vue'))
const open = ref(false)
</script>
<style scoped>
/* 入口：沿用页头的排版语言，细分隔线 + 细图标 + 文字，安静但不隐身 */
.settings-entry{display:inline-flex;align-items:center;flex:none;min-height:34px;padding-left:14px;border-left:1px solid #dce6ec}
.settings-btn{display:inline-flex;align-items:center;gap:6px;min-height:28px;margin-left:-6px;padding:0 6px;border:0;border-radius:6px;background:transparent;color:#7f96a6;font-size:11px;letter-spacing:.08em;line-height:1;cursor:pointer;transition:background .18s,color .18s}
.settings-icon{display:block;width:14px;height:14px;color:#7f96a6;transition:color .18s}
@media(hover:hover){.settings-btn:hover{background:#eff4f7;color:#42677f}.settings-btn:hover .settings-icon{color:#5d7f96}}
.settings-btn:active{background:#e6eef3}
.settings-btn[aria-expanded='true']{background:#eaf2f7;color:#42677f}
.settings-btn:focus-visible{outline:2px solid #9fbfd5;outline-offset:2px}
@media(max-width:720px){
  .settings-entry{padding-left:10px}
  .settings-btn{min-height:30px;margin-left:-5px;padding:0 5px;gap:5px;font-size:10.5px}
  .settings-icon{width:13px;height:13px}
}
@media(prefers-reduced-motion:reduce){
  .settings-btn,.settings-icon{transition:none}
}
</style>
