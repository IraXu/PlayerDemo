<template>
  <Teleport to="body">
    <div v-if="open" class="cat-play-overlay" role="dialog" aria-modal="true" aria-label="和猫玩">
      <iframe
        ref="frameRef"
        class="cat-play-frame"
        :src="src"
        title="和猫玩"
        allow="autoplay; fullscreen; clipboard-write"
      ></iframe>
    </div>
  </Teleport>
</template>
<script setup lang="ts">
import { computed, onBeforeUnmount, ref, watch } from 'vue'

const props = defineProps<{ open: boolean }>()
const emit = defineEmits<{ 'update:open': [value: boolean] }>()

const frameRef = ref<HTMLIFrameElement>()
const src = computed(() => `${import.meta.env.BASE_URL}cat-play/index.html#play`)
let savedOverflow = ''
let locked = false

function close() {
  emit('update:open', false)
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

watch(() => props.open, (value) => lock(value), { immediate: true })
onBeforeUnmount(() => lock(false))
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
