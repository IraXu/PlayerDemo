<template>
  <Teleport to="body">
    <div v-if="mounted" v-show="open" class="cat-play-overlay" role="dialog" aria-modal="true" aria-label="和猫玩">
      <iframe
        v-if="!failed"
        :key="attempt"
        ref="frameRef"
        :inert="!ready"
        class="cat-play-frame"
        :src="src"
        title="和猫玩"
        allow="autoplay; fullscreen; clipboard-write"
        @load="onFrameLoad"
      ></iframe>
      <div v-if="!ready" class="play-wait">
        <p role="status">{{ failed ? '游戏加载失败，请检查网络后重试' : '小猫正在准备玩具…' }}</p>
        <div>
          <button type="button" @click="close">返回猫咖</button>
          <button v-if="failed || slow" type="button" @click="retry">重新加载</button>
        </div>
      </div>
    </div>
  </Teleport>
</template>
<script setup lang="ts">
import { nextTick, onBeforeUnmount, ref, watch } from 'vue'

const props = defineProps<{ open: boolean }>()
const emit = defineEmits<{ 'update:open': [value: boolean] }>()

const frameRef = ref<HTMLIFrameElement>()
const mounted = ref(false)
defineExpose({ mounted })
const src = `${import.meta.env.BASE_URL}cat-play/index.html#play`
const ready = ref(false)
const failed = ref(false)
const slow = ref(false)
const attempt = ref(0)
let timer = 0

function waitForFrame() {
  clearTimeout(timer)
  slow.value = false
  timer = window.setTimeout(() => { slow.value = true }, 8000)
}
function retry() {
  failed.value = false
  attempt.value++
  waitForFrame()
}
let savedOverflow = ''
let locked = false

function close() {
  emit('update:open', false)
}

function send(type: 'cat-play:pause' | 'cat-play:resume') {
  frameRef.value?.contentWindow?.postMessage({ type }, window.location.origin)
}

function onFrameLoad() {
  // 模块或样式下载失败也会触发 iframe load。成功时仍等游戏实际画完首帧。
  const doc = frameRef.value?.contentDocument
  if (!doc?.documentElement.classList.contains('live') || !doc.querySelector<HTMLLinkElement>('link[rel="stylesheet"]')?.sheet) {
    clearTimeout(timer)
    ready.value = false
    failed.value = true
    return
  }
  if (!props.open) send('cat-play:pause')
}

function onMessage(event: MessageEvent) {
  if (event.origin !== location.origin || event.source !== frameRef.value?.contentWindow) return
  if (event.data?.type === 'cat-play:close' && props.open) close()
  if (event.data?.type === 'cat-play:ready' && !failed.value) {
    clearTimeout(timer)
    ready.value = true
    if (!props.open) send('cat-play:pause')
  }
}

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape') {
    event.preventDefault()
    close()
  }
}

function lock(lockedNow: boolean) {
  if (lockedNow === locked) return
  if (lockedNow) {
    savedOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    locked = true
    document.addEventListener('keydown', onKeydown)
  } else {
    document.body.style.overflow = savedOverflow
    locked = false
    document.removeEventListener('keydown', onKeydown)
  }
}

window.addEventListener('message', onMessage)
watch(
  () => props.open,
  (value) => {
    lock(value)
    if (value) {
      mounted.value = true
      if (!ready.value && !failed.value) waitForFrame()
      nextTick(() => {
        if (!props.open) return
        send('cat-play:resume')
      })
    } else {
      clearTimeout(timer)
      // 先暂停 iframe 的动画和音频，再隐藏；下次打开时继续使用同一个页面。
      if (mounted.value) send('cat-play:pause')
    }
  },
  { immediate: true },
)
onBeforeUnmount(() => {
  clearTimeout(timer)
  window.removeEventListener('message', onMessage)
  lock(false)
  send('cat-play:pause')
})
</script>
<style scoped>
.cat-play-overlay {
  position: fixed;
  inset: 0;
  z-index: 3000;
  background: #eaeaea;
  overflow: hidden;
  overscroll-behavior: contain;
}
.cat-play-frame {
  display: block;
  width: 100%;
  height: 100%;
  border: 0;
  background: #eaeaea;
}
.play-wait {
  position: absolute;
  inset: 0;
  display: grid;
  place-content: center;
  text-align: center;
  color: #4c4c4a;
  background: #eaeaea;
}
.play-wait button {
  min-height: 44px;
  margin: 0 5px;
  padding: 0 18px;
  border: 0;
  border-radius: 22px;
  color: inherit;
  background: #f6f6f3;
  font: inherit;
  cursor: pointer;
}
</style>
