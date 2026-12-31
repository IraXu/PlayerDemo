<template>
  <div class="player-cache" :class="{ classic: !standalone, complete, failed }">
    <div class="pc-row">
      <svg class="pc-icon" viewBox="0 0 40 40" fill="none" aria-hidden="true">
        <circle cx="20" cy="20" r="18" fill="currentColor" opacity=".08" />
        <circle v-if="!complete && !failed" cx="20" cy="20" r="18" stroke="currentColor" opacity=".16" stroke-width="3" />
        <circle v-if="!complete && !failed" class="pc-ring" cx="20" cy="20" r="18" pathLength="100"
          :stroke-dasharray="cache.percent + ' 100'" transform="rotate(-90 20 20)" stroke="currentColor" stroke-width="3" />
        <g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.6">
          <path v-if="failed" d="M20 12v10m0 5v.2" />
          <path v-else-if="complete" d="m12.5 20 5 5 10-11" />
          <path v-else-if="cache.busy" d="M20 12v14m-6-6 6 6 6-6" />
          <path v-else d="M16 13.8q0-1.6 1.5-.7l10.1 6.1q1.3.8 0 1.6l-10.1 6.1q-1.5.9-1.5-.7Z"
            stroke="none" fill="currentColor" />
        </g>
      </svg>
      <div class="pc-info">
        <strong role="status">{{ status }}</strong>
        <div v-if="available" role="progressbar" aria-label="播放器缓存进度"
          aria-valuemin="0" aria-valuemax="100" :aria-valuenow="cache.percent" :aria-valuetext="progressText">
          <span v-if="!standalone && partial">{{ cache.percent }}%</span>
          <span>{{ cache.filesCached }} / {{ cache.filesTotal }} 项</span>
          <span v-if="size">{{ size }}</span>
        </div>
      </div>
      <button v-if="action" type="button" class="pc-action" :aria-haspopup="willConfirm ? 'dialog' : undefined"
        aria-describedby="player-cache-hint" @click="act">{{ action }}</button>
    </div>
    <div id="player-cache-hint" class="pc-guide">
      <template v-if="complete"><span>播放器组件已全部缓存。</span><span>若遇到黑屏或加载异常，可尝试重新下载。</span></template>
      <span v-else>{{ hint }}</span>
      <button v-if="partial" class="pc-repair" type="button" aria-haspopup="dialog" @click="confirming = true">重新下载</button>
    </div>
  </div>

  <SettingsSheet v-if="confirming" title="重新下载播放器组件？" @close="confirming = false">
    <p class="pc-note">
      将重新下载全部 {{ cache.filesTotal }} 个组件<span v-if="cache.totalBytes">（约 {{ formatBytes(cache.totalBytes) }}）</span>。新文件校验通过后才会替换本地缓存，不影响当前播放。
    </p>
    <div class="pc-actions">
      <button type="button" autofocus @click="confirming = false">取消</button>
      <button type="button" @click="confirmDownload">确认下载</button>
    </div>
  </SettingsSheet>
</template>
<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import SettingsSheet from '../room/SettingsSheet.vue'
import { cancelPlayerDownload, downloadPlayerAssets, playerCache as cache, refreshPlayerCacheStatus } from '../playerCache'

const props = defineProps<{ standalone?: boolean }>()
const confirming = ref(false)
const available = computed(() => cache.ready && cache.supported && !cache.readError)
const failed = computed(() => !!cache.error || cache.readError)
const idle = computed(() => available.value && !failed.value && !cache.busy)
const complete = computed(() => idle.value && cache.filesCached === cache.filesTotal)
const partial = computed(() => idle.value && !complete.value && cache.filesCached > 0)
const willConfirm = computed(() => complete.value || (failed.value && !cache.readError && cache.replacing))

function formatBytes(bytes: number) {
  if (bytes < 1024 * 100) return (bytes ? Math.max(1, Math.round(bytes / 1024)) : 0) + ' KB'
  return (bytes / 1024 / 1024).toFixed(1) + ' MB'
}

const size = computed(() => {
  if (!cache.totalBytes) return ''
  if (!cache.filesCached && !cache.busy) return '共 ' + formatBytes(cache.totalBytes)
  return formatBytes(cache.cachedBytes)
})
const progressText = computed(() => `${cache.percent}%，共 ${cache.filesTotal} 项，已缓存 ${cache.filesCached} 项`)
const status = computed(() => {
  if (!cache.supported) return '无法使用本地缓存'
  if (!cache.ready) return '正在检查缓存…'
  if (cache.readError) return '无法读取缓存'
  if (cache.error) return cache.replacing ? '重新下载失败' : '下载未完成'
  if (cache.phase === 'preparing') return '准备下载…'
  if (cache.busy) return '下载中 ' + cache.percent + '%'
  if (!props.standalone) return '播放器缓存'
  if (complete.value) return '已就绪'
  return cache.filesCached ? '已缓存 ' + cache.percent + '%' : '尚未缓存'
})

