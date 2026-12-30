<template>
  <div class="stream-overlay" @click.stop @dblclick.stop>
    <button class="stop-stream" aria-label="结束观看" title="结束观看" @click="$emit('stop')">
      <CloseIcon />
    </button>
    <Teleport :to="dockTarget || 'body'" :disabled="!docked">
      <div
        class="stream-tools"
        :class="{ docked, mini: !dockTarget }"
        role="group"
        aria-label="播放控制"
        @click.stop
        @dblclick.stop
      >
        <button
          :aria-label="muted ? '开启声音' : '静音'"
          :title="muted ? '开启声音' : '静音'"
          @click="$emit('mute')"
        >
          <VolumeXIcon v-if="muted" /><Volume2Icon v-else />
        </button>
        <input
          type="range"
          min="0"
          max="100"
          :value="muted ? 0 : volume"
          aria-label="音量"
          @input="$emit('volume', Number(($event.target as HTMLInputElement).value))"
        />
        <button :title="quality ? '切换超清' : '切换高清'" @click="$emit('quality', quality ? 0 : 1)">
          {{ quality ? '高清' : '超清' }}
        </button>
        <button aria-label="截图" title="截图" @click="$emit('capture')"><CameraIcon /><span>截图</span></button>
        <button :aria-label="floating ? '退出悬浮窗' : '悬浮窗观看'" title="悬浮窗" @click="$emit('float')">
          <PictureInPictureIcon />
        </button>
        <button :aria-label="fullscreen ? '退出全屏' : '全屏'" title="全屏" @click="$emit('fullscreen')">
          <MinimizeIcon v-if="fullscreen" /><MaximizeIcon v-else />
        </button>
        <button
          class="wand-button"
          title="让设备鸣响并亮灯 6 秒，冷却 30 秒"
          :disabled="busy || cooldown > 0"
          @click="$emit('tease')"
        >
          <TeaserWand />{{ busy ? copy.interactingLabel : cooldown ? cooldown + 's' : copy.interactLabel }}
        </button>
      </div>
    </Teleport>
  </div>
</template>
<script setup lang="ts">
import { computed } from 'vue'
import {
  CameraIcon,
  CloseIcon,
  VolumeXIcon,
  Volume2Icon,
  MaximizeIcon,
  MinimizeIcon,
  PictureInPictureIcon,
} from '../ui/icons'
import { copy } from '../theme'
import TeaserWand from '../components/TeaserWand.vue'
const props = defineProps<{
  dockTarget?: HTMLElement
  muted: boolean
  volume: number
  quality: number
  fullscreen: boolean
  busy: boolean
  cooldown: number
  floating: boolean
}>()
defineEmits<{
  stop: []
  mute: []
  volume: [value: number]
  quality: [value: number]
  capture: []
  fullscreen: []
  tease: []
  float: []
}>()
const docked = computed(() => Boolean(props.dockTarget) && !props.fullscreen)
</script>
<style scoped>
.stream-overlay {
  position: absolute;
  inset: 0;
  z-index: 7;
  pointer-events: none;
  color: white;
}
button {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  color: inherit;
  border: none;
  background: none;
  pointer-events: auto;
  border-radius: 30px;
  padding: 0 12px;
  min-width: 44px;
  height: 44px;
  white-space: nowrap;
  font-weight: 600;
}
.stop-stream {
  position: absolute;
  top: 14px;
  right: 14px;
  background: #122646bf;
}
.stream-tools {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px;
  color: white;
  pointer-events: auto;
  background: #122646bf;
  border-radius: 40px;
  position: absolute;
  bottom: max(14px, env(safe-area-inset-bottom));
  left: 50%;
  transform: translateX(-50%);
}
.stream-tools.docked {
  position: relative;
  inset: auto;
  transform: none;
  background: white;
  margin: 0 auto;
  max-width: 980px;
  padding: 10px 16px;
  color: #122646;
  border: 1px solid #d4e3ef;
}
input {
  accent-color: #0071b9;
  width: 88px;
  margin-right: 10px;
}
button:hover {
  background: #69aad433;
}
.wand-button {
  margin-left: auto;
  padding: 0 18px 0 9px;
  background: #0071b9;
  color: white;
  min-width: 112px;
}
.wand-button:hover {
  background: #005e9d;
}
.wand-button svg {
  width: 35px;
  height: 35px;
}
.wand-button:disabled {
  background: #5e7891;
}
.stream-tools.mini {
  width: calc(100% - 12px);
  bottom: 4px;
  justify-content: space-between;
  padding: 1px;
  gap: 0;
}
.mini input,
.mini span,
.mini .wand-button svg {
  display: none;
}
.mini button {
  padding: 0;
  min-width: 38px;
  font-size: 12px;
}
.stream-tools.mini .wand-button {
  min-width: 64px;
  margin: 0;
  padding: 0;
}
@media (max-width: 760px), (max-height: 510px) {
  .stream-tools {
    gap: 0;
    width: min(98%, 580px);
    justify-content: space-between;
    padding: 4px;
  }
  .stream-tools.docked {
    padding: 5px;
    width: 100%;
    max-width: none;
    border-radius: 0;
  }
  .stream-tools.mini button {
    min-width: 32px;
  }
  .stream-tools button {
    padding: 0;
    font-size: 13px;
  }
  .stream-tools button span {
    display: none;
  }
  .stream-tools .wand-button {
    min-width: 86px;
    margin: 0;
    gap: 0;
    padding-right: 7px;
  }
  input {
    width: 52px;
    margin-right: 4px;
  }
  .stop-stream {
    top: 7px;
    right: 7px;
  }
}
@media (max-width: 420px) and (orientation: portrait) {
  .docked {
    display: grid;
    grid-template-columns: repeat(6, 1fr);
    row-gap: 5px;
  }
  .docked input {
    width: 100%;
    margin: 0;
  }
  .docked .wand-button {
    grid-column: 1/-1;
    gap: 4px;
  }
  .stream-tools:not(.docked) input {
    display: none;
  }
  .stream-tools:not(.docked) button {
    min-width: 35px;
  }
  .stream-tools:not(.docked) .wand-button {
    min-width: 74px;
  }
}
</style>
