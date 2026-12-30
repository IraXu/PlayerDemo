<template>
  <RoomPanel
    :open="!!panel"
    :title="panel === 'theater' ? '小剧场' : about ? '关于' : '设置'"
    :width="520"
    :nested="about"
    @update:open="about ? (about = false) : (panel = null)"
  >
    <TheaterStage
      v-if="panel === 'theater' && show"
      :show="show"
      @stage="emit('stage', $event)"
      @perform="emit('perform')"
    />
    <ProjectAbout v-else-if="about" />
    <RoomPreferences v-else-if="panel === 'settings'" @switch="switchStyle" @about="about = true" />
  </RoomPanel>
</template>
<script setup lang="ts">
import RoomPanel from './RoomPanel.vue'
import RoomPreferences from './RoomPreferences.vue'
import ProjectAbout from './ProjectAbout.vue'
import TheaterStage, { type StageState } from './TheaterStage.vue'
defineProps<{ show?: StageState }>()
const panel = defineModel<'theater' | 'settings' | null>('panel', { required: true })
const emit = defineEmits<{ perform: []; switch: []; stage: [node: HTMLElement | null] }>()
const about = defineModel<boolean>('about', { required: true })
function switchStyle() {
  panel.value = null
  emit('switch')
}
</script>