const hint = computed(() => {
  if (!cache.supported) return '当前浏览器不支持缓存管理，仍可尝试在线播放。'
  if (!cache.ready) return '正在读取本机的播放器组件。'
  if (cache.readError) return '请检查网络和浏览器存储权限后重试。'
  if (cache.error) return (cache.replacing && cache.filesCached ? '已保留本地缓存。' : '') + cache.error
  if (cache.busy) return '可以离开设置，下载会在当前页面继续。'
  if (partial.value) return '播放时按需下载。黑屏时可'
  return '播放时会自动下载，也可以提前缓存。'
})

const action = computed(() => {
  if (!cache.supported || !cache.ready) return ''
  if (cache.busy) return '取消'
  if (failed.value) return '重试'
  if (complete.value) return '重新下载'
  return partial.value ? '补全缓存' : '下载全部'
})

function confirmDownload() {
  confirming.value = false
  void downloadPlayerAssets(true)
}

function act() {
  if (cache.busy) cancelPlayerDownload()
  else if (cache.readError) {
    cache.ready = false
    void refreshPlayerCacheStatus()
  } else if (willConfirm.value) confirming.value = true
  else void downloadPlayerAssets()
}

let refreshTimer: number
onMounted(() => {
  void refreshPlayerCacheStatus()
  window.addEventListener('online', refreshPlayerCacheStatus)
  refreshTimer = window.setInterval(() => {
    if (!document.hidden && cache.ready && !cache.readError) void refreshPlayerCacheStatus()
  }, 2000)
})
onBeforeUnmount(() => {
  window.clearInterval(refreshTimer)
  window.removeEventListener('online', refreshPlayerCacheStatus)
})
</script>
<style scoped>
.player-cache {
  --action: var(--blue, #416885);
  --status: var(--action);
  padding: 10px 0;
  text-align: left;
  font-variant-numeric: tabular-nums;
  container-type: inline-size;
  scroll-margin-bottom: var(--tab-space, 0px);
}
.classic {
  padding: 12px 6px;
  border-top: 1px solid #15304d20;
}
.classic .pc-info strong { font-size: 14px; font-weight: 500; }
.classic .pc-guide { font-size: 12px; }
.complete { --status: #14735f; }
.failed { --status: #af463e; }
.pc-row {
  display: flex;
  align-items: center;
  gap: 11px;
}
.pc-icon {
  flex: none;
  width: 40px;
  height: 40px;
  color: var(--status);
}
.pc-info { flex: 1; min-width: 0; }
.pc-info strong {
  display: block;
  font-size: 16px;
  font-weight: 600;
  line-height: 1.4;
}
.pc-info [role=progressbar] {
  display: flex;
  flex-wrap: wrap;
  gap: 2px 7px;
  font-size: 13px;
  margin-top: 3px;
  color: #536d83;
  line-height: 1.4;
}
.pc-info span { white-space: nowrap; }
.pc-info span + span::before {
  content: '·';
  margin-right: 7px;
}
button {
  appearance: none;
  border: 0;
  font: inherit;
  background: none;
  padding: 0;
  color: var(--action);
  touch-action: manipulation;
}
.pc-action {
  flex: none;
  padding: 0 15px;
  min-height: 44px;
  min-width: 80px;
  border-radius: 24px;
  background: #eaf4fc;
  font-size: 14px;
  font-weight: 600;
}
.classic .pc-action { border-radius: 10px; background: #eaf1f6; }
.pc-guide {
  margin-top: 6px;
  font-size: 13px;
  line-height: 1.55;
  color: #566f84;
  overflow-wrap: anywhere;
  text-wrap: pretty;
}
.complete .pc-guide span {
  display: inline-block;
  max-width: 100%;
}
.pc-repair {
  position: relative;
  margin-left: .2em;
  font-weight: 600;
}
.pc-repair::before {
  content: '';
  position: absolute;
  inset: -6px 0 -13px;
}
.failed .pc-info strong,
.failed .pc-guide { color: var(--status); }
.pc-note {
  margin: 0 0 20px;
  font-size: 15px;
  line-height: 1.7;
}
.pc-actions {
  display: flex;
  gap: 10px;
}
.pc-actions button {
  flex: 1;
  min-height: 48px;
  border-radius: 24px;
  font-size: 16px;
  font-weight: 600;
  color: var(--sheet-blue);
  background: #e6f1f9;
}
.pc-actions button:last-child {
  background: var(--sheet-blue);
  color: white;
}
@container (max-width: 285px) {
  .pc-row { gap: 8px; }
  .pc-icon { width: 34px; height: 34px; }
  .pc-action { padding-inline: 10px; }
  .pc-info strong { font-size: 15px; }
  .pc-info [role=progressbar] { font-size: 12px; gap: 2px 4px; }
  .pc-info span + span::before { margin-right: 4px; }
}
@media (hover: hover) {
  .pc-action:hover { background: #ddecf7; }
  .pc-repair:hover { text-decoration: underline; }
}
@media (prefers-reduced-motion: no-preference) {
  .pc-ring { transition: stroke-dasharray .22s ease; }
  .pc-action { transition: transform .15s ease, background .15s ease; }
  .pc-action:active { transform: scale(.96); }
}
</style>
