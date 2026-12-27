<template>
  <div class="kuro-cat" aria-hidden="true">
    <canvas ref="canvasEl"></canvas>
  </div>
</template>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { mountKuroCat } from '../lib/kurocat'

const props = withDefaults(defineProps<{ paused?: boolean }>(), { paused: false })

const canvasEl = ref<HTMLCanvasElement | null>(null)
const reduceMotion = typeof window !== 'undefined'
  && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

let handle: { pause(): void; resume(): void; destroy(): void } | null = null
let disposed = false

onMounted(async () => {
  if (!canvasEl.value) return
  try {
    const mounted = await mountKuroCat(canvasEl.value)
    if (disposed) {
      mounted.destroy()
      return
    }
    handle = mounted
    if (props.paused || reduceMotion) mounted.pause()
    else mounted.resume()
  } catch {
    /* 渲染器加载失败时保持空白，不影响猫咖其它功能 */
  }
})

watch(() => props.paused, (paused) => {
  if (!handle || reduceMotion) return
  if (paused) handle.pause()
  else handle.resume()
})

onBeforeUnmount(() => {
  disposed = true
  handle?.destroy()
  handle = null
})
</script>

<style scoped>
.kuro-cat{position:relative;width:100%;height:100%;overflow:hidden}
/* 保持猫爪贴底，裁掉原画布下方的键盘和鼠标。 */
.kuro-cat canvas{position:absolute;left:-71.6px;bottom:-56.5px;width:248.4px;height:220.8px;display:block}
</style>
