<template>
  <Modal
    v-if="!tabbed"
    variant="room-panel"
    :open="open"
    :title="title"
    :width="width"
    :show-footer="!!$slots.footer"
    @update:open="$emit('update:open', false)"
  >
    <template v-if="nested" #header><AboutHeader @back="$emit('update:open', false)" /></template>
    <slot />
    <template #footer><slot name="footer" /></template>
  </Modal>
  <Teleport v-else-if="open" to="body">
    <section :key="title" class="room-tab" :aria-label="title">
      <AboutHeader v-if="nested" @back="$emit('update:open', false)" />
      <header v-else>
        <h2 tabindex="-1" ref="heading">{{ title }}</h2>
        <button aria-label="返回看猫" @click="$emit('update:open', false)">×</button>
      </header>
      <slot />
      <footer v-if="$slots.footer"><slot name="footer" /></footer>
    </section>
  </Teleport>
</template>
<script setup lang="ts">
import { ref, watchPostEffect } from 'vue'
import AboutHeader from './AboutHeader.vue'
import { Modal } from '../ui'
import { tabbed } from './layout'
defineProps<{ open: boolean; title: string; width: number; nested?: boolean }>()
defineEmits<{ 'update:open': [value: boolean] }>()
const heading = ref<HTMLElement>()
watchPostEffect(() => heading.value?.focus({ preventScroll: true }))
</script>
<style scoped>
.room-tab {
  position: fixed;
  z-index: 1400;
  inset: 0;
  overflow-y: auto;
  overscroll-behavior: contain;
  padding: calc(24px + env(safe-area-inset-top)) var(--gutter) calc(30px + var(--tab-space));
  background: var(--paper);
  color: var(--ink);
  font-size: 16px;
}
header,
footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
header:not(.nested) {
  margin-bottom: 16px;
}
.room-tab:has(.preferences) header {
  margin-bottom: 10px;
}
.room-tab:has(.about-project) {
  padding-top: 0;
  padding-bottom: calc(24px + env(safe-area-inset-bottom));
}
h2 {
  font-size: 28px;
  color: var(--blue);
  margin: 0;
  outline: none !important;
  letter-spacing: 0.03em;
}
header button {
  border: 0;
  border-radius: 50%;
  width: 42px;
  height: 42px;
  background: #e6f1f9;
  color: var(--blue);
  font-size: 26px;
}
footer {
  margin-top: 24px;
  gap: 12px;
}
@media (orientation: landscape) and (max-height: 540px) and (min-width: 600px) {
  .room-tab:has(.theater-inner) {
    padding-top: calc(4px + env(safe-area-inset-top));
  }
  .room-tab:has(.theater-inner) header {
    margin-bottom: 4px;
  }
  .room-tab:has(.theater-inner) h2 {
    font-size: 22px;
  }
}
</style>
