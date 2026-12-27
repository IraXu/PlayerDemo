<template>
  <div class="kuro-cat" aria-hidden="true">
    <canvas v-show="ready" ref="canvasEl"></canvas>
    <svg v-if="!ready" viewBox="0 0 144 136">
      <g transform="translate(26 23) scale(.86)"><CafeKeeperArtwork /></g>
    </svg>
  </div>
</template>

<script setup lang="ts">
import { onBeforeUnmount, ref, watch } from 'vue'
import CafeKeeperArtwork from './CafeKeeperArtwork.vue'
import type { mountKuroCat } from '../lib/kurocat'

const props = defineProps<{ paused: boolean }>()
const canvasEl = ref<HTMLCanvasElement>()
const ready = ref(false)
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
let handle: ReturnType<typeof mountKuroCat> | undefined
let loading = false

// 首次进店才下载互动逻辑，之后只暂停和恢复同一个画布。
watch([canvasEl, () => props.paused], async ([canvas, paused]) => {
  if (!canvas || reduceMotion || loading) return
  if (paused) return handle?.pause()
  if (!handle) {
    loading = true
    try {
      const { mountKuroCat } = await import('../lib/kurocat')
      if (canvasEl.value !== canvas || props.paused) return
      handle = mountKuroCat(canvas)
      ready.value = true
    } catch {
      // 离线或画布不可用时继续显示矢量猫。
      return
    } finally {
      loading = false
    }
  }
  handle.resume()
})

onBeforeUnmount(() => handle?.destroy())
</script>

<style scoped>
.kuro-cat { overflow: hidden; }
.kuro-cat svg { display: block; width: 100%; }
/* 保持猫爪贴底，裁掉原画布下方的键盘和鼠标。 */
.kuro-cat canvas {
  position: absolute;
  left: calc(-71.6 / 144 * 100%);
  bottom: calc(-56.5 / 136 * 100%);
  width: calc(248.4 / 144 * 100%);
  height: calc(220.8 / 136 * 100%);
  display: block;
}
</style>
