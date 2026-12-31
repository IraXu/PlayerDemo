<template>
  <Teleport to="body">
    <div v-if="mounted" v-show="open" class="cat-play-overlay" role="dialog" aria-modal="true" aria-label="和猫玩">
      <iframe
        ref="frameRef"
        class="cat-play-frame"
        :src="src"
        title="和猫玩"
        allow="autoplay; fullscreen; clipboard-write"
        @load="onFrameLoad"
      ></iframe>
    </div>
  </Teleport>
</template>
<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, ref, watch } from 'vue'

const props = defineProps<{ open: boolean }>()
const emit = defineEmits<{ 'update:open': [value: boolean] }>()

const frameRef = ref<HTMLIFrameElement>()
const mounted = ref(false)
defineExpose({ mounted })
const src = computed(() => `${import.meta.env.BASE_URL}cat-play/index.html#play`)
let savedOverflow = ''
let locked = false

function close() {
  emit('update:open', false)
}

function send(type: 'cat-play:pause' | 'cat-play:resume') {
  frameRef.value?.contentWindow?.postMessage({ type }, window.location.origin)
}

function onFrameLoad() {
  // 首次加载前就被关掉时，等页面脚本就绪后再让它进入暂停状态。
  if (!props.open && mounted.value) send('cat-play:pause')
}

function onMessage(event: MessageEvent) {
  if (event.source !== frameRef.value?.contentWindow) return
  if (event.data && event.data.type === 'cat-play:close') close()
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
    window.addEventListener('message', onMessage)
    document.addEventListener('keydown', onKeydown)
  } else {
    document.body.style.overflow = savedOverflow
    locked = false
    window.removeEventListener('message', onMessage)
    document.removeEventListener('keydown', onKeydown)
  }
}

watch(
  () => props.open,
  (value) => {
    lock(value)
    if (value) {
      mounted.value = true
      nextTick(() => {
        if (!props.open) return
        send('cat-play:resume')
      })
    } else {
      // 先暂停 iframe 的动画和音频，再隐藏；下次打开时继续使用同一个页面。
      if (mounted.value) send('cat-play:pause')
    }
  },
  { immediate: true },
)
onBeforeUnmount(() => {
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
</style>
