<template>
  <button
    type="button"
    class="reset-room"
    :class="{ 'settings-reset': legacy }"
    aria-haspopup="dialog"
    @click="open = true"
  >
    恢复默认<span role="status">{{ done ? '已恢复' : '' }}</span>
  </button>
  <SettingsSheet v-if="open" title="恢复默认设置？" @close="open = false">
    <p>首页小剧场、狗狗来访、冬日雪景和节日装扮将恢复默认。界面风格、信件和树洞草稿会保留。</p>
    <div class="actions">
      <button type="button" class="dismiss-reset" autofocus @click="open = false">取消</button>
      <button type="button" class="confirm-reset" @click="reset">确认恢复</button>
    </div>
  </SettingsSheet>
</template>
<script setup lang="ts">
import { onBeforeUnmount, ref } from 'vue'
import { legacy } from './layout'
import SettingsSheet from './SettingsSheet.vue'
import {
  setHomeTheaterEnabled,
  setSceneChoice,
  setDogEnabled,
  setDogChoice,
  setDogInterval,
} from '../companion/settings'
import { setSnowEnabled, setHolidayThemeEnabled, holidayPreview, toggleHolidayPreview } from '../companion/holiday'
const open = ref(false)
const done = ref(false)
let timer: number
onBeforeUnmount(() => clearTimeout(timer))
function reset() {
  open.value = false
  setHomeTheaterEnabled(null)
  setSceneChoice('random')
  setDogEnabled(null)
  setDogChoice('random')
  setDogInterval(0)
  setSnowEnabled(null)
  setHolidayThemeEnabled(true)
  if (holidayPreview.value) toggleHolidayPreview(holidayPreview.value)
  done.value = true
  clearTimeout(timer)
  timer = window.setTimeout(() => (done.value = false), 1800)
}
</script>
<style scoped>
button {
  border: 0;
  background: none;
  color: inherit;
  padding: 0;
}
.settings-reset {
  min-height: 44px;
  padding-inline: 12px;
  color: #58788e;
  font-size: 14px;
}
.settings-reset span {
  display: block;
  font-size: 12px;
}
span {
  font-size: 14px;
  font-weight: 500;
  color: var(--blue, #537892);
}
p {
  line-height: 1.7;
  font-size: 15px;
  margin: 0 0 20px;
}
.actions {
  display: flex;
  gap: 10px;
}
.actions button {
  flex: 1;
  min-height: 48px;
  font-weight: 650;
  border-radius: 24px;
  font-size: 16px;
  background: #e6f1f9;
  color: var(--sheet-blue);
}
.actions .confirm-reset {
  color: white;
  background: var(--sheet-blue);
}
</style>
